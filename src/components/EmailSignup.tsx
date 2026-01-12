'use client';

import { useState } from 'react';
import { Mail, Loader2, Check } from 'lucide-react';
import { subscribeEmail } from '@/lib/email';

interface EmailSignupProps {
  headline?: string;
  description?: string;
  variant?: 'default' | 'inline' | 'hero';
}

export function EmailSignup({ 
  headline = "Get notified when we publish new projects",
  description = "No spam. Unsubscribe anytime.",
  variant = 'default'
}: EmailSignupProps) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !email.includes('@')) {
      setStatus('error');
      setErrorMessage('Please enter a valid email');
      return;
    }

    setStatus('loading');
    
    try {
      const success = await subscribeEmail(email);
      if (success) {
        setStatus('success');
        setEmail('');
      } else {
        throw new Error('Subscription failed');
      }
    } catch {
      setStatus('error');
      setErrorMessage('Something went wrong. Please try again.');
    }
  };

  const isHero = variant === 'hero';
  const isInline = variant === 'inline';

  return (
    <div className={`
      ${isHero ? 'text-center' : ''}
      ${isInline ? 'flex flex-col sm:flex-row items-center gap-4' : ''}
    `}>
      <div className={isInline ? 'flex-1' : ''}>
        <div className={`flex items-center gap-2 ${isHero || isInline ? 'justify-center sm:justify-start' : ''} mb-2`}>
          <Mail className="w-5 h-5 text-primary" />
          <h3 className="font-semibold">
            {headline}
          </h3>
        </div>
        {!isInline && (
          <p className="text-sm text-foreground-muted mb-4">
            {description}
          </p>
        )}
      </div>

      <form 
        onSubmit={handleSubmit} 
        className={`
          flex gap-2
          ${isHero ? 'max-w-md mx-auto' : ''}
          ${isInline ? 'flex-1 max-w-sm' : ''}
        `}
      >
        <input
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status === 'error') setStatus('idle');
          }}
          placeholder="your@email.com"
          disabled={status === 'loading' || status === 'success'}
          className="flex-1 px-[var(--input-padding-x)] py-[var(--input-padding-y)] 
                     rounded-md border border-[var(--color-border)]
                     bg-[var(--input-background)] text-foreground
                     placeholder:text-foreground-subtle
                     focus:outline-none focus:ring-2 focus:ring-[var(--color-focus-ring)]
                     disabled:opacity-50 disabled:cursor-not-allowed
                     text-sm"
        />
        <button
          type="submit"
          disabled={status === 'loading' || status === 'success'}
          className="px-[var(--button-padding-x)] py-[var(--button-padding-y)]
                     rounded-md bg-primary text-primary-foreground
                     font-[var(--button-font-weight)] text-sm
                     hover:bg-[var(--color-primary-hover)]
                     active:bg-[var(--color-primary-active)]
                     focus:outline-none focus:ring-2 focus:ring-[var(--color-focus-ring)] focus:ring-offset-2
                     disabled:opacity-50 disabled:cursor-not-allowed
                     transition-colors"
        >
          {status === 'loading' ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : status === 'success' ? (
            <Check className="w-4 h-4" />
          ) : (
            'Subscribe'
          )}
        </button>
      </form>

      {status === 'error' && (
        <p className="text-sm text-[var(--color-error)] mt-2">
          {errorMessage}
        </p>
      )}
      
      {status === 'success' && (
        <p className="text-sm text-[var(--color-success)] mt-2">
          You're subscribed! Check your email to confirm.
        </p>
      )}

      {!isInline && (
        <p className="text-xs text-foreground-subtle mt-2">
          {description}
        </p>
      )}
    </div>
  );
}
