import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn } from 'lucide-react';
import { GALLERY_ITEMS, GalleryItem } from '../data/mockData';

export default function Gallery() {
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  return (
    <section id="galeria" className="py-24 sm:py-32 bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <p className="text-xs uppercase tracking-[0.3em] text-gold mb-3">Portfólio</p>
          <h2 className="font-serif text-3xl sm:text-5xl text-white font-semibold mb-4">
            Nossa <span className="gold-gradient-text italic">Galeria</span>
          </h2>
          <p className="text-neutral-400 font-light text-sm sm:text-base">
            Precisão em cada linha, acabamento impecável e uma atmosfera pensada nos mínimos detalhes.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {GALLERY_ITEMS.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => setSelected(item)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              className="group relative overflow-hidden rounded-sm aspect-[4/5] bg-[#141414] border border-white/5 text-left"
            >
              <img
                src={item.src}
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/90 via-[#0A0A0A]/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
              <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#0A0A0A]/70 border border-gold/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <ZoomIn className="w-4 h-4 text-gold" />
              </div>
              <div className="absolute bottom-5 left-5 right-5">
                <span className="text-[10px] uppercase tracking-[0.25em] text-gold block mb-1">
                  {item.category}
                </span>
                <p className="font-serif text-lg text-white">{item.title}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[100] bg-black/92 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Fechar imagem"
              className="absolute top-6 right-6 p-2 text-neutral-300 hover:text-gold transition-colors"
            >
              <X className="w-7 h-7" />
            </button>
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-3xl w-full text-center"
            >
              <img
                src={selected.src}
                alt={selected.title}
                className="max-h-[75vh] w-auto mx-auto rounded-sm border border-gold/30 shadow-2xl"
              />
              <p className="text-[11px] uppercase tracking-[0.25em] text-gold mt-4">
                {selected.category}
              </p>
              <p className="font-serif text-xl text-white mt-1">{selected.title}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
