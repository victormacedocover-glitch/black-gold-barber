import { useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, ArrowUpRight } from 'lucide-react';
import { SERVICES, buildWhatsAppUrl } from '../data/mockData';

const CATEGORIES = ['Todos', 'Cortes', 'Barba', 'Combos'] as const;
type CategoryFilter = (typeof CATEGORIES)[number];

export default function Services() {
  const [active, setActive] = useState<CategoryFilter>('Todos');

  const filtered =
    active === 'Todos' ? SERVICES : SERVICES.filter((item) => item.category === active);

  return (
    <section id="servicos" className="py-24 sm:py-32 bg-[#0E0E0E] border-y border-white/5">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <p className="text-xs uppercase tracking-[0.3em] text-gold mb-3">Menu de Serviços</p>
          <h2 className="font-serif text-3xl sm:text-5xl text-white font-semibold mb-4">
            Serviços & <span className="gold-gradient-text italic">Valores</span>
          </h2>
          <p className="text-neutral-400 font-light text-sm sm:text-base">
            Selecione o serviço desejado e agende diretamente pelo WhatsApp com atendimento prioritário.
          </p>
        </motion.div>

        {/* Category Filter */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActive(category)}
              className={`px-6 py-2.5 text-xs uppercase tracking-[0.2em] rounded-sm transition-all border ${
                active === category
                  ? 'bg-gold text-[#0A0A0A] border-gold font-semibold'
                  : 'bg-transparent text-neutral-300 border-white/10 hover:border-gold/50 hover:text-gold'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Service Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.04 }}
              className="group p-6 sm:p-7 bg-[#141414] border gold-border-glow rounded-sm transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <h3 className="font-serif text-xl sm:text-2xl text-white group-hover:text-gold transition-colors">
                        {service.name}
                      </h3>
                      {service.featured && (
                        <span className="text-[9px] uppercase tracking-[0.2em] px-2 py-0.5 bg-gold/15 text-gold border border-gold/30 rounded-sm">
                          Destaque
                        </span>
                      )}
                    </div>
                    <span className="text-[11px] uppercase tracking-[0.2em] text-neutral-500 mt-1 inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-gold/70" />
                      {service.duration}
                    </span>
                  </div>
                  <span className="font-serif text-2xl sm:text-3xl text-gold font-semibold whitespace-nowrap">
                    {service.price}
                  </span>
                </div>
                <p className="text-sm text-neutral-400 font-light leading-relaxed mb-5">
                  {service.description}
                </p>
              </div>

              <a
                href={buildWhatsAppUrl(
                  `Olá! Gostaria de agendar o serviço "${service.name}" (${service.price}) na Black Gold Barber.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-gold hover:text-gold-light transition-colors w-fit"
              >
                Agendar este serviço
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
