// Distribution metadata that every block can have
export interface BlockDistribution {
  twitterAlt?: string;
  narration?: string;
  visualHint?: 'screenshot' | 'show-code-typing' | 'talking-head' | 'diagram' | 'skip';
  duration?: number;
}

// Base interface for all blocks
interface BlockBase {
  id: string;
  distribution?: BlockDistribution;
}

// === CORE BLOCKS ===

export interface TextBlock extends BlockBase {
  type: 'text';
  content: string;
  format?: 'paragraph' | 'lead';
}

export interface CodeBlock extends BlockBase {
  type: 'code';
  language: string;
  code: string;
  filename?: string;
  highlightLines?: number[];
  showLineNumbers?: boolean;
}

export interface StepBlock extends BlockBase {
  type: 'step';
  stepNumber: number;
  title: string;
  instruction: string;
  code?: string;
  codeLanguage?: string;
  expectedOutput?: string;
  // NEW: Per-step metadata
  estimatedMinutes?: number;     // Time estimate for this step
  difficulty?: 'easy' | 'medium' | 'hard';  // Step-specific difficulty
  checkpoint?: boolean;          // Good place to take a break
  optional?: boolean;            // Can be skipped
}

export interface ScreenshotBlock extends BlockBase {
  type: 'screenshot';
  assetId: string;
  alt: string;
  caption?: string;
  width?: number;
  height?: number;
}

export interface RepoLinkBlock extends BlockBase {
  type: 'repo-link';
  url: string;
  name: string;
  description?: string;
  stars?: number;
  language?: string;
}

export interface CalloutBlock extends BlockBase {
  type: 'callout';
  variant: 'tip' | 'warning' | 'info' | 'danger' | 'note';
  title?: string;
  content: string;
}

// === ADDED BLOCKS ===

export interface PullQuoteBlock extends BlockBase {
  type: 'pull-quote';
  quote: string;
  attribution?: string;
  source?: string;
}

export interface EmbeddedTweetBlock extends BlockBase {
  type: 'embedded-tweet';
  tweetId: string;
  username: string;
}

export interface EmbeddedVideoBlock extends BlockBase {
  type: 'embedded-video';
  platform: 'youtube' | 'loom' | 'vimeo';
  videoId: string;
  title?: string;
  startTime?: number;
}

export interface CollapsibleSectionBlock extends BlockBase {
  type: 'collapsible';
  title: string;
  content: string;
  defaultOpen?: boolean;
}

export interface TableBlock extends BlockBase {
  type: 'table';
  headers: string[];
  rows: string[][];
  caption?: string;
}

export interface NewsletterBreakBlock extends BlockBase {
  type: 'newsletter-break';
  headline?: string;
  description?: string;
}

export interface FootnoteBlock extends BlockBase {
  type: 'footnote';
  footnoteId: string;
  content: string;
}

export interface AuthorBioBlock extends BlockBase {
  type: 'author-bio';
  name: string;
  avatar?: string;
  bio: string;
  links?: {
    twitter?: string;
    github?: string;
    website?: string;
  };
}

export interface RelatedPostsBlock extends BlockBase {
  type: 'related-posts';
  postSlugs: string[];
  title?: string;
}

// === FUTURE BLOCKS ===

export interface PromptPlaygroundBlock extends BlockBase {
  type: 'prompt-playground';
  initialPrompt: string;
  systemMessage?: string;
  placeholder?: string;
}

// === NEW BLOCKS (Shipper-style content quality) ===

// Show actual AI conversation snippets
export interface ConversationBlock extends BlockBase {
  type: 'conversation';
  messages: {
    role: 'user' | 'assistant' | 'system';
    content: string;
    timestamp?: string;
  }[];
  context?: string;              // "This was our third attempt..."
  model?: string;                // "Claude 3.5 Sonnet"
  collapsed?: boolean;           // Start collapsed for long convos
}

// Side-by-side before/after comparison
export interface BeforeAfterBlock extends BlockBase {
  type: 'before-after';
  before: {
    label?: string;              // "Before" or custom
    image?: string;
    code?: string;
    codeLanguage?: string;
    description?: string;
  };
  after: {
    label?: string;              // "After" or custom
    image?: string;
    code?: string;
    codeLanguage?: string;
    description?: string;
  };
  caption?: string;
}

// Show decision-making process - alternatives considered
export interface DecisionBlock extends BlockBase {
  type: 'decision';
  question: string;              // "How should we handle state management?"
  options: {
    name: string;                // "Redux"
    pros: string[];
    cons: string[];
    chosen: boolean;
  }[];
  reasoning?: string;            // "We chose X because..."
  collapsed?: boolean;
}

// Document failures and learnings
export interface FailureBlock extends BlockBase {
  type: 'failure';
  title: string;                 // "This didn't work"
  whatWeTried: string;
  whyItFailed: string;
  whatWeLearned: string;
  code?: string;                 // The failing code
  codeLanguage?: string;
  errorMessage?: string;
}

// End-of-post reflection / retrospective
export interface ReflectionBlock extends BlockBase {
  type: 'reflection';
  title?: string;                // "What I'd do differently"
  insights: string[];            // Bullet list of learnings
  timeSpent?: string;            // "About 6 hours total"
  difficultyReflection?: string; // "Harder than expected because..."
  nextTime?: string;             // "Next time I would..."
}

// Union type of all blocks
export type Block =
  | TextBlock
  | CodeBlock
  | StepBlock
  | ScreenshotBlock
  | RepoLinkBlock
  | CalloutBlock
  | PullQuoteBlock
  | EmbeddedTweetBlock
  | EmbeddedVideoBlock
  | CollapsibleSectionBlock
  | TableBlock
  | NewsletterBreakBlock
  | FootnoteBlock
  | AuthorBioBlock
  | RelatedPostsBlock
  | PromptPlaygroundBlock
  // NEW Shipper-style blocks
  | ConversationBlock
  | BeforeAfterBlock
  | DecisionBlock
  | FailureBlock
  | ReflectionBlock;

// Type guard helpers
export function isTextBlock(block: Block): block is TextBlock {
  return block.type === 'text';
}

export function isCodeBlock(block: Block): block is CodeBlock {
  return block.type === 'code';
}

export function isStepBlock(block: Block): block is StepBlock {
  return block.type === 'step';
}

export function isCalloutBlock(block: Block): block is CalloutBlock {
  return block.type === 'callout';
}
