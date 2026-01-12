import { PostPreview } from '@/lib/types/post';
import { Eye, CheckCircle, ExternalLink } from 'lucide-react';

interface PreviewSectionProps {
  preview: PostPreview;
}

export function PreviewSection({ preview }: PreviewSectionProps) {
  return (
    <div className="my-8 p-6 bg-gradient-to-br from-[var(--color-primary)]/5 to-[var(--color-secondary)]/5 rounded-[var(--radius-lg)] border border-[var(--color-primary)]/20">
      <div className="flex items-center gap-2 text-sm font-semibold text-[var(--color-primary)] uppercase tracking-wider mb-4">
        <Eye className="w-4 h-4" />
        What You'll Build
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Image */}
        {preview.image && (
          <div className="order-2 md:order-1">
            <img
              src={preview.image}
              alt="Preview of the final result"
              className="w-full rounded-[var(--radius-md)] shadow-lg border border-[var(--color-border)]"
            />
          </div>
        )}

        {/* Description and features */}
        <div className={preview.image ? 'order-1 md:order-2' : 'col-span-2'}>
          <p className="text-lg font-medium mb-4">
            {preview.description}
          </p>

          {/* Features list */}
          {preview.features && preview.features.length > 0 && (
            <ul className="space-y-2">
              {preview.features.map((feature, index) => (
                <li key={index} className="flex items-start gap-2 text-sm">
                  <CheckCircle className="w-4 h-4 text-[var(--color-success)] mt-0.5 flex-shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          )}

          {/* Demo link */}
          {preview.demoUrl && (
            <a
              href={preview.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-4 px-4 py-2 bg-[var(--color-primary)] text-white rounded-[var(--radius-md)] text-sm font-medium hover:opacity-90 transition-opacity"
            >
              <ExternalLink className="w-4 h-4" />
              View Live Demo
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
