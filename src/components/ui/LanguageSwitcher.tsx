'use client';

import { useLocale } from 'next-intl';
import { useRouter, usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Globe } from 'lucide-react';

interface LanguageSwitcherProps {
  light?: boolean;
}

export default function LanguageSwitcher({ light = false }: LanguageSwitcherProps) {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const switchLocale = () => {
    const newLocale = locale === 'tr' ? 'en' : 'tr';
    const newPath = pathname.replace(`/${locale}`, `/${newLocale}`);
    router.push(newPath);
  };

  return (
    <button
      onClick={switchLocale}
      className={cn(
        'flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium transition-all duration-300 hover:scale-105 cursor-pointer',
        light
          ? 'bg-white/10 text-white hover:bg-white/20'
          : 'bg-surface text-text-primary hover:bg-gray-200'
      )}
    >
      <Globe className="h-4 w-4" />
      <span className="uppercase">{locale === 'tr' ? 'EN' : 'TR'}</span>
    </button>
  );
}
