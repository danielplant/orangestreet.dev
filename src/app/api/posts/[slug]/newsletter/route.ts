import { NextResponse } from 'next/server';
import { getPostBySlug } from '@/lib/posts';
import { Block } from '@/lib/types/blocks';

interface RouteParams {
  params: Promise<{ slug: string }>;
}

function blockToHtml(block: Block, postSlug: string): string {
  switch (block.type) {
    case 'text':
      return `<p>${block.content}</p>`;
    
    case 'step':
      return `
        <div style="margin: 20px 0; padding-left: 20px; border-left: 3px solid #1f3b5b;">
          <p style="font-weight: bold; margin-bottom: 8px;">Step ${block.stepNumber}: ${block.title}</p>
          <p style="color: #4b443d;">${block.instruction}</p>
          ${block.code ? `<pre style="background: #f2efea; padding: 12px; border-radius: 6px; overflow-x: auto;"><code>${escapeHtml(block.code)}</code></pre>` : ''}
        </div>
      `;
    
    case 'code':
      return `
        <pre style="background: #f2efea; padding: 16px; border-radius: 6px; overflow-x: auto; font-family: monospace;">
          <code>${escapeHtml(block.code)}</code>
        </pre>
      `;
    
    case 'callout':
      const colors = {
        tip: { bg: '#e6f3ec', border: '#2f6f52' },
        warning: { bg: '#f6ecdf', border: '#a2651c' },
        info: { bg: '#e7eef6', border: '#2f5d8a' },
        danger: { bg: '#f7e7e6', border: '#b0352f' },
        note: { bg: '#e6dfd6', border: '#d1c7bb' },
      };
      const style = colors[block.variant];
      return `
        <div style="background: ${style.bg}; border-left: 3px solid ${style.border}; padding: 16px; border-radius: 0 6px 6px 0; margin: 16px 0;">
          <p style="font-weight: bold; margin-bottom: 4px; text-transform: uppercase; font-size: 12px;">${block.title || block.variant}</p>
          <p style="margin: 0;">${block.content}</p>
        </div>
      `;
    
    case 'pull-quote':
      return `
        <blockquote style="border-left: 3px solid #1f3b5b; padding-left: 20px; margin: 24px 0; font-style: italic; font-size: 18px;">
          "${block.quote}"
          ${block.attribution ? `<footer style="font-size: 14px; color: #7a726a; margin-top: 8px;">— ${block.attribution}</footer>` : ''}
        </blockquote>
      `;
    
    case 'screenshot':
      return `
        <figure style="margin: 24px 0;">
          <img src="https://orange-street.com/content/posts/${postSlug}/assets/${block.assetId}" alt="${block.alt}" style="max-width: 100%; border-radius: 6px;" />
          ${block.caption ? `<figcaption style="text-align: center; color: #7a726a; font-size: 14px; margin-top: 8px;">${block.caption}</figcaption>` : ''}
        </figure>
      `;
    
    default:
      return '';
  }
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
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
  const formattedDate = new Date(post.publishedAt).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  // Build email HTML
  const contentHtml = post.blocks
    .map((block) => blockToHtml(block, slug))
    .join('\n');

  const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${post.title}</title>
</head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #1b1a17; max-width: 600px; margin: 0 auto; padding: 20px;">
  
  <header style="text-align: center; padding-bottom: 24px; border-bottom: 1px solid #e6dfd6;">
    <a href="https://orange-street.com" style="color: #1f3b5b; text-decoration: none; font-weight: bold; font-size: 18px;">Orange Street</a>
  </header>

  <article style="padding: 32px 0;">
    <p style="text-transform: uppercase; letter-spacing: 0.1em; font-size: 12px; color: #7a726a; margin-bottom: 8px;">
      Project #${post.id.padStart(3, '0')}
    </p>
    
    <h1 style="font-size: 28px; margin: 0 0 16px 0; line-height: 1.2;">
      <a href="${postUrl}" style="color: #1b1a17; text-decoration: none;">${post.title}</a>
    </h1>
    
    <p style="font-size: 18px; color: #4b443d; margin-bottom: 16px;">
      ${post.meta.hookLine}
    </p>
    
    <p style="font-size: 14px; color: #7a726a;">
      ${formattedDate} · ${post.meta.estimatedReadTime} min read
    </p>
    
    ${post.repo ? `
    <p style="margin-top: 16px;">
      <a href="${post.repo.url}" style="display: inline-block; padding: 8px 16px; background: #f2efea; border-radius: 6px; color: #1b1a17; text-decoration: none; font-size: 14px;">
        📦 View on GitHub
      </a>
    </p>
    ` : ''}
    
    <hr style="border: none; border-top: 1px solid #e6dfd6; margin: 32px 0;">
    
    ${contentHtml}
    
    <hr style="border: none; border-top: 1px solid #e6dfd6; margin: 32px 0;">
    
    <p style="text-align: center;">
      <a href="${postUrl}" style="display: inline-block; padding: 12px 24px; background: #1f3b5b; color: white; text-decoration: none; border-radius: 6px; font-weight: 500;">
        Read the full post →
      </a>
    </p>
  </article>

  <footer style="text-align: center; padding-top: 24px; border-top: 1px solid #e6dfd6; font-size: 14px; color: #7a726a;">
    <p>You're receiving this because you subscribed to Orange Street.</p>
    <p>
      <a href="{{unsubscribe_url}}" style="color: #7a726a;">Unsubscribe</a>
    </p>
  </footer>

</body>
</html>
  `.trim();

  // Plain text version
  const plainText = `
${post.title}
${'='.repeat(post.title.length)}

${post.meta.hookLine}

${formattedDate} · ${post.meta.estimatedReadTime} min read

${post.repo ? `GitHub: ${post.repo.url}\n` : ''}
---

${post.meta.keyPoints.map((point, i) => `${i + 1}. ${point}`).join('\n')}

---

Read the full post: ${postUrl}

---
You're receiving this because you subscribed to Orange Street.
Unsubscribe: {{unsubscribe_url}}
  `.trim();

  return NextResponse.json({
    title: post.title,
    slug: post.slug,
    subject: `[Orange Street] ${post.title}`,
    previewText: post.meta.hookLine,
    html,
    plainText,
    postUrl,
    generated: new Date().toISOString(),
  });
}
