import Link from 'next/link';
import { Mail } from 'lucide-react';

export function Header() {
  return (
    <header 
      className="sticky top-0 z-[var(--z-sticky)] 
                 h-[var(--nav-height)] 
                 bg-[var(--nav-background)] 
                 border-b border-[var(--nav-border)]
                 backdrop-blur-sm"
    >
      <div className="max-w-[var(--width-container)] mx-auto px-6 h-full flex items-center justify-between">
        <Link 
          href="/" 
          className="flex items-center no-underline"
          aria-label="Orange Street"
        >
          <img
            src="/logo-wordmark.svg"
            alt="Orange Street"
            className="h-7 w-auto dark:hidden"
          />
          <img
            src="/logo-wordmark-dark.svg"
            alt="Orange Street"
            className="hidden h-7 w-auto dark:block"
          />
        </Link>

        <nav className="flex items-center gap-[var(--nav-item-spacing)]">
          <Link 
            href="/posts"
            className="text-sm text-foreground-muted hover:text-foreground transition-colors no-underline"
          >
            Projects
          </Link>
          
          <Link
            href="/#subscribe"
            className="flex items-center gap-2 px-4 py-2 
                      rounded-md bg-primary text-primary-foreground
                      text-sm font-medium
                      hover:bg-[var(--color-primary-hover)]
                      transition-colors no-underline"
          >
            <Mail className="w-4 h-4" />
            <span className="hidden sm:inline">Subscribe</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
