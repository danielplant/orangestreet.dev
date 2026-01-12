import Link from 'next/link';
import { PostSummary } from '@/lib/types/post';
import { ArrowRight, Clock, Sparkles } from 'lucide-react';

interface PostCardProps {
  post: PostSummary;
}

const difficultyColors = {
  beginner: 'bg-[var(--color-success-background)] text-[var(--color-success-foreground)] border-[var(--color-success-border)]',
  intermediate: 'bg-[var(--color-warning-background)] text-[var(--color-warning-foreground)] border-[var(--color-warning-border)]',
  advanced: 'bg-[var(--color-error-background)] text-[var(--color-error-foreground)] border-[var(--color-error-border)]',
};

export function PostCard({ post }: PostCardProps) {
  const formattedDate = new Date(post.publishedAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <Link
      href={`/posts/${post.slug}`}
      className="group block rounded-lg border border-[var(--color-border)] 
                 bg-[var(--color-background)] p-6
                 hover:border-[var(--color-border-emphasis)] hover:shadow-md
                 transition-all no-underline"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          {/* Kicker */}
          <p className="text-[var(--text-kicker)] font-[var(--text-kicker-weight)] 
                       tracking-[var(--text-kicker-tracking)] uppercase
                       text-foreground-subtle mb-2">
            Project #{post.id.padStart(3, '0')}
          </p>

          {/* Title */}
          <h3 className="font-heading font-semibold text-xl text-foreground 
                        group-hover:text-primary transition-colors">
            {post.title}
          </h3>

          {/* Summary */}
          <p className="text-foreground-muted mt-2 line-clamp-2">
            {post.summary}
          </p>

          {/* Meta row */}
          <div className="flex flex-wrap items-center gap-3 mt-4 text-xs text-foreground-subtle">
            <span>{formattedDate}</span>
            <span>·</span>
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {post.estimatedReadTime} min
            </span>
            {post.difficulty && (
              <>
                <span>·</span>
                <span className={`px-2 py-0.5 rounded-full border text-xs ${difficultyColors[post.difficulty]}`}>
                  {post.difficulty}
                </span>
              </>
            )}
          </div>

          {/* Tags */}
          {post.tags && post.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-3">
              {post.tags.slice(0, 3).map((tag) => (
                <span 
                  key={tag}
                  className="px-2 py-1 text-xs rounded-md 
                            bg-[var(--color-background-muted)] text-foreground-muted"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Arrow */}
        <ArrowRight 
          className="w-5 h-5 text-foreground-subtle shrink-0 mt-1
                    group-hover:text-primary group-hover:translate-x-1 
                    transition-all" 
        />
      </div>
    </Link>
  );
}
