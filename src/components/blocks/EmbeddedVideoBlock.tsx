import { EmbeddedVideoBlock as EmbeddedVideoBlockType } from '@/lib/types/blocks';

interface EmbeddedVideoBlockProps {
  block: EmbeddedVideoBlockType;
}

function getEmbedUrl(block: EmbeddedVideoBlockType): string {
  const startParam = block.startTime ? `?start=${block.startTime}` : '';
  
  switch (block.platform) {
    case 'youtube':
      return `https://www.youtube.com/embed/${block.videoId}${startParam}`;
    case 'loom':
      return `https://www.loom.com/embed/${block.videoId}`;
    case 'vimeo':
      return `https://player.vimeo.com/video/${block.videoId}`;
    default:
      return '';
  }
}

export function EmbeddedVideoBlock({ block }: EmbeddedVideoBlockProps) {
  const embedUrl = getEmbedUrl(block);
  
  return (
    <figure className="my-8">
      <div className="relative aspect-video rounded-lg overflow-hidden border border-[var(--color-border)]">
        <iframe
          src={embedUrl}
          title={block.title || `${block.platform} video`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 w-full h-full"
        />
      </div>
      {block.title && (
        <figcaption className="mt-[var(--caption-margin-top)] text-[var(--text-caption)] text-[var(--caption-color)] text-center">
          {block.title}
        </figcaption>
      )}
    </figure>
  );
}
