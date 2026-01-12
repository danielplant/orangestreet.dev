'use client';

import { useState } from 'react';
import { CollapsibleSectionBlock as CollapsibleSectionBlockType } from '@/lib/types/blocks';
import { ChevronDown } from 'lucide-react';

interface CollapsibleSectionBlockProps {
  block: CollapsibleSectionBlockType;
}

export function CollapsibleSectionBlock({ block }: CollapsibleSectionBlockProps) {
  const [isOpen, setIsOpen] = useState(block.defaultOpen ?? false);

  return (
    <details 
      className="rounded-lg border border-[var(--color-border)] overflow-hidden"
      open={isOpen}
      onToggle={(e) => setIsOpen((e.target as HTMLDetailsElement).open)}
    >
      <summary 
        className="flex items-center justify-between p-4 cursor-pointer 
                   bg-[var(--color-background-subtle)] hover:bg-[var(--color-background-muted)]
                   transition-colors select-none list-none"
      >
        <span className="font-medium">{block.title}</span>
        <ChevronDown 
          className={`w-5 h-5 text-foreground-muted transition-transform duration-200
                     ${isOpen ? 'rotate-180' : ''}`}
        />
      </summary>
      <div className="p-4 border-t border-[var(--color-border)]">
        <p className="text-foreground-muted leading-relaxed">
          {block.content}
        </p>
      </div>
    </details>
  );
}
