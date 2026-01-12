'use client';

import { useState } from 'react';
import { CodeBlock as CodeBlockType } from '@/lib/types/blocks';
import { Check, Copy } from 'lucide-react';

interface CodeBlockProps {
  block: CodeBlockType;
}

export function CodeBlock({ block }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(block.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const lines = block.code.split('\n');

  return (
    <div className="rounded-lg border border-[var(--color-code-border)] overflow-hidden">
      {block.filename && (
        <div className="bg-[var(--color-code-header)] px-4 py-2 flex items-center justify-between border-b border-[var(--color-code-border)]">
          <span className="text-sm font-mono text-foreground-muted">
            {block.filename}
          </span>
          <button
            onClick={handleCopy}
            className="p-1.5 rounded hover:bg-[var(--color-hover-overlay)] transition-colors"
            aria-label={copied ? 'Copied!' : 'Copy code'}
          >
            {copied ? (
              <Check className="w-4 h-4 text-[var(--color-success)]" />
            ) : (
              <Copy className="w-4 h-4 text-foreground-subtle" />
            )}
          </button>
        </div>
      )}
      <div className="relative bg-[var(--color-code-background)]">
        {!block.filename && (
          <button
            onClick={handleCopy}
            className="absolute top-3 right-3 p-1.5 rounded hover:bg-[var(--color-hover-overlay)] transition-colors"
            aria-label={copied ? 'Copied!' : 'Copy code'}
          >
            {copied ? (
              <Check className="w-4 h-4 text-[var(--color-success)]" />
            ) : (
              <Copy className="w-4 h-4 text-foreground-subtle" />
            )}
          </button>
        )}
        <pre className="p-4 overflow-x-auto">
          <code 
            className="text-[var(--code-font-size)] leading-[var(--code-line-height)] text-[var(--color-code-foreground)]"
            data-language={block.language}
          >
            {block.showLineNumbers ? (
              <table className="w-full">
                <tbody>
                  {lines.map((line, index) => {
                    const lineNumber = index + 1;
                    const isHighlighted = block.highlightLines?.includes(lineNumber);
                    return (
                      <tr 
                        key={index}
                        className={isHighlighted ? 'bg-[var(--color-selection)]' : ''}
                      >
                        <td className="pr-4 text-right text-foreground-subtle select-none w-8">
                          {lineNumber}
                        </td>
                        <td className="whitespace-pre">{line}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            ) : (
              block.code
            )}
          </code>
        </pre>
      </div>
    </div>
  );
}
