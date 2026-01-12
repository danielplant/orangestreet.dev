import { BeforeAfterBlock as BeforeAfterBlockType } from '@/lib/types/blocks';
import { ArrowRight } from 'lucide-react';

interface Props {
  block: BeforeAfterBlockType;
}

export function BeforeAfterBlock({ block }: Props) {
  const { before, after, caption } = block;

  const renderSide = (
    side: typeof before,
    defaultLabel: string,
    variant: 'before' | 'after'
  ) => {
    const bgColor = variant === 'before' 
      ? 'bg-[var(--color-secondary)]/5' 
      : 'bg-[var(--color-success)]/5';
    const borderColor = variant === 'before'
      ? 'border-[var(--color-secondary)]/20'
      : 'border-[var(--color-success)]/20';
    const labelColor = variant === 'before'
      ? 'text-[var(--color-secondary)]'
      : 'text-[var(--color-success)]';

    return (
      <div className={`flex-1 rounded-[var(--radius-md)] border ${borderColor} ${bgColor} overflow-hidden`}>
        {/* Label */}
        <div className={`px-3 py-1.5 border-b ${borderColor} ${labelColor} text-xs font-semibold uppercase tracking-wider`}>
          {side.label || defaultLabel}
        </div>

        {/* Content */}
        <div className="p-4">
          {side.image && (
            <img
              src={side.image}
              alt={`${defaultLabel} state`}
              className="w-full rounded-[var(--radius-sm)] mb-3"
            />
          )}

          {side.code && (
            <pre className="bg-[var(--color-surface-elevated)] p-3 rounded-[var(--radius-sm)] text-sm overflow-x-auto mb-3">
              <code className={side.codeLanguage ? `language-${side.codeLanguage}` : ''}>
                {side.code}
              </code>
            </pre>
          )}

          {side.description && (
            <p className="text-sm text-[var(--color-foreground)]">
              {side.description}
            </p>
          )}
        </div>
      </div>
    );
  };

  return (
    <figure className="my-8">
      <div className="flex flex-col md:flex-row gap-4 items-stretch">
        {renderSide(before, 'Before', 'before')}
        
        {/* Arrow */}
        <div className="flex items-center justify-center py-2 md:py-0">
          <div className="w-10 h-10 rounded-full bg-[var(--color-surface-elevated)] flex items-center justify-center">
            <ArrowRight className="w-5 h-5 text-[var(--color-primary)] rotate-90 md:rotate-0" />
          </div>
        </div>

        {renderSide(after, 'After', 'after')}
      </div>

      {caption && (
        <figcaption className="mt-3 text-center text-sm text-[var(--color-muted)]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
