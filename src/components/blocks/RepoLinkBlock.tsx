import { RepoLinkBlock as RepoLinkBlockType } from '@/lib/types/blocks';
import { Github, Star, ExternalLink } from 'lucide-react';

interface RepoLinkBlockProps {
  block: RepoLinkBlockType;
}

export function RepoLinkBlock({ block }: RepoLinkBlockProps) {
  return (
    <a
      href={block.url}
      target="_blank"
      rel="noopener noreferrer"
      className="block rounded-lg border border-[var(--color-border)] bg-[var(--color-background-muted)] 
                 p-4 hover:border-[var(--color-border-emphasis)] hover:shadow-sm transition-all
                 no-underline group"
    >
      <div className="flex items-start gap-3">
        <div className="p-2 rounded-md bg-[var(--color-background)] border border-[var(--color-border-muted)]">
          <Github className="w-5 h-5 text-foreground" />
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h4 className="font-semibold text-foreground group-hover:text-primary truncate">
              {block.name}
            </h4>
            <ExternalLink className="w-4 h-4 text-foreground-subtle shrink-0" />
          </div>
          
          {block.description && (
            <p className="text-sm text-foreground-muted mt-1 line-clamp-2">
              {block.description}
            </p>
          )}
          
          <div className="flex items-center gap-4 mt-2 text-xs text-foreground-subtle">
            {block.language && (
              <span className="flex items-center gap-1">
                <span className="w-3 h-3 rounded-full bg-[var(--color-primary)]" />
                {block.language}
              </span>
            )}
            {block.stars !== undefined && (
              <span className="flex items-center gap-1">
                <Star className="w-3 h-3" />
                {block.stars.toLocaleString()}
              </span>
            )}
          </div>
        </div>
      </div>
    </a>
  );
}
