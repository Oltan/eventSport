'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'motion/react';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import { staggerContainer, fadeInUp } from '@/lib/animations';

const scheduleData = [
  { day: 'monday', classes: [
    { time: '07:00', program: 'yoga', trainer: 'Zeynep K.' },
    { time: '09:00', program: 'fitness', trainer: 'Ahmet Y.' },
    { time: '18:00', program: 'crossfit', trainer: 'Elif D.' },
  ]},
  { day: 'tuesday', classes: [
    { time: '08:00', program: 'fitness', trainer: 'Burak Ç.' },
    { time: '10:00', program: 'yoga', trainer: 'Zeynep K.' },
    { time: '19:00', program: 'crossfit', trainer: 'Elif D.' },
  ]},
  { day: 'wednesday', classes: [
    { time: '07:00', program: 'yoga', trainer: 'Zeynep K.' },
    { time: '09:00', program: 'crossfit', trainer: 'Elif D.' },
    { time: '18:00', program: 'fitness', trainer: 'Ahmet Y.' },
  ]},
  { day: 'thursday', classes: [
    { time: '08:00', program: 'fitness', trainer: 'Burak Ç.' },
    { time: '10:00', program: 'yoga', trainer: 'Zeynep K.' },
    { time: '19:00', program: 'crossfit', trainer: 'Elif D.' },
  ]},
  { day: 'friday', classes: [
    { time: '07:00', program: 'fitness', trainer: 'Ahmet Y.' },
    { time: '09:00', program: 'yoga', trainer: 'Zeynep K.' },
    { time: '17:00', program: 'crossfit', trainer: 'Elif D.' },
  ]},
  { day: 'saturday', classes: [
    { time: '09:00', program: 'yoga', trainer: 'Zeynep K.' },
    { time: '11:00', program: 'crossfit', trainer: 'Elif D.' },
    { time: '14:00', program: 'fitness', trainer: 'Ahmet Y.' },
  ]},
  { day: 'sunday', classes: [
    { time: '10:00', program: 'yoga', trainer: 'Zeynep K.' },
  ]},
];

const programColors: Record<string, string> = {
  fitness: 'bg-accent-fitness',
  crossfit: 'bg-accent-crossfit',
  yoga: 'bg-accent-yoga',
};

const programTextColors: Record<string, string> = {
  fitness: 'text-accent-fitness',
  crossfit: 'text-accent-crossfit',
  yoga: 'text-accent-yoga',
};

export default function ScheduleSection() {
  const t = useTranslations('schedule');

  return (
    <section id="schedule" className="bg-surface py-20 md:py-28">
      <Container>
        <SectionHeading
          badge={t('badge')}
          title={t('title')}
          titleAccent={t('titleAccent')}
        />

        {/* Desktop Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="hidden overflow-hidden rounded-2xl bg-white shadow-lg md:block"
        >
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100 bg-dark text-white">
                <th className="px-6 py-4 text-left font-subheading text-sm font-semibold uppercase tracking-wider">
                  {t('time')}
                </th>
                {scheduleData.map((day) => (
                  <th
                    key={day.day}
                    className="px-4 py-4 text-center font-subheading text-sm font-semibold uppercase tracking-wider"
                  >
                    {t(day.day)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {['07:00', '08:00', '09:00', '10:00', '11:00', '14:00', '17:00', '18:00', '19:00'].map((time) => (
                <tr key={time} className="border-b border-gray-50 transition-colors hover:bg-surface">
                  <td className="px-6 py-3 text-sm font-semibold text-text-primary">{time}</td>
                  {scheduleData.map((day) => {
                    const cls = day.classes.find((c) => c.time === time);
                    return (
                      <td key={`${day.day}-${time}`} className="px-4 py-3 text-center">
                        {cls ? (
                          <div className="inline-flex flex-col items-center">
                            <span
                              className={`inline-block rounded-full px-3 py-1 text-xs font-semibold text-white ${programColors[cls.program]}`}
                            >
                              {cls.program.charAt(0).toUpperCase() + cls.program.slice(1)}
                            </span>
                            <span className="mt-1 text-xs text-text-secondary">{cls.trainer}</span>
                          </div>
                        ) : (
                          <span className="text-xs text-gray-300">—</span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>

        {/* Mobile Cards */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="space-y-4 md:hidden"
        >
          {scheduleData.map((day) => (
            <motion.div
              key={day.day}
              variants={fadeInUp}
              className="overflow-hidden rounded-xl bg-white shadow-md"
            >
              <div className="bg-dark px-4 py-3">
                <h3 className="font-subheading text-sm font-bold uppercase tracking-wider text-white">
                  {t(day.day)}
                </h3>
              </div>
              <div className="divide-y divide-gray-50 p-4">
                {day.classes.map((cls, i) => (
                  <div key={i} className="flex items-center gap-4 py-2">
                    <span className="text-sm font-semibold text-text-primary">{cls.time}</span>
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold text-white ${programColors[cls.program]}`}
                    >
                      {cls.program.charAt(0).toUpperCase() + cls.program.slice(1)}
                    </span>
                    <span className="text-xs text-text-secondary">{cls.trainer}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
