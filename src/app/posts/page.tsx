import { getAllPostSummaries } from '@/lib/posts';
import { PostCard } from '@/components/PostCard';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'All Projects',
  description: 'Browse all projects from Orange Street. Step-by-step AI tutorials.',
};

export default function PostsPage() {
  const posts = getAllPostSummaries();

  return (
    <div className="py-12">
      <div className="max-w-[var(--width-container)] mx-auto px-6">
        <header className="mb-12">
          <h1 className="font-heading text-4xl font-bold">
            All Projects
          </h1>
          <p className="mt-4 text-lg text-foreground-muted">
            Every project we've built, from newest to oldest.
          </p>
        </header>

        {posts.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2">
            {posts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 rounded-lg border border-dashed border-[var(--color-border)]">
            <p className="text-foreground-muted text-lg">
              No projects yet
            </p>
            <p className="text-foreground-subtle mt-2">
              Check back soon—first project launching shortly!
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
