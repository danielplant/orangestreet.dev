import { StepBlock as StepBlockType } from '@/lib/types/blocks';
import { Clock, Zap, Coffee } from 'lucide-react';

interface StepBlockProps {
  block: StepBlockType;
}

export function StepBlock({ block }: StepBlockProps) {
  const difficultyColors = {
    easy: 'text-[var(--color-success)] bg-[var(--color-success)]/10',
    medium: 'text-[var(--color-warning)] bg-[var(--color-warning)]/10',
    hard: 'text-[var(--color-danger)] bg-[var(--color-danger)]/10',
  };

  return (
    <div 
      className="relative pl-12 pb-6 border-l-[var(--step-connector-width)] border-[var(--color-border)]"
      data-step={block.stepNumber}
    >
      {/* Checkpoint indicator */}
      {block.checkpoint && (
        <div className="absolute -left-[var(--step-connector-width)] top-0 w-full h-0.5 bg-[var(--color-primary)]/20 -translate-x-12" />
      )}
      
      <div 
        className={`absolute left-0 -translate-x-1/2 w-[var(--step-number-size)] h-[var(--step-number-size)] 
                   rounded-full bg-primary text-primary-foreground 
                   flex items-center justify-center font-semibold text-[var(--step-number-font-size)]
                   ${block.optional ? 'opacity-60' : ''}`}
      >
        {block.stepNumber}
      </div>
      
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <h4 className="font-heading font-semibold text-lg">
            {block.title}
          </h4>
          
          {/* Metadata badges */}
          <div className="flex items-center gap-2 flex-wrap">
            {block.optional && (
              <span className="px-2 py-0.5 text-xs bg-[var(--color-surface-elevated)] text-[var(--color-muted)] rounded-full">
                Optional
              </span>
            )}
            
            {block.estimatedMinutes && (
              <span className="flex items-center gap-1 px-2 py-0.5 text-xs bg-[var(--color-surface-elevated)] text-[var(--color-muted)] rounded-full">
                <Clock className="w-3 h-3" />
                {block.estimatedMinutes} min
              </span>
            )}
            
            {block.difficulty && (
              <span className={`flex items-center gap-1 px-2 py-0.5 text-xs rounded-full ${difficultyColors[block.difficulty]}`}>
                <Zap className="w-3 h-3" />
                {block.difficulty}
              </span>
            )}
            
            {block.checkpoint && (
              <span className="flex items-center gap-1 px-2 py-0.5 text-xs bg-[var(--color-primary)]/10 text-[var(--color-primary)] rounded-full">
                <Coffee className="w-3 h-3" />
                Good break point
              </span>
            )}
          </div>
        </div>
        
        <p className="text-foreground-muted">
          {block.instruction}
        </p>
        
        {block.code && (
          <div className="rounded-lg border border-[var(--color-code-border)] bg-[var(--color-code-background)] overflow-hidden">
            <pre className="p-4 overflow-x-auto">
              <code 
                className="text-sm font-mono text-[var(--color-code-foreground)]"
                data-language={block.codeLanguage || 'bash'}
              >
                {block.code}
              </code>
            </pre>
          </div>
        )}
        
        {block.expectedOutput && (
          <div className="rounded-lg border border-[var(--color-border-muted)] bg-[var(--color-background-subtle)] p-4">
            <p className="text-xs uppercase tracking-wider text-foreground-subtle mb-2">
              Expected output
            </p>
            <pre className="text-sm font-mono text-foreground-muted whitespace-pre-wrap">
              {block.expectedOutput}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}
