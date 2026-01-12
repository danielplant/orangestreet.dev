import { ImageResponse } from 'next/og';
import { NextRequest } from 'next/server';

export const runtime = 'edge';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  
  const title = searchParams.get('title') || 'Orange Street';
  const subtitle = searchParams.get('subtitle') || 'Weekly AI projects you can build yourself';
  const type = searchParams.get('type') || 'default';

  // Colors from Press Ledger theme
  const colors = {
    background: '#f8f4ee',
    foreground: '#1b1a17',
    primary: '#1f3b5b',
    secondary: '#7a2f2f',
    muted: '#6b6b6b',
  };

  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          backgroundColor: colors.background,
          padding: '60px',
        }}
      >
        {/* Top bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '40px',
          }}
        >
          {/* Logo/Brand */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
            }}
          >
            <div
              style={{
                width: '48px',
                height: '48px',
                backgroundColor: colors.primary,
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: '24px',
                fontWeight: 'bold',
              }}
            >
              OS
            </div>
            <span
              style={{
                fontSize: '24px',
                fontWeight: '600',
                color: colors.foreground,
              }}
            >
              Orange Street
            </span>
          </div>

          {/* Type badge */}
          {type !== 'default' && (
            <div
              style={{
                padding: '8px 16px',
                backgroundColor: colors.primary,
                color: 'white',
                borderRadius: '20px',
                fontSize: '14px',
                fontWeight: '600',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
              }}
            >
              {type}
            </div>
          )}
        </div>

        {/* Main content */}
        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
          }}
        >
          <h1
            style={{
              fontSize: title.length > 50 ? '48px' : '64px',
              fontWeight: '700',
              color: colors.foreground,
              lineHeight: 1.1,
              marginBottom: '24px',
              maxWidth: '900px',
            }}
          >
            {title}
          </h1>
          
          <p
            style={{
              fontSize: '28px',
              color: colors.muted,
              maxWidth: '800px',
              lineHeight: 1.4,
            }}
          >
            {subtitle}
          </p>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: `2px solid ${colors.primary}20`,
            paddingTop: '24px',
          }}
        >
          <span
            style={{
              fontSize: '20px',
              color: colors.muted,
            }}
          >
            orange-street.com
          </span>
          
          <div
            style={{
              display: 'flex',
              gap: '8px',
            }}
          >
            {['AI', 'Projects', 'Tutorials'].map((tag) => (
              <span
                key={tag}
                style={{
                  padding: '6px 12px',
                  backgroundColor: `${colors.primary}15`,
                  color: colors.primary,
                  borderRadius: '6px',
                  fontSize: '14px',
                  fontWeight: '500',
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
