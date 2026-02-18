import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Oswald, Montserrat, Inter } from 'next/font/google';
import { NextIntlClientProvider, hasLocale } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import '../globals.css';

const oswald = Oswald({
  variable: '--font-oswald',
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
});

const montserrat = Montserrat({
  variable: '--font-montserrat',
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
});

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
});

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isTr = locale === 'tr';

  return {
    title: isTr
      ? 'Atakule EventHall | Spor Etkinlikleri'
      : 'Atakule EventHall | Sports Events',
    description: isTr
      ? "Ankara Atakule EventHall'da Fitness, CrossFit ve Yoga dersleri."
      : 'Fitness, CrossFit and Yoga classes at Ankara Atakule EventHall.',
    openGraph: {
      title: 'Atakule EventHall',
      description: isTr
        ? 'Spor etkinlikleri için benzersiz mekan'
        : 'A unique venue for sports events',
      type: 'website',
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <html lang={locale} className={`${oswald.variable} ${montserrat.variable} ${inter.variable}`}>
      <body className="font-body antialiased">
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
