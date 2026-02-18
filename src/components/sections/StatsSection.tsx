'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'motion/react';
import Container from '@/components/ui/Container';
import AnimatedCounter from '@/components/ui/AnimatedCounter';
import { staggerContainer, fadeInUp } from '@/lib/animations';

const stats = [
  { target: 3, suffix: '+', labelKey: 'programs' },
  { target: 10, suffix: '+', labelKey: 'trainers' },
  { target: 500, suffix: '+', labelKey: 'participants' },
  { target: 1, suffix: '', labelKey: 'venue' },
];

export default function StatsSection() {
  const t = useTranslations('stats');

  return (
    <section className="bg-dark py-16 md:py-20">
      <Container>
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 gap-8 md:grid-cols-4"
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.labelKey}
              variants={fadeInUp}
              className="text-center"
            >
              <div className="font-heading text-4xl font-bold text-accent md:text-5xl lg:text-6xl">
                <AnimatedCounter target={stat.target} suffix={stat.suffix} />
              </div>
              <p className="mt-2 font-subheading text-sm font-medium uppercase tracking-wider text-gray-400">
                {t(stat.labelKey)}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
