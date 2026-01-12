import { NextResponse } from 'next/server';
import { getPostBySlug } from '@/lib/posts';
import { Block } from '@/lib/types/blocks';

interface RouteParams {
  params: Promise<{ slug: string }>;
}

function blockToTweet(block: Block): string | null {
  // Use distribution.twitterAlt if available
  if (block.distribution?.twitterAlt) {
    if (block.distribution.twitterAlt === 'skip') return null;
    return block.distribution.twitterAlt;
  }

  // Default conversions
  switch (block.type) {
    case 'text':
      return block.content.length > 280 
        ? block.content.slice(0, 277) + '...'
        : block.content;
    case 'pull-quote':
      return `"${block.quote}"${block.attribution ? ` — ${block.attribution}` : ''}`;
    case 'step':
      return `${block.stepNumber}. ${block.title}`;
    case 'callout':
      const emoji = {
        tip: '💡',
        warning: '⚠️',
        info: 'ℹ️',
        danger: '🚨',
        note: '📝',
      }[block.variant];
      return `${emoji} ${block.content.slice(0, 260)}`;
    case 'code':
      return null; // Skip code blocks in thread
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

  const postUrl = `https://orange-street.com/posts/${slug}`;

  // Build thread
  const thread: string[] = [];

  // First tweet: Hook + link
  thread.push(`${post.meta.hookLine}\n\nA thread 🧵`);

  // Key points as tweets
  post.meta.keyPoints.forEach((point, index) => {
    thread.push(`${index + 1}. ${point}`);
  });

  // Selected blocks that translate well to tweets
  const tweetableBlocks = post.blocks
    .map(blockToTweet)
    .filter((t): t is string => t !== null)
    .slice(0, 5); // Limit to 5 additional tweets

  thread.push(...tweetableBlocks);

  // Final tweet: CTA + link
  thread.push(`Full walkthrough with code:\n\n${postUrl}`);

  return NextResponse.json({
    title: post.title,
    slug: post.slug,
    thread,
    threadLength: thread.length,
    postUrl,
    generated: new Date().toISOString(),
  });
}
