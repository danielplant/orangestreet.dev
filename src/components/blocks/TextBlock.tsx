import { TextBlock as TextBlockType } from '@/lib/types/blocks';

interface TextBlockProps {
  block: TextBlockType;
}

export function TextBlock({ block }: TextBlockProps) {
  const isLead = block.format === 'lead';
  
  return (
    <p 
      className={`
        ${isLead 
          ? 'text-lg leading-relaxed text-foreground-muted' 
          : 'text-base leading-normal'
        }
      `}
    >
      {block.content}
    </p>
  );
}
