import { motion } from 'framer-motion';
import { Award, ShieldCheck, Sparkles } from 'lucide-react';

const HIGHLIGHTS = [
  {
    icon: Award,
    title: 'Mestres Barbeiros',
    description: 'Profissionais certificados com domínio em visagismo, tesoura e navalha de precisão.',
  },
  {
    icon: Sparkles,
    title: 'Ambiente Exclusivo',
    description: 'Climatização, música selecionada, café espresso e bebidas cortesia em cada visita.',
  },
  {
    icon: ShieldCheck,
    title: 'Produtos Premium',
    description: 'Cosméticos importados e protocolos de esterilização de padrão hospitalar.',
  },
];

export default function About() {
  return (
    <section id="sobre" className="py-24 sm:py-32 bg-[#0A0A0A] relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="absolute -inset-3 border border-gold/25 rounded-sm pointer-events-none hidden sm:block" />
            <div className="relative overflow-hidden rounded-sm aspect-[4/3] bg-obsidian-card">
              <img
                src="/images/about.jpg"
                alt="Bancada de trabalho com tesouras douradas e navalha na Black Gold Barber"
                loading="lazy"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="absolute -bottom-6 -right-4 sm:right-6 bg-[#121212] border border-gold/40 px-6 py-4 rounded-sm shadow-2xl">
              <p className="font-serif text-3xl text-gold font-semibold leading-none">+10</p>
              <p className="text-[11px] uppercase tracking-[0.2em] text-neutral-400 mt-1">
                Anos de Tradição
              </p>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-xs uppercase tracking-[0.3em] text-gold mb-3">Nossa História</p>
            <h2 className="font-serif text-3xl sm:text-5xl text-white font-semibold leading-tight mb-6">
              Mais que uma barbearia, um <span className="gold-gradient-text italic">ritual</span>
            </h2>
            <p className="text-neutral-300 font-light leading-relaxed mb-5">
              Fundada com o propósito de elevar o cuidado masculino a um novo patamar, a{' '}
              <strong className="text-white font-medium">Black Gold Barber</strong> une o charme das barbearias clássicas ao design contemporâneo.
            </p>
            <p className="text-neutral-400 font-light leading-relaxed mb-10">
              Cada detalhe — da iluminação quente à seleção das lâminas e toalhas aromatizadas — foi projetado para oferecer uma pausa de sofisticação, conforto e excelência técnica.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="p-5 bg-[#121212] border border-white/5 hover:border-gold/30 rounded-sm transition-colors"
                  >
                    <Icon className="w-5 h-5 text-gold mb-3" />
                    <h3 className="font-serif text-base text-white mb-1.5">{item.title}</h3>
                    <p className="text-xs text-neutral-400 leading-relaxed">{item.description}</p>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
