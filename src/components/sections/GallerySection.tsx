'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { motion, AnimatePresence } from 'motion/react';
import { ZoomIn } from 'lucide-react';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';

const galleryItems = [
  { id: '1', src: '/images/gallery/gallery1.svg', category: 'fitness', span: 'md:col-span-2 md:row-span-2' },
  { id: '2', src: '/images/gallery/gallery2.svg', category: 'pilates', span: '' },
  { id: '3', src: '/images/gallery/gallery3.svg', category: 'studio', span: '' },
  { id: '4', src: '/images/gallery/gallery4.svg', category: 'fitness', span: '' },
  { id: '5', src: '/images/gallery/gallery5.svg', category: 'pilates', span: '' },
  { id: '6', src: '/images/gallery/gallery6.svg', category: 'studio', span: 'md:col-span-2' },
  { id: '7', src: '/images/gallery/gallery7.svg', category: 'fitness', span: '' },
  { id: '8', src: '/images/gallery/gallery8.svg', category: 'pilates', span: '' },
];

const categories = ['all', 'fitness', 'pilates', 'studio'] as const;

export default function GallerySection() {
  const t = useTranslations('gallery');
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const filtered = activeCategory === 'all'
    ? galleryItems
    : galleryItems.filter((item) => item.category === activeCategory);

  return (
    <section id="gallery" className="bg-dark-light py-20 md:py-28">
      <Container>
        <SectionHeading
          badge={t('badge')}
          title={t('title')}
          titleAccent={t('titleAccent')}
          light
        />

        {/* Filter Tabs */}
        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`rounded-full px-5 py-2 text-sm font-medium transition-all duration-300 cursor-pointer ${
                activeCategory === cat
                  ? 'bg-accent text-white shadow-lg shadow-accent/25'
                  : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
              }`}
            >
              {t(cat)}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <motion.div layout className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.4 }}
                className={`group relative cursor-pointer overflow-hidden rounded-xl border border-white/5 ${item.span}`}
              >
                <div className="aspect-square bg-dark-surface">
                  <img
                    src={item.src}
                    alt={`Gallery ${item.id}`}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                </div>
                <div className="absolute inset-0 flex items-center justify-center bg-accent/0 transition-all duration-300 group-hover:bg-accent/40">
                  <ZoomIn className="h-8 w-8 text-white opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:scale-100 scale-50" />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </Container>
    </section>
  );
}
