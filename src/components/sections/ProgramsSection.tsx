'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'motion/react';
import { Clock, BarChart3, ArrowRight, Dumbbell, Sparkles } from 'lucide-react';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import { staggerContainer, fadeInUp } from '@/lib/animations';

export default function ProgramsSection() {
  const t = useTranslations('programs');

  return (
    <section id="programs" className="bg-dark py-20 md:py-28">
      <Container>
        <SectionHeading
          badge={t('badge')}
          title={t('title')}
          titleAccent={t('titleAccent')}
          light
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid gap-8 md:grid-cols-2"
        >
          {/* FITNESS CARD - Dark, powerful */}
          <motion.div
            variants={fadeInUp}
            whileHover={{ y: -8 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="group relative cursor-pointer overflow-hidden rounded-3xl border border-white/5 bg-dark-surface"
          >
            {/* Image */}
            <div className="relative h-64 overflow-hidden">
              <img
                src="/images/programs/fitness.svg"
                alt={t('fitness.title')}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-surface via-dark-surface/50 to-transparent" />
              <div className="absolute left-6 top-6 flex items-center gap-2 rounded-full bg-accent/20 px-3 py-1.5 backdrop-blur-sm">
                <Dumbbell className="h-4 w-4 text-accent" />
                <span className="text-xs font-bold uppercase tracking-wider text-accent">
                  {t('fitness.tagline')}
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="p-8">
              <h3 className="font-heading text-4xl font-bold uppercase text-white">
                {t('fitness.title')}
              </h3>
              <p className="mt-3 leading-relaxed text-gray-400">
                {t('fitness.description')}
              </p>

              <p className="mt-4 text-sm font-medium tracking-wider text-accent/80">
                {t('fitness.features')}
              </p>

              <div className="mt-6 flex items-center gap-6 text-sm text-gray-500">
                <span className="flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-accent" />
                  {t('fitness.duration')}
                </span>
                <span className="flex items-center gap-1.5">
                  <BarChart3 className="h-4 w-4 text-accent" />
                  {t('fitness.level')}
                </span>
              </div>

              <button className="mt-8 flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-subheading text-sm font-semibold uppercase tracking-wider text-white transition-all hover:bg-accent/90 hover:gap-3">
                {t('bookNow')}
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            {/* Accent glow */}
            <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-accent/5 blur-3xl transition-all group-hover:bg-accent/10" />
          </motion.div>

          {/* PILATES CARD - Light, serene */}
          <motion.div
            variants={fadeInUp}
            whileHover={{ y: -8 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="group relative cursor-pointer overflow-hidden rounded-3xl border border-accent-pilates/10 bg-surface-warm"
          >
            {/* Image */}
            <div className="relative h-64 overflow-hidden">
              <img
                src="/images/programs/pilates.svg"
                alt={t('pilates.title')}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface-warm via-surface-warm/50 to-transparent" />
              <div className="absolute left-6 top-6 flex items-center gap-2 rounded-full bg-accent-pilates/10 px-3 py-1.5 backdrop-blur-sm">
                <Sparkles className="h-4 w-4 text-accent-pilates" />
                <span className="text-xs font-bold uppercase tracking-wider text-accent-pilates">
                  {t('pilates.tagline')}
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="p-8">
              <h3 className="font-heading text-4xl font-bold uppercase text-text-primary">
                {t('pilates.title')}
              </h3>
              <p className="mt-3 leading-relaxed text-text-secondary">
                {t('pilates.description')}
              </p>

              <p className="mt-4 text-sm font-medium tracking-wider text-accent-pilates/80">
                {t('pilates.features')}
              </p>

              <div className="mt-6 flex items-center gap-6 text-sm text-text-secondary">
                <span className="flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-accent-pilates" />
                  {t('pilates.duration')}
                </span>
                <span className="flex items-center gap-1.5">
                  <BarChart3 className="h-4 w-4 text-accent-pilates" />
                  {t('pilates.level')}
                </span>
              </div>

              <button className="mt-8 flex items-center gap-2 rounded-full bg-accent-pilates px-6 py-3 font-subheading text-sm font-semibold uppercase tracking-wider text-white transition-all hover:bg-accent-pilates/90 hover:gap-3">
                {t('bookNow')}
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            {/* Accent glow */}
            <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-accent-pilates/5 blur-3xl transition-all group-hover:bg-accent-pilates/10" />
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
