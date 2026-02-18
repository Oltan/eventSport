'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'motion/react';
import { Clock, BarChart3, ArrowRight } from 'lucide-react';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import { staggerContainer, fadeInUp } from '@/lib/animations';

const programs = [
  {
    id: 'fitness',
    color: 'accent-fitness',
    bgGradient: 'from-accent-fitness/20 to-accent-fitness/5',
    borderColor: 'border-accent-fitness/20',
    hoverBorder: 'hover:border-accent-fitness/50',
    image: '/images/programs/fitness.svg',
  },
  {
    id: 'crossfit',
    color: 'accent-crossfit',
    bgGradient: 'from-accent-crossfit/20 to-accent-crossfit/5',
    borderColor: 'border-accent-crossfit/20',
    hoverBorder: 'hover:border-accent-crossfit/50',
    image: '/images/programs/crossfit.svg',
  },
  {
    id: 'yoga',
    color: 'accent-yoga',
    bgGradient: 'from-accent-yoga/20 to-accent-yoga/5',
    borderColor: 'border-accent-yoga/20',
    hoverBorder: 'hover:border-accent-yoga/50',
    image: '/images/programs/yoga.svg',
  },
];

export default function ProgramsSection() {
  const t = useTranslations('programs');

  return (
    <section id="programs" className="py-20 md:py-28">
      <Container>
        <SectionHeading
          badge={t('badge')}
          title={t('title')}
          titleAccent={t('titleAccent')}
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid gap-8 md:grid-cols-3"
        >
          {programs.map((program) => (
            <motion.div
              key={program.id}
              variants={fadeInUp}
              whileHover={{ y: -8 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className={`group cursor-pointer overflow-hidden rounded-2xl border bg-white shadow-lg transition-shadow duration-300 hover:shadow-2xl ${program.borderColor} ${program.hoverBorder}`}
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <div className={`absolute inset-0 bg-gradient-to-b ${program.bgGradient}`} />
                <img
                  src={program.image}
                  alt={t(`${program.id}.title`)}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <h3 className="absolute bottom-4 left-6 font-heading text-3xl font-bold uppercase text-white">
                  {t(`${program.id}.title`)}
                </h3>
              </div>

              {/* Content */}
              <div className="p-6">
                <p className="text-text-secondary leading-relaxed">
                  {t(`${program.id}.description`)}
                </p>

                <div className="mt-4 flex items-center gap-4 text-sm text-text-secondary">
                  <span className="flex items-center gap-1.5">
                    <Clock className={`h-4 w-4 text-${program.color}`} />
                    {t(`${program.id}.duration`)}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <BarChart3 className={`h-4 w-4 text-${program.color}`} />
                    {t(`${program.id}.level`)}
                  </span>
                </div>

                <button className={`mt-6 flex items-center gap-2 font-subheading text-sm font-semibold uppercase tracking-wider text-${program.color} transition-all group-hover:gap-3`}>
                  {t('learnMore')}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
