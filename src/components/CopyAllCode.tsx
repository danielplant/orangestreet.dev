'use client';

import { useState } from 'react';
import { Copy, Check, Code } from 'lucide-react';
import { Block, CodeBlock as CodeBlockType, StepBlock as StepBlockType } from '@/lib/types/blocks';

interface CopyAllCodeProps {
  blocks: Block[];
  postTitle: string;
}

export function CopyAllCode({ blocks, postTitle }: CopyAllCodeProps) {
  const [copied, setCopied] = useState(false);

  const extractAllCode = (): string => {
    const codeSnippets: string[] = [];

    blocks.forEach((block) => {
      if (block.type === 'code') {
        const codeBlock = block as CodeBlockType;
        const header = codeBlock.filename 
          ? `// ${codeBlock.filename}`
          : `// ${codeBlock.language} snippet`;
        codeSnippets.push(`${header}\n${codeBlock.code}`);
      } else if (block.type === 'step') {
        const stepBlock = block as StepBlockType;
        if (stepBlock.code) {
          const header = `// Step ${stepBlock.stepNumber}: ${stepBlock.title}`;
          codeSnippets.push(`${header}\n${stepBlock.code}`);
        }
      }
    });

    const fullCode = `// All code from: ${postTitle}
// Generated from orange-street.com
// ================================

${codeSnippets.join('\n\n// --------------------------------\n\n')}
`;

    return fullCode;
  };

  const handleCopy = async () => {
    const code = extractAllCode();
    
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  // Count code blocks
  const codeBlockCount = blocks.filter(
    (b) => b.type === 'code' || (b.type === 'step' && (b as StepBlockType).code)
  ).length;

  if (codeBlockCount === 0) return null;

  return (
    <button
      onClick={handleCopy}
      className="flex items-center gap-2 px-4 py-2 bg-[var(--color-surface)] hover:bg-[var(--color-surface-elevated)] border border-[var(--color-border)] rounded-[var(--radius-md)] text-sm font-medium transition-colors"
    >
      {copied ? (
        <>
          <Check className="w-4 h-4 text-[var(--color-success)]" />
          <span className="text-[var(--color-success)]">Copied!</span>
        </>
      ) : (
        <>
          <Code className="w-4 h-4" />
          <span>Copy all code</span>
          <span className="text-[var(--color-muted)]">({codeBlockCount} snippets)</span>
        </>
      )}
    </button>
  );
}
