'use client';

import { cn } from '@/lib/utils';
import { motion } from 'motion/react';
import Badge from './Badge';

interface SectionHeadingProps {
  badge?: string;
  title: string;
  titleAccent?: string;
  description?: string;
  centered?: boolean;
  light?: boolean;
  className?: string;
}

export default function SectionHeading({
  badge,
  title,
  titleAccent,
  description,
  centered = true,
  light = false,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn('mb-12 md:mb-16', centered && 'text-center', className)}>
      {badge && <Badge className={light ? 'bg-white/10 text-white' : ''}>{badge}</Badge>}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className={cn(
          'mt-4 font-heading text-4xl font-bold uppercase tracking-tight md:text-5xl lg:text-6xl',
          light ? 'text-white' : 'text-text-primary'
        )}
      >
        {title}{' '}
        {titleAccent && <span className="text-accent">{titleAccent}</span>}
      </motion.h2>
      {description && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className={cn(
            'mx-auto mt-4 max-w-2xl text-lg',
            light ? 'text-gray-300' : 'text-text-secondary'
          )}
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}
