import { FootnoteBlock as FootnoteBlockType } from '@/lib/types/blocks';

interface FootnoteBlockProps {
  block: FootnoteBlockType;
}

export function FootnoteBlock({ block }: FootnoteBlockProps) {
  return (
    <aside 
      id={`footnote-${block.footnoteId}`}
      className="text-[var(--text-footnote)] text-foreground-muted pl-6 border-l-2 border-[var(--color-border-muted)] my-4"
    >
      <sup className="font-semibold text-primary mr-1">[{block.footnoteId}]</sup>
      <span>{block.content}</span>
      <a 
        href={`#ref-${block.footnoteId}`}
        className="ml-2 text-foreground-subtle hover:text-primary"
        aria-label="Back to reference"
      >
        ↩
      </a>
    </aside>
  );
}

interface FootnoteReferenceProps {
  id: string;
  children: React.ReactNode;
}

export function FootnoteReference({ id, children }: FootnoteReferenceProps) {
  return (
    <span id={`ref-${id}`}>
      {children}
      <a 
        href={`#footnote-${id}`}
        className="text-xs text-primary hover:underline align-super ml-0.5"
        aria-label={`See footnote ${id}`}
      >
        [{id}]
      </a>
    </span>
  );
}
