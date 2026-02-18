'use client';

import { cn } from '@/lib/utils';

interface GradientTextProps {
  children: React.ReactNode;
  className?: string;
}

export default function GradientText({ children, className }: GradientTextProps) {
  return (
    <span
      className={cn(
        'bg-gradient-to-r from-accent via-accent-crossfit to-accent-yoga bg-clip-text text-transparent',
        className
      )}
    >
      {children}
    </span>
  );
}
