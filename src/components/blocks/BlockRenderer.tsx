import { Block } from '@/lib/types/blocks';
import { TextBlock } from './TextBlock';
import { CodeBlock } from './CodeBlock';
import { StepBlock } from './StepBlock';
import { ScreenshotBlock } from './ScreenshotBlock';
import { RepoLinkBlock } from './RepoLinkBlock';
import { CalloutBlock } from './CalloutBlock';
import { PullQuoteBlock } from './PullQuoteBlock';
import { EmbeddedTweetBlock } from './EmbeddedTweetBlock';
import { EmbeddedVideoBlock } from './EmbeddedVideoBlock';
import { CollapsibleSectionBlock } from './CollapsibleSectionBlock';
import { TableBlock } from './TableBlock';
import { NewsletterBreakBlock } from './NewsletterBreakBlock';
import { FootnoteBlock } from './FootnoteBlock';
import { AuthorBioBlock } from './AuthorBioBlock';
import { RelatedPostsBlock } from './RelatedPostsBlock';
// NEW Shipper-style blocks
import { ConversationBlock } from './ConversationBlock';
import { BeforeAfterBlock } from './BeforeAfterBlock';
import { DecisionBlock } from './DecisionBlock';
import { FailureBlock } from './FailureBlock';
import { ReflectionBlock } from './ReflectionBlock';

interface BlockRendererProps {
  block: Block;
  postSlug: string;
}

export function BlockRenderer({ block, postSlug }: BlockRendererProps) {
  switch (block.type) {
    case 'text':
      return <TextBlock block={block} />;
    case 'code':
      return <CodeBlock block={block} />;
    case 'step':
      return <StepBlock block={block} />;
    case 'screenshot':
      return <ScreenshotBlock block={block} postSlug={postSlug} />;
    case 'repo-link':
      return <RepoLinkBlock block={block} />;
    case 'callout':
      return <CalloutBlock block={block} />;
    case 'pull-quote':
      return <PullQuoteBlock block={block} />;
    case 'embedded-tweet':
      return <EmbeddedTweetBlock block={block} />;
    case 'embedded-video':
      return <EmbeddedVideoBlock block={block} />;
    case 'collapsible':
      return <CollapsibleSectionBlock block={block} />;
    case 'table':
      return <TableBlock block={block} />;
    case 'newsletter-break':
      return <NewsletterBreakBlock block={block} />;
    case 'footnote':
      return <FootnoteBlock block={block} />;
    case 'author-bio':
      return <AuthorBioBlock block={block} />;
    case 'related-posts':
      return <RelatedPostsBlock block={block} />;
    // NEW Shipper-style blocks
    case 'conversation':
      return <ConversationBlock block={block} />;
    case 'before-after':
      return <BeforeAfterBlock block={block} />;
    case 'decision':
      return <DecisionBlock block={block} />;
    case 'failure':
      return <FailureBlock block={block} />;
    case 'reflection':
      return <ReflectionBlock block={block} />;
    default:
      console.warn(`Unknown block type: ${(block as Block).type}`);
      return null;
  }
}

interface BlockListProps {
  blocks: Block[];
  postSlug: string;
}

export function BlockList({ blocks, postSlug }: BlockListProps) {
  return (
    <div className="space-y-6">
      {blocks.map((block) => (
        <BlockRenderer key={block.id} block={block} postSlug={postSlug} />
      ))}
    </div>
  );
}
