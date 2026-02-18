'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'motion/react';
import { Users, Dumbbell, Building2 } from 'lucide-react';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import ScrollReveal from '@/components/ui/ScrollReveal';
import { staggerContainer, fadeInUp } from '@/lib/animations';

const features = [
  { icon: Users, titleKey: 'feature1Title', descKey: 'feature1Desc', color: 'text-accent-fitness' },
  { icon: Dumbbell, titleKey: 'feature2Title', descKey: 'feature2Desc', color: 'text-accent-crossfit' },
  { icon: Building2, titleKey: 'feature3Title', descKey: 'feature3Desc', color: 'text-accent-yoga' },
];

export default function AboutSection() {
  const t = useTranslations('about');

  return (
    <section id="about" className="py-20 md:py-28">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Text */}
          <div>
            <SectionHeading
              badge={t('badge')}
              title={t('title')}
              titleAccent={t('titleAccent')}
              centered={false}
            />
            <ScrollReveal>
              <p className="text-lg leading-relaxed text-text-secondary">
                {t('description')}
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <p className="mt-4 text-text-secondary">
                {t('mission')}
              </p>
            </ScrollReveal>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="mt-8 grid gap-6 sm:grid-cols-3"
            >
              {features.map((feature) => (
                <motion.div key={feature.titleKey} variants={fadeInUp} className="text-center sm:text-left">
                  <feature.icon className={`mx-auto h-8 w-8 sm:mx-0 ${feature.color}`} />
                  <h3 className="mt-3 font-subheading text-sm font-bold uppercase tracking-wider text-text-primary">
                    {t(feature.titleKey)}
                  </h3>
                  <p className="mt-1 text-sm text-text-secondary">{t(feature.descKey)}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Image */}
          <ScrollReveal>
            <div className="relative">
              <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-surface">
                <img
                  src="/images/venue/atakule-venue.svg"
                  alt="Atakule EventHall"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
              {/* Decorative accent */}
              <div className="absolute -bottom-4 -right-4 -z-10 h-full w-full rounded-2xl bg-accent/10" />
            </div>
          </ScrollReveal>
        </div>
      </Container>
    </section>
  );
}
