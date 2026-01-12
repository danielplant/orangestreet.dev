import fs from 'fs';
import path from 'path';
import { Post, PostSummary } from './types/post';

const POSTS_DIRECTORY = path.join(process.cwd(), 'content/posts');

export function getAllPostSlugs(): string[] {
  if (!fs.existsSync(POSTS_DIRECTORY)) {
    return [];
  }
  
  const entries = fs.readdirSync(POSTS_DIRECTORY, { withFileTypes: true });
  return entries
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name);
}

export function getPostBySlug(slug: string): Post | null {
  const postPath = path.join(POSTS_DIRECTORY, slug, 'post.json');
  
  if (!fs.existsSync(postPath)) {
    return null;
  }
  
  const fileContents = fs.readFileSync(postPath, 'utf8');
  const post = JSON.parse(fileContents) as Post;
  
  return post;
}

export function getAllPosts(): Post[] {
  const slugs = getAllPostSlugs();
  const posts = slugs
    .map((slug) => getPostBySlug(slug))
    .filter((post): post is Post => post !== null && !post.draft)
    .sort((a, b) => 
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    );
  
  return posts;
}

export function getAllPostSummaries(): PostSummary[] {
  const posts = getAllPosts();
  
  return posts.map((post) => ({
    id: post.id,
    slug: post.slug,
    title: post.title,
    publishedAt: post.publishedAt,
    summary: post.meta.summary,
    hookLine: post.meta.hookLine,
    contentType: post.contentType,
    difficulty: post.difficulty,
    estimatedReadTime: post.meta.estimatedReadTime,
    tags: post.tags,
    featured: post.featured,
    draft: post.draft,
  }));
}

// Get featured posts (for homepage hero, etc.)
export function getFeaturedPosts(limit = 3): PostSummary[] {
  return getAllPostSummaries()
    .filter((post) => post.featured)
    .slice(0, limit);
}

// Get posts by content type
export function getPostsByType(contentType: string): PostSummary[] {
  return getAllPostSummaries()
    .filter((post) => post.contentType === contentType);
}

export function getRelatedPosts(currentSlug: string, limit = 3): PostSummary[] {
  const currentPost = getPostBySlug(currentSlug);
  if (!currentPost) return [];
  
  const allPosts = getAllPostSummaries().filter((p) => p.slug !== currentSlug);
  
  // If the post has explicit related posts, use those first
  if (currentPost.relatedPosts && currentPost.relatedPosts.length > 0) {
    const related = currentPost.relatedPosts
      .map((slug) => allPosts.find((p) => p.slug === slug))
      .filter((p): p is PostSummary => p !== undefined)
      .slice(0, limit);
    
    if (related.length >= limit) {
      return related;
    }
  }
  
  // Fall back to posts with matching tags
  if (currentPost.tags && currentPost.tags.length > 0) {
    const tagMatches = allPosts
      .filter((p) => p.tags?.some((tag) => currentPost.tags?.includes(tag)))
      .slice(0, limit);
    
    if (tagMatches.length > 0) {
      return tagMatches;
    }
  }
  
  // Fall back to most recent posts
  return allPosts.slice(0, limit);
}

export function getAssetPath(slug: string, assetFilename: string): string {
  return `/content/posts/${slug}/assets/${assetFilename}`;
}
