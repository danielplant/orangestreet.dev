import { getAllPostSummaries } from '@/lib/posts';
import { PostCard } from '@/components/PostCard';
import { EmailSignup } from '@/components/EmailSignup';
import { Sparkles } from 'lucide-react';

export default function HomePage() {
  const posts = getAllPostSummaries();

  return (
    <div>
      {/* Hero Section */}
      <section className="py-16 sm:py-24 border-b border-[var(--color-border)]">
        <div className="max-w-[var(--width-container)] mx-auto px-6">
          <div className="max-w-2xl mx-auto text-center">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Sparkles className="w-5 h-5 text-primary" />
              <span className="text-sm font-medium text-primary">
                New projects weekly
              </span>
            </div>
            
            <h1 className="font-heading text-4xl sm:text-5xl font-bold tracking-tight">
              Build with AI.
              <br />
              <span className="text-foreground-muted">Learn by doing.</span>
            </h1>
            
            <p className="mt-6 text-lg text-foreground-muted leading-relaxed">
              Weekly projects you can build yourself. Step-by-step tutorials from 
              idea to working code. No fluff—just practical AI-powered building.
            </p>

            <div id="subscribe" className="mt-8 max-w-md mx-auto">
              <EmailSignup variant="hero" />
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-16">
        <div className="max-w-[var(--width-container)] mx-auto px-6">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-heading text-2xl font-semibold">
              Latest Projects
            </h2>
            {posts.length > 6 && (
              <a 
                href="/posts" 
                className="text-sm text-primary hover:underline"
              >
                View all →
              </a>
            )}
          </div>

          {posts.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2">
              {posts.slice(0, 6).map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 rounded-lg border border-dashed border-[var(--color-border)]">
              <p className="text-foreground-muted">
                First project coming soon...
              </p>
              <p className="text-sm text-foreground-subtle mt-2">
                Subscribe above to get notified when we launch!
              </p>
            </div>
          )}
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 bg-[var(--color-background-subtle)]">
        <div className="max-w-[var(--width-content)] mx-auto px-6">
          <h2 className="font-heading text-2xl font-semibold mb-6 text-center">
            What is this?
          </h2>
          <div className="prose prose-lg text-foreground-muted">
            <p className="text-center">
              Every week, a new project. Every project, a complete 
              walkthrough from start to finish. Real code, real results, 
              built with AI.
            </p>
            <p className="text-center mt-4">
              Think of it like Art Attack for the AI era. Follow along, build 
              something cool, and learn by doing.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16">
        <div className="max-w-[var(--width-content)] mx-auto px-6">
          <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-background-muted)] p-8">
            <EmailSignup 
              headline="Don't miss the next project"
              description="Get notified when we publish. No spam, ever."
            />
          </div>
        </div>
      </section>
    </div>
  );
}
