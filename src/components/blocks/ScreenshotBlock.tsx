import Image from 'next/image';
import { ScreenshotBlock as ScreenshotBlockType } from '@/lib/types/blocks';

interface ScreenshotBlockProps {
  block: ScreenshotBlockType;
  postSlug: string;
}

export function ScreenshotBlock({ block, postSlug }: ScreenshotBlockProps) {
  const imagePath = `/content/posts/${postSlug}/assets/${block.assetId}`;
  
  return (
    <figure className="my-8">
      <div 
        className="rounded-[var(--image-border-radius)] overflow-hidden border-[var(--image-border)]"
      >
        <Image
          src={imagePath}
          alt={block.alt}
          width={block.width || 1200}
          height={block.height || 675}
          className="w-full h-auto"
        />
      </div>
      {block.caption && (
        <figcaption 
          className="mt-[var(--caption-margin-top)] text-[var(--text-caption)] text-[var(--caption-color)] text-center"
        >
          {block.caption}
        </figcaption>
      )}
    </figure>
  );
}
