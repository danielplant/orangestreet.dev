'use client';

import { useEffect, useState } from 'react';

interface PostProgressProps {
  totalSteps?: number;
  estimatedMinutes?: number;
}

export function PostProgress({ totalSteps, estimatedMinutes }: PostProgressProps) {
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const article = document.querySelector('article');
      if (!article) return;

      const rect = article.getBoundingClientRect();
      const articleHeight = article.offsetHeight;
      const viewportHeight = window.innerHeight;
      
      // Calculate how much of the article has been scrolled through
      const scrolled = Math.max(0, -rect.top);
      const totalScrollable = articleHeight - viewportHeight;
      const percentage = Math.min(100, Math.max(0, (scrolled / totalScrollable) * 100));
      
      setProgress(percentage);

      // Calculate current step based on position
      if (totalSteps) {
        const stepElements = article.querySelectorAll('[data-step]');
        let lastVisibleStep = 0;
        
        stepElements.forEach((el, index) => {
          const stepRect = el.getBoundingClientRect();
          if (stepRect.top < viewportHeight / 2) {
            lastVisibleStep = index + 1;
          }
        });
        
        setCurrentStep(lastVisibleStep);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial call

    return () => window.removeEventListener('scroll', handleScroll);
  }, [totalSteps]);

  return (
    <div className="fixed top-0 left-0 right-0 z-50 pointer-events-none">
      {/* Progress bar */}
      <div className="h-1 bg-[var(--color-border)]">
        <div
          className="h-full bg-[var(--color-primary)] transition-all duration-150 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Progress info pill */}
      <div className="absolute top-3 right-4 pointer-events-auto">
        <div className="flex items-center gap-2 px-3 py-1.5 bg-[var(--color-surface)]/95 backdrop-blur-sm rounded-full border border-[var(--color-border)] shadow-sm text-xs">
          <span className="font-medium">{Math.round(progress)}%</span>
          {totalSteps && currentStep > 0 && (
            <>
              <span className="text-[var(--color-muted)]">·</span>
              <span className="text-[var(--color-muted)]">
                Step {currentStep}/{totalSteps}
              </span>
            </>
          )}
          {estimatedMinutes && (
            <>
              <span className="text-[var(--color-muted)]">·</span>
              <span className="text-[var(--color-muted)]">
                ~{Math.max(1, Math.round(estimatedMinutes * (1 - progress / 100)))} min left
              </span>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
