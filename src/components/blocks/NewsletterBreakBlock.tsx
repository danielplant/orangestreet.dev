import { NewsletterBreakBlock as NewsletterBreakBlockType } from '@/lib/types/blocks';
import { EmailSignup } from '@/components/EmailSignup';

interface NewsletterBreakBlockProps {
  block: NewsletterBreakBlockType;
}

export function NewsletterBreakBlock({ block }: NewsletterBreakBlockProps) {
  return (
    <div className="my-10 py-8 border-y border-[var(--color-border)]">
      <EmailSignup
        headline={block.headline || "Enjoying this? Get notified of new projects"}
        description={block.description || "No spam. Unsubscribe anytime."}
        variant="inline"
      />
    </div>
  );
}
