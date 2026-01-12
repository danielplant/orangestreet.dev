import { EmbeddedTweetBlock as EmbeddedTweetBlockType } from '@/lib/types/blocks';
import { Twitter } from 'lucide-react';

interface EmbeddedTweetBlockProps {
  block: EmbeddedTweetBlockType;
}

export function EmbeddedTweetBlock({ block }: EmbeddedTweetBlockProps) {
  const tweetUrl = `https://twitter.com/${block.username}/status/${block.tweetId}`;
  
  return (
    <div className="my-6">
      <a
        href={tweetUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="block rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] 
                   p-4 hover:border-[var(--color-border-emphasis)] transition-colors no-underline"
      >
        <div className="flex items-center gap-2 text-foreground-muted">
          <Twitter className="w-5 h-5" />
          <span className="text-sm">@{block.username}</span>
          <span className="text-foreground-subtle">·</span>
          <span className="text-sm text-foreground-subtle">View on X</span>
        </div>
        <p className="mt-2 text-sm text-foreground-subtle">
          Click to view the full tweet
        </p>
      </a>
    </div>
  );
}
