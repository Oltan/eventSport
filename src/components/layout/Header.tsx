'use client';

import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { NAV_LINKS } from '@/lib/constants';
import Container from '@/components/ui/Container';
import LanguageSwitcher from '@/components/ui/LanguageSwitcher';
import Button from '@/components/ui/Button';
import MobileMenu from './MobileMenu';

export default function Header() {
  const t = useTranslations('nav');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((link) => link.href.replace('#', ''));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-20% 0px -70% 0px' }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={cn(
          'fixed left-0 right-0 top-0 z-50 transition-all duration-500',
          isScrolled
            ? 'bg-white/95 shadow-lg shadow-black/5 backdrop-blur-md'
            : 'bg-transparent'
        )}
      >
        <Container className="flex h-16 items-center justify-between md:h-20">
          <a href="#" className="flex items-center gap-2">
            <span
              className={cn(
                'font-heading text-xl font-bold uppercase tracking-wider transition-colors duration-300 md:text-2xl',
                isScrolled ? 'text-text-primary' : 'text-white'
              )}
            >
              Atakule <span className="text-accent">EventHall</span>
            </span>
          </a>

          <nav className="hidden items-center gap-6 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={cn(
                  'text-sm font-medium transition-colors duration-300 hover:text-accent',
                  activeSection === link.href.replace('#', '')
                    ? 'text-accent'
                    : isScrolled
                      ? 'text-text-secondary'
                      : 'text-white/80 hover:text-white'
                )}
              >
                {t(link.labelKey.replace('nav.', ''))}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <LanguageSwitcher light={!isScrolled} />
            <Button
              variant={isScrolled ? 'primary' : 'outline'}
              size="sm"
              href="#contact"
              className="hidden md:inline-flex"
            >
              {t('register')}
            </Button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={cn(
                'inline-flex h-10 w-10 items-center justify-center rounded-lg transition-colors lg:hidden cursor-pointer',
                isScrolled ? 'text-text-primary hover:bg-surface' : 'text-white hover:bg-white/10'
              )}
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </Container>
      </motion.header>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <MobileMenu
            onClose={() => setIsMobileMenuOpen(false)}
            onNavClick={handleNavClick}
            activeSection={activeSection}
          />
        )}
      </AnimatePresence>
    </>
  );
}
