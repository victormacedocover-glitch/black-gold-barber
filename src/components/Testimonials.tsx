import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data/mockData';

export default function Testimonials() {
  return (
    <section className="py-24 sm:py-32 bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <p className="text-xs uppercase tracking-[0.3em] text-gold mb-3">Experiências</p>
          <h2 className="font-serif text-3xl sm:text-5xl text-white font-semibold mb-4">
            O que dizem nossos <span className="gold-gradient-text italic">clientes</span>
          </h2>
          <p className="text-neutral-400 font-light text-sm sm:text-base">
            Avaliações demonstrativas de quem valoriza excelência e atendimento sob medida.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="p-7 bg-[#121212] border gold-border-glow rounded-sm flex flex-col justify-between relative"
            >
              <div>
                <Quote className="w-8 h-8 text-gold/25 mb-4" />
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: item.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                  ))}
                </div>
                <p className="text-neutral-300 font-light text-sm leading-relaxed mb-6 italic">
                  "{item.comment}"
                </p>
              </div>
              <div className="border-t border-white/5 pt-4">
                <p className="font-serif text-lg text-white">{item.name}</p>
                <p className="text-[11px] uppercase tracking-[0.2em] text-gold/80">{item.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
