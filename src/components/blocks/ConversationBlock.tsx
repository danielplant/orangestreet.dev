'use client';

import { useState } from 'react';
import { ConversationBlock as ConversationBlockType } from '@/lib/types/blocks';
import { ChevronDown, ChevronRight, User, Bot, Settings } from 'lucide-react';

interface Props {
  block: ConversationBlockType;
}

export function ConversationBlock({ block }: Props) {
  const [isExpanded, setIsExpanded] = useState(!block.collapsed);

  const getRoleIcon = (role: 'user' | 'assistant' | 'system') => {
    switch (role) {
      case 'user':
        return <User className="w-4 h-4" />;
      case 'assistant':
        return <Bot className="w-4 h-4" />;
      case 'system':
        return <Settings className="w-4 h-4" />;
    }
  };

  const getRoleLabel = (role: 'user' | 'assistant' | 'system') => {
    switch (role) {
      case 'user':
        return 'You';
      case 'assistant':
        return block.model || 'Assistant';
      case 'system':
        return 'System';
    }
  };

  const getRoleStyles = (role: 'user' | 'assistant' | 'system') => {
    switch (role) {
      case 'user':
        return 'bg-[var(--color-surface-elevated)] border-[var(--color-border)]';
      case 'assistant':
        return 'bg-[var(--color-primary)]/5 border-[var(--color-primary)]/20';
      case 'system':
        return 'bg-[var(--color-secondary)]/5 border-[var(--color-secondary)]/20';
    }
  };

  return (
    <div className="my-6 border border-[var(--color-border)] rounded-[var(--radius-lg)] overflow-hidden">
      {/* Header */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center gap-2 px-4 py-3 bg-[var(--color-surface)] hover:bg-[var(--color-surface-elevated)] transition-colors text-left"
      >
        {isExpanded ? (
          <ChevronDown className="w-4 h-4 text-[var(--color-muted)]" />
        ) : (
          <ChevronRight className="w-4 h-4 text-[var(--color-muted)]" />
        )}
        <Bot className="w-4 h-4 text-[var(--color-primary)]" />
        <span className="font-medium text-sm">AI Conversation</span>
        {block.model && (
          <span className="text-xs text-[var(--color-muted)] ml-auto">
            {block.model}
          </span>
        )}
        <span className="text-xs text-[var(--color-muted)]">
          {block.messages.length} messages
        </span>
      </button>

      {/* Context */}
      {block.context && isExpanded && (
        <div className="px-4 py-2 bg-[var(--color-surface)] border-b border-[var(--color-border)] text-sm text-[var(--color-muted)] italic">
          {block.context}
        </div>
      )}

      {/* Messages */}
      {isExpanded && (
        <div className="divide-y divide-[var(--color-border)]">
          {block.messages.map((message, index) => (
            <div
              key={index}
              className={`p-4 ${getRoleStyles(message.role)}`}
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[var(--color-surface-elevated)]">
                  {getRoleIcon(message.role)}
                </span>
                <span className="text-sm font-medium">
                  {getRoleLabel(message.role)}
                </span>
                {message.timestamp && (
                  <span className="text-xs text-[var(--color-muted)] ml-auto">
                    {message.timestamp}
                  </span>
                )}
              </div>
              <div className="pl-8 prose prose-sm max-w-none whitespace-pre-wrap">
                {message.content}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
