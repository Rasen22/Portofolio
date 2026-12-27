'use client';

import { AtelierButton } from '@/components/ui/InteractivePrimitives';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-5 bg-background">
      <div className="text-center space-y-5 max-w-md atelier-card rounded-[24px] p-10">
        <span className="font-serif italic text-7xl leading-none block text-accent">
          404
        </span>
        <h1 className="font-jakarta font-semibold text-2xl tracking-[-0.02em] text-primary">
          Page not found.
        </h1>
        <p className="text-sm text-secondary">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="pt-2">
          <AtelierButton href="/" variant="ink" size="md">
            Back to Home
          </AtelierButton>
        </div>
      </div>
    </div>
  );
}
