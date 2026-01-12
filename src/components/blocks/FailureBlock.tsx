import { FailureBlock as FailureBlockType } from '@/lib/types/blocks';
import { XCircle, AlertTriangle, Lightbulb } from 'lucide-react';

interface Props {
  block: FailureBlockType;
}

export function FailureBlock({ block }: Props) {
  return (
    <div className="my-8 border-2 border-[var(--color-danger)]/30 rounded-[var(--radius-lg)] overflow-hidden bg-[var(--color-danger)]/5">
      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-3 bg-[var(--color-danger)]/10 border-b border-[var(--color-danger)]/20">
        <XCircle className="w-5 h-5 text-[var(--color-danger)]" />
        <h4 className="font-semibold text-[var(--color-danger)]">
          {block.title}
        </h4>
      </div>

      <div className="p-4 space-y-4">
        {/* What we tried */}
        <div>
          <h5 className="text-xs font-semibold text-[var(--color-muted)] uppercase tracking-wider mb-2 flex items-center gap-2">
            <AlertTriangle className="w-3 h-3" />
            What we tried
          </h5>
          <p className="text-sm">{block.whatWeTried}</p>
        </div>

        {/* Code that failed */}
        {block.code && (
          <div>
            <pre className="bg-[var(--color-surface-elevated)] p-3 rounded-[var(--radius-sm)] text-sm overflow-x-auto border border-[var(--color-danger)]/20">
              <code className={block.codeLanguage ? `language-${block.codeLanguage}` : ''}>
                {block.code}
              </code>
            </pre>
          </div>
        )}

        {/* Error message */}
        {block.errorMessage && (
          <div className="p-3 bg-[var(--color-danger)]/10 rounded-[var(--radius-sm)] border border-[var(--color-danger)]/20">
            <pre className="text-xs text-[var(--color-danger)] font-mono whitespace-pre-wrap">
              {block.errorMessage}
            </pre>
          </div>
        )}

        {/* Why it failed */}
        <div>
          <h5 className="text-xs font-semibold text-[var(--color-muted)] uppercase tracking-wider mb-2">
            Why it failed
          </h5>
          <p className="text-sm">{block.whyItFailed}</p>
        </div>

        {/* What we learned */}
        <div className="p-4 bg-[var(--color-success)]/10 rounded-[var(--radius-md)] border border-[var(--color-success)]/20">
          <h5 className="text-xs font-semibold text-[var(--color-success)] uppercase tracking-wider mb-2 flex items-center gap-2">
            <Lightbulb className="w-3 h-3" />
            What we learned
          </h5>
          <p className="text-sm">{block.whatWeLearned}</p>
        </div>
      </div>
    </div>
  );
}
