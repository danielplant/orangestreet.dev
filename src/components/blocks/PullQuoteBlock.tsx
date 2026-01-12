import { PullQuoteBlock as PullQuoteBlockType } from '@/lib/types/blocks';

interface PullQuoteBlockProps {
  block: PullQuoteBlockType;
}

export function PullQuoteBlock({ block }: PullQuoteBlockProps) {
  return (
    <blockquote 
      className="border-l-[var(--pullquote-border-width)] border-primary pl-6 py-2 my-8"
    >
      <p 
        className="text-[var(--pullquote-font-size)] leading-snug font-heading"
        style={{ fontStyle: 'var(--pullquote-font-style)' }}
      >
        "{block.quote}"
      </p>
      {(block.attribution || block.source) && (
        <footer className="mt-3 text-sm text-foreground-muted">
          {block.attribution && (
            <cite className="not-italic font-medium">
              — {block.attribution}
            </cite>
          )}
          {block.source && (
            <span className="text-foreground-subtle">
              {block.attribution && ', '}
              {block.source}
            </span>
          )}
        </footer>
      )}
    </blockquote>
  );
}
