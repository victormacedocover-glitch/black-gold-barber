import { motion } from 'framer-motion';
import { MapPin, Clock, Phone, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/mockData';

export default function Location() {
  return (
    <section id="localizacao" className="py-24 sm:py-32 bg-[#0E0E0E] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-center"
          >
            <p className="text-xs uppercase tracking-[0.3em] text-gold mb-3">Visite-nos</p>
            <h2 className="font-serif text-3xl sm:text-5xl text-white font-semibold mb-6">
              Onde <span className="gold-gradient-text italic">estamos</span>
            </h2>
            <p className="text-neutral-400 font-light leading-relaxed mb-10">
              Localização privilegiada com estacionamento conveniado e atendimento com hora marcada para garantir sua total comodidade.
            </p>

            <div className="space-y-6 mb-10">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-sm bg-gold/10 border border-gold/30 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <h3 className="font-serif text-lg text-white mb-1">Endereço</h3>
                  <p className="text-sm text-neutral-400 font-light">
                    Av. Paulista, 1850 — Jardins
                    <br />
                    São Paulo — SP, 01310-200
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-sm bg-gold/10 border border-gold/30 flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <h3 className="font-serif text-lg text-white mb-1">Horário de Funcionamento</h3>
                  <p className="text-sm text-neutral-400 font-light">
                    Terça a Sexta: 09:00 às 20:30
                    <br />
                    Sábado: 09:00 às 19:00
                    <br />
                    Domingo e Segunda: Fechado
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-sm bg-gold/10 border border-gold/30 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <h3 className="font-serif text-lg text-white mb-1">Contato</h3>
                  <p className="text-sm text-neutral-400 font-light">
                    (11) 99999-9999
                    <br />
                    contato@blackgoldbarber.com.br
                  </p>
                </div>
              </div>
            </div>

            <a
              href={buildWhatsAppUrl('Olá! Gostaria de agendar um horário na Black Gold Barber.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 text-xs uppercase tracking-[0.22em] font-semibold text-[#0A0A0A] bg-gold hover:bg-gold-light transition-all rounded-sm w-full sm:w-fit"
            >
              <MessageCircle className="w-4 h-4" />
              Agendar pelo WhatsApp
            </a>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="min-h-[360px] rounded-sm overflow-hidden border border-gold/25 bg-[#141414] relative"
          >
            <iframe
              title="Localização Black Gold Barber"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.197577454033!2d-46.6564943!3d-23.561414!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce59c8da0aa315%3A0xd59f9431f2c9776a!2sAv.%20Paulista%2C%20S%C3%A3o%20Paulo%20-%20SP!5e0!3m2!1spt-BR!2sbr!4v1700000000000!5m2!1spt-BR!2sbr"
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'grayscale(100%) invert(92%) contrast(90%)' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 w-full h-full"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
