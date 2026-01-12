import Image from 'next/image';
import { AuthorBioBlock as AuthorBioBlockType } from '@/lib/types/blocks';
import { Twitter, Github, Globe } from 'lucide-react';

interface AuthorBioBlockProps {
  block: AuthorBioBlockType;
}

export function AuthorBioBlock({ block }: AuthorBioBlockProps) {
  return (
    <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-background-subtle)] p-6 my-8">
      <div className="flex gap-4">
        {block.avatar && (
          <div className="shrink-0">
            <Image
              src={block.avatar}
              alt={block.name}
              width={64}
              height={64}
              className="rounded-full"
            />
          </div>
        )}
        <div className="flex-1">
          <h4 className="font-heading font-semibold text-lg">
            {block.name}
          </h4>
          <p className="text-sm text-foreground-muted mt-1 leading-relaxed">
            {block.bio}
          </p>
          
          {block.links && (
            <div className="flex items-center gap-3 mt-3">
              {block.links.twitter && (
                <a
                  href={`https://twitter.com/${block.links.twitter}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground-subtle hover:text-primary transition-colors"
                  aria-label="Twitter profile"
                >
                  <Twitter className="w-4 h-4" />
                </a>
              )}
              {block.links.github && (
                <a
                  href={`https://github.com/${block.links.github}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground-subtle hover:text-primary transition-colors"
                  aria-label="GitHub profile"
                >
                  <Github className="w-4 h-4" />
                </a>
              )}
              {block.links.website && (
                <a
                  href={block.links.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground-subtle hover:text-primary transition-colors"
                  aria-label="Personal website"
                >
                  <Globe className="w-4 h-4" />
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
