// src/components/Gallery.tsx
import { useState } from 'react';
import { GALLERY_ITEMS } from '../data';
import { Maximize2, X, Eye } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'cut' | 'color' | 'style' | 'groom'>('all');
  const [activeImage, setActiveImage] = useState<string | null>(null);

  const categories: { label: string; value: 'all' | 'cut' | 'color' | 'style' | 'groom' }[] = [
    { label: 'Wszystkie', value: 'all' },
    { label: 'Strzyżenia', value: 'cut' },
    { label: 'Koloryzacje', value: 'color' },
    { label: 'Stylizacje', value: 'style' },
    { label: 'Barber', value: 'groom' },
  ];

  const filteredItems = selectedCategory === 'all'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <section id="galeria" className="py-24 bg-[#050505] relative overflow-hidden">
      {/* Background radial soft light */}
      <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-gold-900/5 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-16">
          <span className="font-sans text-[11px] tracking-[0.35em] text-gold-400 uppercase font-medium block mb-3">
            Nasze Dzieła
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-light tracking-wide text-zinc-100 mb-4">
            Galeria Prac
          </h2>
          <div className="h-0.5 w-16 bg-gold-500 mx-auto mb-6" />
          <p className="font-sans text-xs sm:text-sm text-zinc-400 font-light leading-relaxed">
            Inspiracje i efekty metamorfoz przeprowadzonych przez naszych specjalistów. Każde zdjęcie przedstawia autentyczne stylizacje stworzone w ZNK Studio.
          </p>
        </div>

        {/* Gallery Categories */}
        <div id="gallery-filters" className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setSelectedCategory(cat.value)}
              className={`font-sans text-[10px] tracking-widest uppercase py-2 px-4 transition-all duration-300 rounded-none cursor-pointer ${
                selectedCategory === cat.value
                  ? 'text-gold-400 border-b border-gold-400'
                  : 'text-zinc-500 hover:text-zinc-300'
               }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Image Grid */}
        <motion.div
          id="gallery-grid"
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="group relative h-80 bg-[#0a0a0a] border border-[#1a1a1a] overflow-hidden cursor-pointer"
                onClick={() => setActiveImage(item.imageUrl)}
              >
                {/* Image */}
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover filter brightness-95 group-hover:scale-105 group-hover:brightness-75 transition-all duration-500"
                  referrerPolicy="no-referrer"
                />

                {/* Glass Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/90 via-[#050505]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="font-sans text-[9px] tracking-widest text-gold-400 uppercase font-medium">
                        {item.category === 'cut' ? 'Strzyżenie' : item.category === 'color' ? 'Koloryzacja' : item.category === 'style' ? 'Stylizacja' : 'Barber'}
                      </span>
                      <h4 className="font-serif text-lg text-zinc-100 font-light mt-1">
                        {item.title}
                      </h4>
                    </div>
                    <div className="w-9 h-9 rounded-full border border-gold-400/30 flex items-center justify-center bg-[#050505]/80 hover:bg-gold-400 hover:text-zinc-950 transition-colors">
                      <Eye className="w-4 h-4 text-gold-400 group-hover:text-zinc-950 transition-colors" />
                    </div>
                  </div>
                </div>

                {/* Elegant border overlay */}
                <div className="absolute inset-3 border border-gold-400/10 pointer-events-none group-hover:border-gold-400/25 transition-colors duration-300" />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeImage && (
          <motion.div
            id="gallery-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#050505]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
            onClick={() => setActiveImage(null)}
          >
            {/* Close Button */}
            <button
              id="lightbox-close-btn"
              onClick={() => setActiveImage(null)}
              className="absolute top-6 right-6 text-zinc-400 hover:text-gold-400 transition-colors w-10 h-10 flex items-center justify-center bg-[#0a0a0a]/60 rounded-full cursor-pointer"
              aria-label="Zamknij podgląd"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Img Container */}
            <motion.div
              id="lightbox-image-container"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 150 }}
              className="relative max-w-4xl max-h-[85vh] overflow-hidden border border-gold-400/20"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={activeImage}
                alt="Zbliżenie stylizacji"
                className="w-full h-full max-h-[80vh] object-contain"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
