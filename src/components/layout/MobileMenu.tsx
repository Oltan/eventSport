'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';
import { NAV_LINKS } from '@/lib/constants';
import Button from '@/components/ui/Button';

interface MobileMenuProps {
  onClose: () => void;
  onNavClick: (e: React.MouseEvent<HTMLAnchorElement>, href: string) => void;
  activeSection: string;
}

export default function MobileMenu({ onClose, onNavClick, activeSection }: MobileMenuProps) {
  const t = useTranslations('nav');

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-40 bg-dark/95 backdrop-blur-lg lg:hidden"
    >
      <div className="flex h-full flex-col items-center justify-center gap-6">
        {NAV_LINKS.map((link, i) => (
          <motion.a
            key={link.href}
            href={link.href}
            onClick={(e) => onNavClick(e, link.href)}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, delay: i * 0.05 }}
            className={cn(
              'font-heading text-2xl font-bold uppercase tracking-wider transition-colors',
              activeSection === link.href.replace('#', '')
                ? 'text-accent'
                : 'text-white/70 hover:text-white'
            )}
          >
            {t(link.labelKey.replace('nav.', ''))}
          </motion.a>
        ))}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: NAV_LINKS.length * 0.05 }}
          className="mt-4"
        >
          <Button variant="primary" size="lg" href="#contact" onClick={onClose as any}>
            {t('register')}
          </Button>
        </motion.div>
      </div>
    </motion.div>
  );
}
