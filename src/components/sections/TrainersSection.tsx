'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'motion/react';
import { Instagram } from 'lucide-react';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import { staggerContainer, fadeInUp } from '@/lib/animations';

const trainers = [
  { id: 'trainer1', image: '/images/trainers/trainer1.svg', program: 'fitness' },
  { id: 'trainer2', image: '/images/trainers/trainer2.svg', program: 'pilates' },
  { id: 'trainer3', image: '/images/trainers/trainer3.svg', program: 'fitness' },
  { id: 'trainer4', image: '/images/trainers/trainer4.svg', program: 'pilates' },
];

export default function TrainersSection() {
  const t = useTranslations('trainers');

  return (
    <section id="trainers" className="bg-dark py-20 md:py-28">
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
          className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4"
        >
          {trainers.map((trainer) => (
            <motion.div
              key={trainer.id}
              variants={fadeInUp}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-2xl border border-white/5">
                <div className="aspect-[3/4] bg-dark-surface">
                  <img
                    src={trainer.image}
                    alt={t(`${trainer.id}.name`)}
                    className="h-full w-full object-cover grayscale transition-all duration-500 group-hover:grayscale-0 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-dark/90 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <div className="p-6">
                    <a
                      href="#"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm transition-all hover:bg-accent hover:scale-110"
                    >
                      <Instagram className="h-5 w-5" />
                    </a>
                  </div>
                </div>
              </div>
              <div className="mt-4 text-center">
                <h3 className="font-heading text-xl font-bold text-white">
                  {t(`${trainer.id}.name`)}
                </h3>
                <p className={`mt-1 text-sm font-medium ${
                  trainer.program === 'fitness' ? 'text-accent' : 'text-accent-pilates'
                }`}>
                  {t(`${trainer.id}.title`)}
                </p>
                <p className="mt-1 text-xs text-gray-500">
                  {t(`${trainer.id}.specialty`)}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
