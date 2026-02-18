'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'motion/react';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import ScrollReveal from '@/components/ui/ScrollReveal';
import { staggerContainer, fadeInUp } from '@/lib/animations';

const scheduleData = [
  { day: 'monday', slots: [
    { time: '07:00 - 08:00', program: 'fitness' },
    { time: '08:00 - 09:00', program: 'fitness' },
    { time: '09:00 - 10:00', program: 'pilates' },
    { time: '10:00 - 11:00', program: 'pilates' },
    { time: '17:00 - 18:00', program: 'fitness' },
    { time: '18:00 - 19:00', program: 'fitness' },
    { time: '19:00 - 20:00', program: 'pilates' },
    { time: '20:00 - 21:00', program: 'fitness' },
  ]},
  { day: 'tuesday', slots: [
    { time: '07:00 - 08:00', program: 'pilates' },
    { time: '08:00 - 09:00', program: 'fitness' },
    { time: '09:00 - 10:00', program: 'pilates' },
    { time: '10:00 - 11:00', program: 'fitness' },
    { time: '17:00 - 18:00', program: 'pilates' },
    { time: '18:00 - 19:00', program: 'fitness' },
    { time: '19:00 - 20:00', program: 'fitness' },
    { time: '20:00 - 21:00', program: 'pilates' },
  ]},
  { day: 'wednesday', slots: [
    { time: '07:00 - 08:00', program: 'fitness' },
    { time: '08:00 - 09:00', program: 'pilates' },
    { time: '09:00 - 10:00', program: 'pilates' },
    { time: '10:00 - 11:00', program: 'fitness' },
    { time: '17:00 - 18:00', program: 'fitness' },
    { time: '18:00 - 19:00', program: 'pilates' },
    { time: '19:00 - 20:00', program: 'fitness' },
    { time: '20:00 - 21:00', program: 'fitness' },
  ]},
  { day: 'thursday', slots: [
    { time: '07:00 - 08:00', program: 'pilates' },
    { time: '08:00 - 09:00', program: 'fitness' },
    { time: '09:00 - 10:00', program: 'fitness' },
    { time: '10:00 - 11:00', program: 'pilates' },
    { time: '17:00 - 18:00', program: 'pilates' },
    { time: '18:00 - 19:00', program: 'fitness' },
    { time: '19:00 - 20:00', program: 'pilates' },
    { time: '20:00 - 21:00', program: 'fitness' },
  ]},
  { day: 'friday', slots: [
    { time: '07:00 - 08:00', program: 'fitness' },
    { time: '08:00 - 09:00', program: 'fitness' },
    { time: '09:00 - 10:00', program: 'pilates' },
    { time: '10:00 - 11:00', program: 'pilates' },
    { time: '17:00 - 18:00', program: 'fitness' },
    { time: '18:00 - 19:00', program: 'pilates' },
    { time: '19:00 - 20:00', program: 'fitness' },
  ]},
  { day: 'saturday', slots: [
    { time: '09:00 - 10:00', program: 'pilates' },
    { time: '10:00 - 11:00', program: 'fitness' },
    { time: '11:00 - 12:00', program: 'pilates' },
    { time: '14:00 - 15:00', program: 'fitness' },
    { time: '15:00 - 16:00', program: 'pilates' },
  ]},
];

export default function ScheduleSection() {
  const t = useTranslations('schedule');

  return (
    <section id="schedule" className="bg-dark-light py-20 md:py-28">
      <Container>
        <SectionHeading
          badge={t('badge')}
          title={t('title')}
          titleAccent={t('titleAccent')}
          description={t('description')}
          light
        />

        {/* Desktop Grid */}
        <ScrollReveal>
          <div className="hidden overflow-hidden rounded-2xl border border-white/5 bg-dark-surface md:block">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/5">
                  <th className="px-6 py-4 text-left font-subheading text-xs font-semibold uppercase tracking-wider text-gray-500">
                    {t('time')}
                  </th>
                  {scheduleData.map((day) => (
                    <th
                      key={day.day}
                      className="px-3 py-4 text-center font-subheading text-xs font-semibold uppercase tracking-wider text-gray-500"
                    >
                      {t(day.day)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {['07:00 - 08:00', '08:00 - 09:00', '09:00 - 10:00', '10:00 - 11:00', '11:00 - 12:00', '14:00 - 15:00', '15:00 - 16:00', '17:00 - 18:00', '18:00 - 19:00', '19:00 - 20:00', '20:00 - 21:00'].map((time) => (
                  <tr key={time} className="border-b border-white/5 transition-colors hover:bg-white/[0.02]">
                    <td className="px-6 py-2.5 text-xs font-medium text-gray-400">{time}</td>
                    {scheduleData.map((day) => {
                      const slot = day.slots.find((s) => s.time === time);
                      return (
                        <td key={`${day.day}-${time}`} className="px-3 py-2.5 text-center">
                          {slot ? (
                            <span
                              className={`inline-block rounded-lg px-3 py-1 text-xs font-semibold ${
                                slot.program === 'fitness'
                                  ? 'bg-accent/10 text-accent'
                                  : 'bg-accent-pilates/10 text-accent-pilates'
                              }`}
                            >
                              {slot.program === 'fitness' ? 'Fitness' : 'Pilates'}
                            </span>
                          ) : (
                            <span className="text-xs text-white/10">—</span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </ScrollReveal>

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
              className="overflow-hidden rounded-xl border border-white/5 bg-dark-surface"
            >
              <div className="border-b border-white/5 px-4 py-3">
                <h3 className="font-subheading text-sm font-bold uppercase tracking-wider text-white">
                  {t(day.day)}
                </h3>
              </div>
              <div className="divide-y divide-white/5 p-4">
                {day.slots.map((slot, i) => (
                  <div key={i} className="flex items-center justify-between py-2">
                    <span className="text-sm text-gray-400">{slot.time}</span>
                    <span
                      className={`rounded-lg px-3 py-1 text-xs font-semibold ${
                        slot.program === 'fitness'
                          ? 'bg-accent/10 text-accent'
                          : 'bg-accent-pilates/10 text-accent-pilates'
                      }`}
                    >
                      {slot.program === 'fitness' ? 'Fitness' : 'Pilates'}
                    </span>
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
