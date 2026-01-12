'use client';

import { useState } from 'react';
import { DecisionBlock as DecisionBlockType } from '@/lib/types/blocks';
import { ChevronDown, ChevronRight, Check, X, HelpCircle } from 'lucide-react';

interface Props {
  block: DecisionBlockType;
}

export function DecisionBlock({ block }: Props) {
  const [isExpanded, setIsExpanded] = useState(!block.collapsed);
  const chosenOption = block.options.find(opt => opt.chosen);

  return (
    <div className="my-8 border border-[var(--color-border)] rounded-[var(--radius-lg)] overflow-hidden">
      {/* Header */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center gap-3 px-4 py-3 bg-[var(--color-surface)] hover:bg-[var(--color-surface-elevated)] transition-colors text-left"
      >
        {isExpanded ? (
          <ChevronDown className="w-4 h-4 text-[var(--color-muted)] flex-shrink-0" />
        ) : (
          <ChevronRight className="w-4 h-4 text-[var(--color-muted)] flex-shrink-0" />
        )}
        <HelpCircle className="w-4 h-4 text-[var(--color-primary)] flex-shrink-0" />
        <span className="font-medium">{block.question}</span>
        {chosenOption && (
          <span className="ml-auto text-sm text-[var(--color-success)] flex items-center gap-1">
            <Check className="w-3 h-3" />
            {chosenOption.name}
          </span>
        )}
      </button>

      {/* Options */}
      {isExpanded && (
        <div className="border-t border-[var(--color-border)]">
          <div className="grid gap-4 p-4 md:grid-cols-2 lg:grid-cols-3">
            {block.options.map((option, index) => (
              <div
                key={index}
                className={`rounded-[var(--radius-md)] border-2 p-4 ${
                  option.chosen
                    ? 'border-[var(--color-success)] bg-[var(--color-success)]/5'
                    : 'border-[var(--color-border)] bg-[var(--color-surface)]'
                }`}
              >
                {/* Option name */}
                <div className="flex items-center gap-2 mb-3">
                  <h4 className="font-semibold">{option.name}</h4>
                  {option.chosen && (
                    <span className="px-2 py-0.5 text-xs font-medium bg-[var(--color-success)] text-white rounded-full">
                      Chosen
                    </span>
                  )}
                </div>

                {/* Pros */}
                {option.pros.length > 0 && (
                  <div className="mb-2">
                    <h5 className="text-xs font-semibold text-[var(--color-success)] uppercase tracking-wider mb-1">
                      Pros
                    </h5>
                    <ul className="space-y-1">
                      {option.pros.map((pro, i) => (
                        <li key={i} className="text-sm flex items-start gap-2">
                          <Check className="w-3 h-3 text-[var(--color-success)] mt-1 flex-shrink-0" />
                          <span>{pro}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Cons */}
                {option.cons.length > 0 && (
                  <div>
                    <h5 className="text-xs font-semibold text-[var(--color-danger)] uppercase tracking-wider mb-1">
                      Cons
                    </h5>
                    <ul className="space-y-1">
                      {option.cons.map((con, i) => (
                        <li key={i} className="text-sm flex items-start gap-2">
                          <X className="w-3 h-3 text-[var(--color-danger)] mt-1 flex-shrink-0" />
                          <span>{con}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Reasoning */}
          {block.reasoning && (
            <div className="px-4 pb-4">
              <div className="p-4 bg-[var(--color-primary)]/5 rounded-[var(--radius-md)] border border-[var(--color-primary)]/20">
                <h5 className="text-xs font-semibold text-[var(--color-primary)] uppercase tracking-wider mb-2">
                  Our Reasoning
                </h5>
                <p className="text-sm">{block.reasoning}</p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
