'use client';

import { useTranslations } from 'next-intl';
import dynamic from 'next/dynamic';
import { MapPin, Phone, Mail, Clock, ExternalLink } from 'lucide-react';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import ScrollReveal from '@/components/ui/ScrollReveal';
import { ATAKULE_COORDS } from '@/lib/constants';

const MapComponent = dynamic(() => import('./MapComponent'), {
  ssr: false,
  loading: () => (
    <div className="flex h-full items-center justify-center bg-surface rounded-2xl">
      <div className="text-text-secondary">Harita yükleniyor...</div>
    </div>
  ),
});

const contactInfo = [
  { icon: MapPin, labelKey: 'fullAddress' },
  { icon: Phone, labelKey: 'phone' },
  { icon: Mail, labelKey: 'email' },
  { icon: Clock, labelKey: 'hours' },
];

export default function LocationSection() {
  const t = useTranslations('location');

  return (
    <section id="location" className="py-20 md:py-28">
      <Container>
        <SectionHeading
          badge={t('badge')}
          title={t('title')}
          titleAccent={t('titleAccent')}
        />

        <div className="grid gap-10 lg:grid-cols-2">
          {/* Map */}
          <ScrollReveal>
            <div className="h-[400px] overflow-hidden rounded-2xl shadow-lg lg:h-full lg:min-h-[400px]">
              <MapComponent />
            </div>
          </ScrollReveal>

          {/* Info */}
          <ScrollReveal delay={0.2}>
            <div className="flex flex-col justify-center">
              <h3 className="font-heading text-2xl font-bold uppercase text-text-primary">
                Atakule EventHall
              </h3>
              <p className="mt-2 text-text-secondary">{t('address')}</p>

              <div className="mt-8 space-y-4">
                {contactInfo.map((item) => (
                  <div key={item.labelKey} className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent/10">
                      <item.icon className="h-5 w-5 text-accent" />
                    </div>
                    <div className="pt-2">
                      <p className="text-text-primary">{t(item.labelKey)}</p>
                    </div>
                  </div>
                ))}
              </div>

              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${ATAKULE_COORDS.lat},${ATAKULE_COORDS.lng}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-subheading font-semibold text-white transition-all hover:bg-accent/90 hover:scale-105 w-fit"
              >
                {t('directions')}
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </ScrollReveal>
        </div>
      </Container>
    </section>
  );
}
