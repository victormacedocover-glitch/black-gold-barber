import { motion } from 'framer-motion';
import { Calendar } from 'lucide-react';
import { BARBERS, buildWhatsAppUrl } from '../data/mockData';

export default function Barbers() {
  return (
    <section id="equipe" className="py-24 sm:py-32 bg-[#0E0E0E] border-y border-white/5">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <p className="text-xs uppercase tracking-[0.3em] text-gold mb-3">Especialistas</p>
          <h2 className="font-serif text-3xl sm:text-5xl text-white font-semibold mb-4">
            Nossos <span className="gold-gradient-text italic">Barbeiros</span>
          </h2>
          <p className="text-neutral-400 font-light text-sm sm:text-base">
            Talento, técnica apurada e atendimento personalizado para valorizar o seu estilo.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {BARBERS.map((barber, idx) => (
            <motion.div
              key={barber.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="group bg-[#141414] border gold-border-glow rounded-sm overflow-hidden transition-all"
            >
              <div className="aspect-[4/5] overflow-hidden relative bg-[#0A0A0A]">
                <img
                  src={barber.image}
                  alt={barber.name}
                  loading="lazy"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-transparent" />
              </div>

              <div className="p-6 sm:p-7">
                <p className="text-[11px] uppercase tracking-[0.25em] text-gold mb-1">
                  {barber.role}
                </p>
                <h3 className="font-serif text-2xl text-white mb-2">{barber.name}</h3>
                <p className="text-xs text-neutral-500 uppercase tracking-[0.15em] mb-3">
                  {barber.experience}
                </p>
                <p className="text-sm text-neutral-400 font-light leading-relaxed mb-6">
                  {barber.specialty}
                </p>

                <a
                  href={buildWhatsAppUrl(
                    `Olá! Gostaria de agendar um horário com o barbeiro ${barber.name} na Black Gold Barber.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full py-3 text-xs uppercase tracking-[0.2em] font-medium text-gold border border-gold/40 hover:bg-gold hover:text-[#0A0A0A] transition-all rounded-sm"
                >
                  <Calendar className="w-4 h-4" />
                  Agendar com {barber.name.split(' ')[0]}
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
