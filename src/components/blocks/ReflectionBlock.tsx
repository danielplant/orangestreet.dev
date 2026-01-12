import { ReflectionBlock as ReflectionBlockType } from '@/lib/types/blocks';
import { Sparkles, Clock, Target, ArrowRight } from 'lucide-react';

interface Props {
  block: ReflectionBlockType;
}

export function ReflectionBlock({ block }: Props) {
  return (
    <div className="my-8 border border-[var(--color-primary)]/30 rounded-[var(--radius-lg)] overflow-hidden bg-gradient-to-br from-[var(--color-primary)]/5 to-[var(--color-secondary)]/5">
      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-3 bg-[var(--color-primary)]/10 border-b border-[var(--color-primary)]/20">
        <Sparkles className="w-5 h-5 text-[var(--color-primary)]" />
        <h4 className="font-heading font-semibold text-lg">
          {block.title || 'Reflection'}
        </h4>
      </div>

      <div className="p-4 space-y-4">
        {/* Time spent */}
        {block.timeSpent && (
          <div className="flex items-center gap-2 text-sm text-[var(--color-muted)]">
            <Clock className="w-4 h-4" />
            <span>Time spent: <strong className="text-[var(--color-foreground)]">{block.timeSpent}</strong></span>
          </div>
        )}

        {/* Difficulty reflection */}
        {block.difficultyReflection && (
          <div className="flex items-start gap-2 text-sm">
            <Target className="w-4 h-4 text-[var(--color-secondary)] mt-0.5 flex-shrink-0" />
            <p>{block.difficultyReflection}</p>
          </div>
        )}

        {/* Key insights */}
        {block.insights.length > 0 && (
          <div>
            <h5 className="text-xs font-semibold text-[var(--color-primary)] uppercase tracking-wider mb-3">
              Key Insights
            </h5>
            <ul className="space-y-2">
              {block.insights.map((insight, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="flex items-center justify-center w-5 h-5 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold flex-shrink-0">
                    {index + 1}
                  </span>
                  <span className="text-sm">{insight}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Next time */}
        {block.nextTime && (
          <div className="mt-4 p-4 bg-[var(--color-surface)] rounded-[var(--radius-md)] border border-[var(--color-border)]">
            <h5 className="text-xs font-semibold text-[var(--color-muted)] uppercase tracking-wider mb-2 flex items-center gap-2">
              <ArrowRight className="w-3 h-3" />
              Next time I would...
            </h5>
            <p className="text-sm">{block.nextTime}</p>
          </div>
        )}
      </div>
    </div>
  );
}
