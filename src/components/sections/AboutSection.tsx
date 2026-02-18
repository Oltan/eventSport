'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'motion/react';
import { User, Award, CalendarClock } from 'lucide-react';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import ScrollReveal from '@/components/ui/ScrollReveal';
import { staggerContainer, fadeInUp } from '@/lib/animations';

const features = [
  { icon: User, titleKey: 'feature1Title', descKey: 'feature1Desc', color: 'text-accent' },
  { icon: Award, titleKey: 'feature2Title', descKey: 'feature2Desc', color: 'text-accent-pilates' },
  { icon: CalendarClock, titleKey: 'feature3Title', descKey: 'feature3Desc', color: 'text-accent' },
];

export default function AboutSection() {
  const t = useTranslations('about');

  return (
    <section id="about" className="bg-dark py-20 md:py-28">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Text */}
          <div>
            <SectionHeading
              badge={t('badge')}
              title={t('title')}
              titleAccent={t('titleAccent')}
              centered={false}
              light
            />
            <ScrollReveal>
              <p className="text-lg leading-relaxed text-gray-400">
                {t('description')}
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <p className="mt-4 text-gray-500">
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
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-white/5 sm:mx-0">
                    <feature.icon className={`h-6 w-6 ${feature.color}`} />
                  </div>
                  <h3 className="mt-3 font-subheading text-sm font-bold uppercase tracking-wider text-white">
                    {t(feature.titleKey)}
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">{t(feature.descKey)}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Image */}
          <ScrollReveal>
            <div className="relative">
              <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-dark-surface">
                <img
                  src="/images/venue/studio.svg"
                  alt="PowGym Studio"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 -z-10 h-full w-full rounded-2xl bg-accent/10" />
            </div>
          </ScrollReveal>
        </div>
      </Container>
    </section>
  );
}
