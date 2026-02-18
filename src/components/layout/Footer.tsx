'use client';

import { useTranslations } from 'next-intl';
import { Instagram, Twitter, Youtube, Facebook, MapPin, Phone, Mail } from 'lucide-react';
import Container from '@/components/ui/Container';
import { NAV_LINKS, SOCIAL_LINKS } from '@/lib/constants';

const socialIcons: Record<string, React.ElementType> = {
  instagram: Instagram,
  twitter: Twitter,
  youtube: Youtube,
  facebook: Facebook,
};

export default function Footer() {
  const t = useTranslations();

  return (
    <footer className="bg-dark pt-16 pb-8 text-white">
      <Container>
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <h3 className="font-heading text-2xl font-bold uppercase tracking-wider">
              Atakule <span className="text-accent">EventHall</span>
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-gray-400">
              {t('footer.description')}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-subheading text-sm font-semibold uppercase tracking-wider text-gray-400">
              {t('footer.quickLinks')}
            </h4>
            <ul className="mt-4 space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-gray-300 transition-colors hover:text-accent"
                  >
                    {t(link.labelKey)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-subheading text-sm font-semibold uppercase tracking-wider text-gray-400">
              {t('footer.contactInfo')}
            </h4>
            <ul className="mt-4 space-y-3">
              <li className="flex items-start gap-3 text-sm text-gray-300">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                {t('location.fullAddress')}
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-300">
                <Phone className="h-4 w-4 shrink-0 text-accent" />
                {t('location.phone')}
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-300">
                <Mail className="h-4 w-4 shrink-0 text-accent" />
                {t('location.email')}
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-subheading text-sm font-semibold uppercase tracking-wider text-gray-400">
              {t('footer.followUs')}
            </h4>
            <div className="mt-4 flex gap-3">
              {SOCIAL_LINKS.map((social) => {
                const Icon = socialIcons[social.icon];
                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-gray-300 transition-all duration-300 hover:bg-accent hover:text-white hover:scale-110"
                  >
                    {Icon && <Icon className="h-5 w-5" />}
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8 text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Atakule EventHall. {t('footer.rights')}</p>
        </div>
      </Container>
    </footer>
  );
}
