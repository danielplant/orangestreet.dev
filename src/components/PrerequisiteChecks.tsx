'use client';

import { useState } from 'react';
import { Prerequisite } from '@/lib/types/post';
import { CheckCircle, XCircle, Terminal, ExternalLink, ChevronDown, ChevronRight } from 'lucide-react';

interface PrerequisiteChecksProps {
  prerequisites: Prerequisite[];
}

export function PrerequisiteChecks({ prerequisites }: PrerequisiteChecksProps) {
  const [isExpanded, setIsExpanded] = useState(true);

  const requiredCount = prerequisites.filter(p => p.required).length;

  return (
    <div className="my-8 border border-[var(--color-border)] rounded-[var(--radius-lg)] overflow-hidden">
      {/* Header */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center gap-3 px-4 py-3 bg-[var(--color-surface)] hover:bg-[var(--color-surface-elevated)] transition-colors text-left"
      >
        {isExpanded ? (
          <ChevronDown className="w-4 h-4 text-[var(--color-muted)]" />
        ) : (
          <ChevronRight className="w-4 h-4 text-[var(--color-muted)]" />
        )}
        <Terminal className="w-4 h-4 text-[var(--color-primary)]" />
        <span className="font-medium">Before You Start</span>
        <span className="ml-auto text-sm text-[var(--color-muted)]">
          {requiredCount} required
        </span>
      </button>

      {/* Prerequisites list */}
      {isExpanded && (
        <div className="divide-y divide-[var(--color-border)]">
          {prerequisites.map((prereq, index) => (
            <div key={index} className="p-4 flex items-start gap-4">
              {/* Status icon placeholder - in real use, this could check locally */}
              <div className="flex-shrink-0 mt-0.5">
                {prereq.required ? (
                  <div className="w-5 h-5 rounded-full border-2 border-[var(--color-primary)] flex items-center justify-center">
                    <span className="text-xs font-bold text-[var(--color-primary)]">!</span>
                  </div>
                ) : (
                  <div className="w-5 h-5 rounded-full border-2 border-[var(--color-muted)] flex items-center justify-center">
                    <span className="text-xs text-[var(--color-muted)]">?</span>
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-medium">{prereq.name}</span>
                  {!prereq.required && (
                    <span className="px-2 py-0.5 text-xs bg-[var(--color-surface-elevated)] rounded-full text-[var(--color-muted)]">
                      Optional
                    </span>
                  )}
                </div>

                {prereq.description && (
                  <p className="text-sm text-[var(--color-muted)] mt-1">
                    {prereq.description}
                  </p>
                )}

                {/* Check command */}
                {prereq.checkCommand && (
                  <div className="mt-2 flex items-center gap-2">
                    <code className="px-2 py-1 bg-[var(--color-surface-elevated)] rounded text-xs font-mono">
                      {prereq.checkCommand}
                    </code>
                    {prereq.expectedOutput && (
                      <span className="text-xs text-[var(--color-muted)]">
                        → {prereq.expectedOutput}
                      </span>
                    )}
                  </div>
                )}
              </div>

              {/* Install link */}
              {prereq.installUrl && (
                <a
                  href={prereq.installUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-shrink-0 flex items-center gap-1 text-sm text-[var(--color-primary)] hover:underline"
                >
                  Install
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
