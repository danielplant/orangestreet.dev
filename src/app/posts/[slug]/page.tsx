import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import Link from 'next/link';
import { getPostBySlug, getAllPostSlugs, getRelatedPosts } from '@/lib/posts';
import { BlockList } from '@/components/blocks/BlockRenderer';
import { EmailSignup } from '@/components/EmailSignup';
import { PostCard } from '@/components/PostCard';
import { Clock, ArrowLeft, Github } from 'lucide-react';

interface PostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = getAllPostSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  
  if (!post) {
    return {
      title: 'Post Not Found',
    };
  }

  return {
    title: post.title,
    description: post.meta.summary,
    keywords: post.tags,
    openGraph: {
      title: post.title,
      description: post.meta.summary,
      type: 'article',
      publishedTime: post.publishedAt,
      authors: post.authors?.map((a) => a.name),
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.meta.summary,
    },
  };
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = getRelatedPosts(slug, 2);
  const formattedDate = new Date(post.publishedAt).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  // JSON-LD structured data for AI/SEO
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: post.title,
    description: post.meta.summary,
    datePublished: post.publishedAt,
    author: post.authors?.map((a) => ({
      '@type': 'Person',
      name: a.name,
      url: a.url,
    })) || [
      { '@type': 'Person', name: 'Dan Plant' },
      { '@type': 'Person', name: 'Dave Hurley' },
    ],
    publisher: {
      '@type': 'Organization',
      name: 'Orange Street',
      url: 'https://orange-street.com',
    },
    ...(post.repo && { codeRepository: post.repo.url }),
    keywords: post.tags?.join(', '),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      
      <article className="py-12">
        <div className="max-w-[var(--width-content)] mx-auto px-6">
          {/* Back link */}
          <Link 
            href="/posts"
            className="inline-flex items-center gap-2 text-sm text-foreground-muted 
                      hover:text-foreground transition-colors mb-8 no-underline"
          >
            <ArrowLeft className="w-4 h-4" />
            All projects
          </Link>

          {/* Header */}
          <header className="mb-10">
            <p className="text-[var(--text-kicker)] font-[var(--text-kicker-weight)] 
                         tracking-[var(--text-kicker-tracking)] uppercase
                         text-foreground-subtle mb-3">
              Project #{post.id.padStart(3, '0')}
            </p>
            
            <h1 className="font-heading text-4xl sm:text-5xl font-bold leading-tight">
              {post.title}
            </h1>

            <p className="mt-4 text-xl text-foreground-muted leading-relaxed">
              {post.meta.hookLine}
            </p>

            {/* Meta row */}
            <div className="flex flex-wrap items-center gap-4 mt-6 text-sm text-foreground-subtle">
              <time dateTime={post.publishedAt}>{formattedDate}</time>
              <span>·</span>
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {post.meta.estimatedReadTime} min read
              </span>
              {post.difficulty && (
                <>
                  <span>·</span>
                  <span className="capitalize">{post.difficulty}</span>
                </>
              )}
            </div>

            {/* Repo link */}
            {post.repo && (
              <a
                href={post.repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-6 px-4 py-2
                          rounded-md border border-[var(--color-border)]
                          text-sm text-foreground-muted
                          hover:border-[var(--color-border-emphasis)] hover:text-foreground
                          transition-colors no-underline"
              >
                <Github className="w-4 h-4" />
                View on GitHub
              </a>
            )}
          </header>

          {/* Content */}
          <div className="prose-custom">
            <BlockList blocks={post.blocks} postSlug={slug} />
          </div>

          {/* Footnotes */}
          {post.footnotes && post.footnotes.length > 0 && (
            <footer className="mt-12 pt-8 border-t border-[var(--color-border)]">
              <h3 className="font-heading font-semibold text-lg mb-4">Notes</h3>
              <div className="space-y-2">
                {post.footnotes.map((fn) => (
                  <p 
                    key={fn.id} 
                    id={`footnote-${fn.id}`}
                    className="text-sm text-foreground-muted"
                  >
                    <sup className="font-semibold text-primary mr-1">[{fn.id}]</sup>
                    {fn.content}
                  </p>
                ))}
              </div>
            </footer>
          )}

          {/* Newsletter CTA */}
          <div className="mt-12 pt-8 border-t border-[var(--color-border)]">
            <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-background-subtle)] p-6">
              <EmailSignup 
                headline="Enjoyed this? Get the next one"
                description="New project every week. No spam."
              />
            </div>
          </div>

          {/* Related posts */}
          {relatedPosts.length > 0 && (
            <div className="mt-12">
              <h3 className="font-heading font-semibold text-xl mb-6">
                More projects
              </h3>
              <div className="grid gap-4">
                {relatedPosts.map((post) => (
                  <PostCard key={post.slug} post={post} />
                ))}
              </div>
            </div>
          )}
        </div>
      </article>
    </>
  );
}
