import { motion } from 'framer-motion';
import { Calendar, ChevronDown } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/mockData';

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/hero.jpg"
          alt="Interior sofisticado da barbearia Black Gold Barber"
          className="w-full h-full object-cover object-center scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A]/80 via-[#0A0A0A]/65 to-[#0A0A0A]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A]/80 via-transparent to-[#0A0A0A]/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 text-center pt-20">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="inline-flex items-center gap-3 mb-6"
        >
          <span className="w-8 sm:w-12 h-px bg-gold/70" />
          <span className="text-[11px] sm:text-xs uppercase tracking-[0.35em] text-gold">
            Estética Masculina de Alto Padrão
          </span>
          <span className="w-8 sm:w-12 h-px bg-gold/70" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: 'easeOut' }}
          className="font-serif text-4xl sm:text-6xl md:text-7xl font-semibold tracking-tight text-white leading-[1.1] mb-6"
        >
          A Arte do Corte em Sua Forma Mais{' '}
          <span className="gold-gradient-text italic">Sofisticada</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
          className="max-w-2xl mx-auto text-sm sm:text-base md:text-lg text-neutral-300 font-light leading-relaxed mb-10"
        >
          Na Black Gold Barber, tradição clássica e precisão moderna se encontram em um ambiente exclusivo pensado para homens exigentes.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45, ease: 'easeOut' }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href={buildWhatsAppUrl('Olá! Gostaria de agendar um horário na Black Gold Barber.')}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 text-xs uppercase tracking-[0.22em] font-semibold text-[#0A0A0A] bg-gold hover:bg-gold-light transition-all rounded-sm shadow-lg shadow-gold/10"
          >
            <Calendar className="w-4 h-4" />
            Agendar pelo WhatsApp
          </a>
          <a
            href="#servicos"
            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 text-xs uppercase tracking-[0.22em] font-medium text-white border border-gold/40 hover:border-gold hover:bg-gold/10 transition-all rounded-sm"
          >
            Ver Serviços e Preços
          </a>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.a
        href="#sobre"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        aria-label="Rolar para baixo"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-gold/70 hover:text-gold transition-colors animate-bounce"
      >
        <ChevronDown className="w-6 h-6" />
      </motion.a>
    </section>
  );
}
