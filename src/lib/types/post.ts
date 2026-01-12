import { Block } from './blocks';

export interface Asset {
  id: string;
  type: 'screenshot' | 'diagram' | 'photo' | 'video-clip';
  original: string;
  variants?: {
    web?: string;
    twitter?: string;
    instagram?: string;
    tiktok?: string;
    thumbnail?: string;
  };
  alt: string;
  caption?: string;
}

export interface Author {
  name: string;
  role?: 'author' | 'contributor' | 'guest';
  url?: string;
  avatar?: string;
  bio?: string;
}

// Content type - what kind of post is this?
export type ContentType = 
  | 'project'      // Full weekly project (default)
  | 'quick-tip'    // Short tips, single concept
  | 'roundup'      // Curated links, weekly digest
  | 'podcast'      // Audio episode
  | 'qa'           // Q&A format
  | 'guest-post'   // Guest contribution
  | 'announcement'; // Site/meta announcements

// Editorial workflow status
export type EditorialStatus = 
  | 'draft'        // Work in progress
  | 'submitted'    // Guest submitted, awaiting review
  | 'in-review'    // Being reviewed by editors
  | 'approved'     // Approved, ready to publish
  | 'published'    // Live on site
  | 'rejected';    // Not accepted (with notes)

// Prerequisite with optional check command
export interface Prerequisite {
  name: string;
  description?: string;
  checkCommand?: string;      // e.g., "node --version"
  expectedOutput?: string;    // e.g., "v18" or higher
  installUrl?: string;        // Link to installation guide
  required: boolean;
}

// Preview of what reader will build
export interface PostPreview {
  image?: string;             // Screenshot of final result
  description: string;        // "By the end, you'll have..."
  demoUrl?: string;           // Live demo link if available
  features?: string[];        // Bullet list of what they'll build
}

// Quick actions for the post
export interface QuickActions {
  githubTemplate?: string;    // "Use this template" URL
  stackblitzUrl?: string;     // "Open in StackBlitz"
  codeSandboxUrl?: string;    // "Open in CodeSandbox"
  repoCloneCommand?: string;  // "git clone ..."
}

export interface Post {
  // === CORE (required) ===
  id: string;
  slug: string;
  title: string;
  publishedAt: string;
  
  // === CONTENT TYPE ===
  contentType?: ContentType;  // Defaults to 'project' if not specified
  
  // === PREVIEW - What You'll Build (NEW) ===
  preview?: PostPreview;
  
  // === PREREQUISITES WITH CHECKS (NEW - enhanced) ===
  prerequisiteChecks?: Prerequisite[];
  
  // === QUICK ACTIONS (NEW) ===
  quickActions?: QuickActions;
  
  // === CONTENT ===
  blocks: Block[];
  assets: Asset[];
  
  // === SUMMARIES (required - critical for distribution) ===
  meta: {
    summary: string;
    hookLine: string;
    keyPoints: string[];
    targetAudience: string;
    estimatedReadTime: number;
  };
  
  // === REPO (optional) ===
  repo?: {
    url: string;
    branch?: string;
  };
  
  // === TAXONOMY (optional) ===
  tags?: string[];
  difficulty?: 'beginner' | 'intermediate' | 'advanced';
  series?: {
    name: string;
    part: number;
    totalParts?: number;
  };
  prerequisites?: string[];
  
  // === PEOPLE (optional) ===
  authors?: Author[];
  collaborators?: string[];
  sponsoredBy?: {
    name: string;
    url: string;
    disclosure: string;
  };
  
  // === COST/REQUIREMENTS (optional) ===
  estimatedCost?: string;
  requirements?: string[];
  
  // === ALTERNATIVE FORMATS (optional) ===
  alternateFormats?: {
    audioVersion?: string;
    videoVersion?: string;
    translations?: Record<string, string>;
  };
  
  // === DISTRIBUTION TRACKING (populated by agents) ===
  distribution?: {
    twitter?: { threadId: string; url: string; publishedAt: string };
    tiktok?: { videoId: string; url: string; publishedAt: string };
    instagram?: { postId: string; url: string; publishedAt: string };
    linkedin?: { postId: string; url: string; publishedAt: string };
    substack?: { postId: string; url: string; publishedAt: string };
    youtube?: { videoId: string; url: string; publishedAt: string };
    newsletter?: { campaignId: string; sentAt: string };
  };
  
  // === META/ADMIN (optional) ===
  changelog?: {
    date: string;
    description: string;
  }[];
  aiContext?: string;
  draft?: boolean;
  
  // === EDITORIAL/SUBMISSION (optional) ===
  editorialStatus?: EditorialStatus;
  submittedBy?: {
    name: string;
    email: string;
    submittedAt: string;
  };
  editorialNotes?: string;        // Internal notes, not shown publicly
  reviewedBy?: string;            // Editor who reviewed
  reviewedAt?: string;            // When reviewed
  
  // === SCHEDULING (optional) ===
  scheduledFor?: string;          // ISO date - publish at this time
  
  // === VISIBILITY (optional) ===
  featured?: boolean;             // Pin to top / feature on homepage
  access?: 'free' | 'subscribers' | 'premium';  // Content access level
  
  // === STATS (populated by analytics, optional) ===
  stats?: {
    views?: number;
    uniqueViews?: number;
    completionRate?: number;      // % who read to end
    avgReadTime?: number;         // Actual vs estimated
  };
  
  // === ENGAGEMENT (optional) ===
  commentsEnabled?: boolean;
  reactions?: {
    likes?: number;
    bookmarks?: number;
  };
  
  // === CROSS-POSTING (optional) ===
  canonicalUrl?: string;          // If originally posted elsewhere
  
  // === PODCAST (optional - for audio content) ===
  podcast?: {
    audioUrl: string;
    duration: number;             // Seconds
    transcript?: string;          // Full transcript
    showNotes?: string;           // Episode show notes
  };
  
  // === RELATED CONTENT (optional) ===
  relatedPosts?: string[];
  footnotes?: {
    id: string;
    content: string;
  }[];
}

export interface PostSummary {
  id: string;
  slug: string;
  title: string;
  publishedAt: string;
  summary: string;
  hookLine: string;
  contentType?: ContentType;
  difficulty?: 'beginner' | 'intermediate' | 'advanced';
  estimatedReadTime: number;
  tags?: string[];
  featured?: boolean;
  draft?: boolean;
}
