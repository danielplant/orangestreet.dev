import Link from 'next/link';
import { RelatedPostsBlock as RelatedPostsBlockType } from '@/lib/types/blocks';
import { getAllPostSummaries } from '@/lib/posts';
import { ArrowRight } from 'lucide-react';

interface RelatedPostsBlockProps {
  block: RelatedPostsBlockType;
}

export function RelatedPostsBlock({ block }: RelatedPostsBlockProps) {
  const allPosts = getAllPostSummaries();
  const relatedPosts = block.postSlugs
    .map((slug) => allPosts.find((p) => p.slug === slug))
    .filter((p) => p !== undefined);

  if (relatedPosts.length === 0) {
    return null;
  }

  return (
    <div className="my-10 pt-8 border-t border-[var(--color-border)]">
      <h3 className="font-heading font-semibold text-xl mb-4">
        {block.title || 'Related Projects'}
      </h3>
      <div className="grid gap-4">
        {relatedPosts.map((post) => (
          <Link
            key={post.slug}
            href={`/posts/${post.slug}`}
            className="group block rounded-lg border border-[var(--color-border)] p-4
                      hover:border-[var(--color-border-emphasis)] hover:shadow-sm
                      transition-all no-underline"
          >
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium text-foreground group-hover:text-primary transition-colors">
                  {post.title}
                </h4>
                <p className="text-sm text-foreground-muted mt-1 line-clamp-1">
                  {post.summary}
                </p>
              </div>
              <ArrowRight className="w-5 h-5 text-foreground-subtle group-hover:text-primary 
                                    group-hover:translate-x-1 transition-all shrink-0 ml-4" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
