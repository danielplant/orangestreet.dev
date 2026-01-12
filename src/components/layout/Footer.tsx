import Link from 'next/link';
import { Twitter, Github } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--color-border)] mt-16">
      <div className="max-w-[var(--width-container)] mx-auto px-6 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-col sm:flex-row items-center gap-3 text-sm text-foreground-muted">
            <Link
              href="/"
              className="flex items-center"
              aria-label="Orange Street"
            >
              <img
                src="/logo-wordmark.svg"
                alt="Orange Street"
                className="h-6 w-auto dark:hidden"
              />
              <img
                src="/logo-wordmark-dark.svg"
                alt="Orange Street"
                className="hidden h-6 w-auto dark:block"
              />
            </Link>
            <div className="flex items-center gap-2">
              <span>© {currentYear}</span>
              <span>Orange Street</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="https://twitter.com/orangestreetdev"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground-subtle hover:text-foreground transition-colors"
              aria-label="Twitter"
            >
              <Twitter className="w-5 h-5" />
            </a>
            <a
              href="https://github.com/orangestreet"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground-subtle hover:text-foreground transition-colors"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-[var(--color-border-muted)] text-center">
          <p className="text-xs text-foreground-subtle">
            Weekly AI projects you can build yourself. Step-by-step tutorials from idea to working code.
          </p>
        </div>
      </div>
    </footer>
  );
}
