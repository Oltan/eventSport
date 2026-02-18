'use client';

import { useState, useEffect, useCallback } from 'react';
import { useTranslations } from 'next-intl';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';

const testimonials = ['testimonial1', 'testimonial2', 'testimonial3'];

export default function TestimonialsSection() {
  const t = useTranslations('testimonials');
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  const next = useCallback(() => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % testimonials.length);
  }, []);

  const prev = useCallback(() => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next]);

  const variants = {
    enter: (d: number) => ({ x: d > 0 ? 300 : -300, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (d: number) => ({ x: d > 0 ? -300 : 300, opacity: 0 }),
  };

  return (
    <section className="py-20 md:py-28">
      <Container>
        <SectionHeading
          badge={t('badge')}
          title={t('title')}
          titleAccent={t('titleAccent')}
        />

        <div className="relative mx-auto max-w-3xl">
          {/* Quote Icon */}
          <Quote className="mx-auto mb-6 h-12 w-12 text-accent/20" />

          {/* Carousel */}
          <div className="relative min-h-[200px] overflow-hidden">
            <AnimatePresence custom={direction} mode="wait">
              <motion.div
                key={current}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.5, ease: 'easeInOut' }}
                className="text-center"
              >
                {/* Stars */}
                <div className="mb-4 flex justify-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-accent-crossfit text-accent-crossfit" />
                  ))}
                </div>

                {/* Content */}
                <p className="text-lg leading-relaxed text-text-secondary md:text-xl">
                  &ldquo;{t(`${testimonials[current]}.content`)}&rdquo;
                </p>

                {/* Author */}
                <div className="mt-6">
                  <div className="mx-auto mb-3 h-14 w-14 overflow-hidden rounded-full bg-surface">
                    <img
                      src={`/images/testimonials/${testimonials[current]}.svg`}
                      alt={t(`${testimonials[current]}.name`)}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <h4 className="font-subheading font-bold text-text-primary">
                    {t(`${testimonials[current]}.name`)}
                  </h4>
                  <p className="text-sm text-text-secondary">
                    {t(`${testimonials[current]}.role`)}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              onClick={prev}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-surface text-text-secondary transition-all hover:bg-accent hover:text-white cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setDirection(i > current ? 1 : -1);
                    setCurrent(i);
                  }}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    i === current ? 'w-8 bg-accent' : 'w-2 bg-gray-300 hover:bg-gray-400'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-surface text-text-secondary transition-all hover:bg-accent hover:text-white cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
