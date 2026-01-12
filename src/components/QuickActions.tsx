import { QuickActions as QuickActionsType } from '@/lib/types/post';
import { Github, ExternalLink, Copy, Terminal } from 'lucide-react';

interface QuickActionsProps {
  actions: QuickActionsType;
  repoUrl?: string;
}

export function QuickActions({ actions, repoUrl }: QuickActionsProps) {
  const hasActions = actions.githubTemplate || actions.stackblitzUrl || actions.codeSandboxUrl || actions.repoCloneCommand || repoUrl;
  
  if (!hasActions) return null;

  const handleCopyClone = async () => {
    const command = actions.repoCloneCommand || (repoUrl ? `git clone ${repoUrl}` : '');
    if (command) {
      await navigator.clipboard.writeText(command);
    }
  };

  return (
    <div className="flex flex-wrap gap-3 p-4 bg-[var(--color-surface)] rounded-[var(--radius-lg)] border border-[var(--color-border)]">
      <span className="w-full text-xs font-semibold text-[var(--color-muted)] uppercase tracking-wider mb-1">
        Quick Start
      </span>

      {/* GitHub Template */}
      {actions.githubTemplate && (
        <a
          href={actions.githubTemplate}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-4 py-2 bg-[var(--color-foreground)] text-[var(--color-background)] rounded-[var(--radius-md)] text-sm font-medium hover:opacity-90 transition-opacity"
        >
          <Github className="w-4 h-4" />
          Use this template
        </a>
      )}

      {/* StackBlitz */}
      {actions.stackblitzUrl && (
        <a
          href={actions.stackblitzUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-4 py-2 bg-[#1389FD] text-white rounded-[var(--radius-md)] text-sm font-medium hover:opacity-90 transition-opacity"
        >
          <ExternalLink className="w-4 h-4" />
          Open in StackBlitz
        </a>
      )}

      {/* CodeSandbox */}
      {actions.codeSandboxUrl && (
        <a
          href={actions.codeSandboxUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-4 py-2 bg-[#151515] text-white rounded-[var(--radius-md)] text-sm font-medium hover:opacity-90 transition-opacity"
        >
          <ExternalLink className="w-4 h-4" />
          Open in CodeSandbox
        </a>
      )}

      {/* View on GitHub */}
      {repoUrl && !actions.githubTemplate && (
        <a
          href={repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-4 py-2 bg-[var(--color-surface-elevated)] border border-[var(--color-border)] rounded-[var(--radius-md)] text-sm font-medium hover:bg-[var(--color-surface)] transition-colors"
        >
          <Github className="w-4 h-4" />
          View on GitHub
        </a>
      )}

      {/* Clone command */}
      {(actions.repoCloneCommand || repoUrl) && (
        <button
          onClick={handleCopyClone}
          className="flex items-center gap-2 px-4 py-2 bg-[var(--color-surface-elevated)] border border-[var(--color-border)] rounded-[var(--radius-md)] text-sm font-mono hover:bg-[var(--color-surface)] transition-colors group"
        >
          <Terminal className="w-4 h-4 text-[var(--color-muted)]" />
          <span className="text-[var(--color-muted)]">git clone</span>
          <Copy className="w-3 h-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
        </button>
      )}
    </div>
  );
}
