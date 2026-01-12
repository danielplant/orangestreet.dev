import { NextResponse } from 'next/server';
import { getPostBySlug } from '@/lib/posts';
import { Block } from '@/lib/types/blocks';

interface RouteParams {
  params: Promise<{ slug: string }>;
}

interface VideoSegment {
  type: 'intro' | 'step' | 'code' | 'callout' | 'outro';
  narration: string;
  visualHint: string;
  duration: number;
  assetId?: string;
}

function blockToSegment(block: Block, postSlug: string): VideoSegment | null {
  // Use distribution hints if available
  const visual = block.distribution?.visualHint || 'screenshot';
  const duration = block.distribution?.duration || 5;
  const narration = block.distribution?.narration;

  switch (block.type) {
    case 'text':
      if (!narration && block.content.length < 50) return null;
      return {
        type: 'step',
        narration: narration || block.content,
        visualHint: visual,
        duration: Math.max(duration, Math.ceil(block.content.length / 150) * 3),
      };
    
    case 'step':
      return {
        type: 'step',
        narration: narration || `Step ${block.stepNumber}: ${block.instruction}`,
        visualHint: block.code ? 'show-code-typing' : visual,
        duration: block.code ? 8 : 5,
      };
    
    case 'code':
      return {
        type: 'code',
        narration: narration || `Here's the code`,
        visualHint: 'show-code-typing',
        duration: Math.max(5, Math.ceil(block.code.split('\n').length * 0.5)),
      };
    
    case 'screenshot':
      return {
        type: 'step',
        narration: narration || block.caption || 'Here\'s what it looks like',
        visualHint: 'screenshot',
        duration: 4,
        assetId: block.assetId,
      };
    
    case 'callout':
      if (block.variant === 'tip') {
        return {
          type: 'callout',
          narration: narration || `Pro tip: ${block.content}`,
          visualHint: 'talking-head',
          duration: 5,
        };
      }
      return null;
    
    default:
      return null;
  }
}

export async function GET(request: Request, { params }: RouteParams) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return NextResponse.json(
      { error: 'Post not found' },
      { status: 404 }
    );
  }

  const segments: VideoSegment[] = [];

  // Intro segment
  segments.push({
    type: 'intro',
    narration: post.meta.hookLine,
    visualHint: 'talking-head',
    duration: 5,
  });

  // Content segments
  const contentSegments = post.blocks
    .map((block) => blockToSegment(block, slug))
    .filter((s): s is VideoSegment => s !== null)
    .slice(0, 8); // Limit for TikTok length

  segments.push(...contentSegments);

  // Outro
  segments.push({
    type: 'outro',
    narration: 'Full tutorial link in bio. Follow for more AI builds.',
    visualHint: 'talking-head',
    duration: 4,
  });

  const totalDuration = segments.reduce((sum, s) => sum + s.duration, 0);

  return NextResponse.json({
    title: post.title,
    slug: post.slug,
    segments,
    totalDuration,
    estimatedLength: `${Math.floor(totalDuration / 60)}:${String(totalDuration % 60).padStart(2, '0')}`,
    postUrl: `https://orange-street.com/posts/${slug}`,
    generated: new Date().toISOString(),
    
    // Suggested TikTok metadata
    suggestedCaption: `${post.meta.hookLine} #ai #coding #tutorial #buildinpublic`,
    suggestedHashtags: ['ai', 'coding', 'tutorial', 'buildinpublic', 'tech', ...(post.tags || [])],
  });
}
