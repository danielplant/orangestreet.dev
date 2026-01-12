import { CalloutBlock as CalloutBlockType } from '@/lib/types/blocks';
import { Lightbulb, AlertTriangle, Info, AlertCircle, FileText } from 'lucide-react';

interface CalloutBlockProps {
  block: CalloutBlockType;
}

const variantConfig = {
  tip: {
    icon: Lightbulb,
    bgColor: 'var(--color-success-background)',
    borderColor: 'var(--color-success-border)',
    iconColor: 'var(--color-success)',
    textColor: 'var(--color-success-foreground)',
    defaultTitle: 'Tip',
  },
  warning: {
    icon: AlertTriangle,
    bgColor: 'var(--color-warning-background)',
    borderColor: 'var(--color-warning-border)',
    iconColor: 'var(--color-warning)',
    textColor: 'var(--color-warning-foreground)',
    defaultTitle: 'Warning',
  },
  info: {
    icon: Info,
    bgColor: 'var(--color-info-background)',
    borderColor: 'var(--color-info-border)',
    iconColor: 'var(--color-info)',
    textColor: 'var(--color-info-foreground)',
    defaultTitle: 'Info',
  },
  danger: {
    icon: AlertCircle,
    bgColor: 'var(--color-error-background)',
    borderColor: 'var(--color-error-border)',
    iconColor: 'var(--color-error)',
    textColor: 'var(--color-error-foreground)',
    defaultTitle: 'Danger',
  },
  note: {
    icon: FileText,
    bgColor: 'var(--color-background-muted)',
    borderColor: 'var(--color-border)',
    iconColor: 'var(--color-foreground-muted)',
    textColor: 'var(--color-foreground)',
    defaultTitle: 'Note',
  },
};

export function CalloutBlock({ block }: CalloutBlockProps) {
  const config = variantConfig[block.variant];
  const Icon = config.icon;
  const title = block.title || config.defaultTitle;

  return (
    <aside
      className="rounded-lg p-[var(--callout-padding)] border-l-[var(--callout-border-width)]"
      style={{
        backgroundColor: config.bgColor,
        borderLeftColor: config.borderColor,
        borderTop: `1px solid ${config.borderColor}`,
        borderRight: `1px solid ${config.borderColor}`,
        borderBottom: `1px solid ${config.borderColor}`,
        borderTopLeftRadius: 0,
        borderBottomLeftRadius: 0,
      }}
      role="note"
    >
      <div className="flex gap-3">
        <Icon 
          className="w-[var(--callout-icon-size)] h-[var(--callout-icon-size)] shrink-0 mt-0.5"
          style={{ color: config.iconColor }}
        />
        <div>
          <p 
            className="font-semibold text-sm uppercase tracking-wide mb-1"
            style={{ color: config.iconColor }}
          >
            {title}
          </p>
          <p 
            className="text-sm leading-relaxed"
            style={{ color: config.textColor }}
          >
            {block.content}
          </p>
        </div>
      </div>
    </aside>
  );
}
