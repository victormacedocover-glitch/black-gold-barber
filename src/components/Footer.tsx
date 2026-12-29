import { Scissors, Instagram, Phone, Mail } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/mockData';

export default function Footer() {
  return (
    <footer className="bg-[#070707] border-t border-gold/20 pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-12 border-b border-white/5">
          {/* Brand */}
          <div>
            <a href="#inicio" className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-sm border border-gold/60 flex items-center justify-center">
                <Scissors className="w-4 h-4 text-gold" />
              </div>
              <div className="leading-none">
                <span className="font-serif text-lg tracking-[0.18em] text-white font-semibold block">
                  BLACK GOLD
                </span>
                <span className="text-[10px] tracking-[0.35em] text-gold uppercase block mt-0.5">
                  Barber Club
                </span>
              </div>
            </a>
            <p className="text-sm text-neutral-400 font-light leading-relaxed max-w-xs">
              Barbearia de alto padrão dedicada à estética masculina clássica e contemporânea.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-xs uppercase tracking-[0.25em] text-gold mb-4 font-sans font-semibold">
              Navegação
            </h3>
            <ul className="space-y-2.5 text-sm text-neutral-400">
              <li>
                <a href="#inicio" className="hover:text-gold transition-colors">
                  Início
                </a>
              </li>
              <li>
                <a href="#sobre" className="hover:text-gold transition-colors">
                  Sobre Nós
                </a>
              </li>
              <li>
                <a href="#servicos" className="hover:text-gold transition-colors">
                  Serviços e Preços
                </a>
              </li>
              <li>
                <a href="#galeria" className="hover:text-gold transition-colors">
                  Galeria
                </a>
              </li>
              <li>
                <a href="#equipe" className="hover:text-gold transition-colors">
                  Nossos Barbeiros
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs uppercase tracking-[0.25em] text-gold mb-4 font-sans font-semibold">
              Contato & Redes
            </h3>
            <ul className="space-y-3 text-sm text-neutral-400">
              <li>
                <a
                  href={buildWhatsAppUrl('Olá! Vim pelo site da Black Gold Barber.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-gold transition-colors"
                >
                  <Phone className="w-4 h-4 text-gold" />
                  (11) 99999-9999
                </a>
              </li>
              <li>
                <a
                  href="mailto:contato@blackgoldbarber.com.br"
                  className="inline-flex items-center gap-2.5 hover:text-gold transition-colors"
                >
                  <Mail className="w-4 h-4 text-gold" />
                  contato@blackgoldbarber.com.br
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-gold transition-colors"
                >
                  <Instagram className="w-4 h-4 text-gold" />
                  @blackgoldbarber
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-neutral-500">
          <p>© {new Date().getFullYear()} BLACK GOLD BARBER. Todos os direitos reservados.</p>
          <p className="text-neutral-500 tracking-wide">
            Site desenvolvido por{' '}
            <span className="text-gold/90 font-medium tracking-[0.12em]">WEB NOVA</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
