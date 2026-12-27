'use client';

import { useEffect } from 'react';
import { AtelierButton } from '@/components/ui/InteractivePrimitives';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center px-5 bg-background">
      <div className="text-center space-y-5 max-w-md atelier-card rounded-[24px] p-10">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
          Unexpected Error
        </p>
        <h1 className="font-jakarta font-semibold text-2xl tracking-[-0.02em] text-primary">
          Something went <span className="font-serif italic font-normal">wrong.</span>
        </h1>
        <p className="text-sm text-secondary">
          Please try again or return to the homepage.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <AtelierButton onClick={reset} variant="ink" size="md">
            Try Again
          </AtelierButton>
          <AtelierButton href="/" variant="outline" size="md">
            Back Home
          </AtelierButton>
        </div>
      </div>
    </div>
  );
}
