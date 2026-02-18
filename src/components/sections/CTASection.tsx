'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { motion } from 'motion/react';
import { Send, Check } from 'lucide-react';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import { fadeInUp } from '@/lib/animations';

export default function CTASection() {
  const t = useTranslations('cta');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="relative overflow-hidden bg-dark py-20 md:py-28">
      {/* Gradient decoration */}
      <div className="absolute -left-40 top-0 h-80 w-80 rounded-full bg-accent/10 blur-3xl" />
      <div className="absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-accent-yoga/10 blur-3xl" />

      <Container className="relative z-10">
        <SectionHeading
          badge=""
          title={t('title')}
          titleAccent={t('titleAccent')}
          description={t('description')}
          light
        />

        <motion.form
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          onSubmit={handleSubmit}
          className="mx-auto max-w-xl"
        >
          <div className="space-y-4">
            <input
              type="text"
              placeholder={t('name')}
              required
              className="w-full rounded-xl border border-white/10 bg-white/5 px-5 py-3.5 text-white placeholder-gray-400 backdrop-blur-sm transition-colors focus:border-accent focus:outline-none"
            />
            <div className="grid gap-4 sm:grid-cols-2">
              <input
                type="email"
                placeholder={t('email')}
                required
                className="w-full rounded-xl border border-white/10 bg-white/5 px-5 py-3.5 text-white placeholder-gray-400 backdrop-blur-sm transition-colors focus:border-accent focus:outline-none"
              />
              <input
                type="tel"
                placeholder={t('phone')}
                className="w-full rounded-xl border border-white/10 bg-white/5 px-5 py-3.5 text-white placeholder-gray-400 backdrop-blur-sm transition-colors focus:border-accent focus:outline-none"
              />
            </div>
            <select
              required
              className="w-full rounded-xl border border-white/10 bg-white/5 px-5 py-3.5 text-gray-400 backdrop-blur-sm transition-colors focus:border-accent focus:outline-none cursor-pointer"
            >
              <option value="">{t('programSelect')}</option>
              <option value="fitness">Fitness</option>
              <option value="crossfit">CrossFit</option>
              <option value="yoga">Yoga</option>
            </select>
          </div>

          <motion.button
            type="submit"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            disabled={submitted}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-8 py-4 font-subheading text-lg font-bold text-white shadow-lg shadow-accent/30 transition-all hover:bg-accent/90 disabled:opacity-70 cursor-pointer"
          >
            {submitted ? (
              <>
                <Check className="h-5 w-5" />
                {t('success')}
              </>
            ) : (
              <>
                <Send className="h-5 w-5" />
                {t('submit')}
              </>
            )}
          </motion.button>
        </motion.form>
      </Container>
    </section>
  );
}
