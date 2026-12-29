import { useState, useEffect } from 'react';
import { Menu, X, Scissors } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/mockData';

const NAV_LINKS = [
  { label: 'Início', href: '#inicio' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Galeria', href: '#galeria' },
  { label: 'Equipe', href: '#equipe' },
  { label: 'Localização', href: '#localizacao' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,padding,backdrop-filter,border-color] duration-300 border-b ${
        scrolled
          ? 'bg-[#0A0A0A]/95 backdrop-blur-md border-gold/20 py-3'
          : 'bg-gradient-to-b from-[#0A0A0A]/85 via-[#0A0A0A]/40 to-transparent border-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between">
        {/* Logo */}
        <a href="#inicio" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-sm border border-gold/60 flex items-center justify-center group-hover:bg-gold/10 transition-colors">
            <Scissors className="w-4 h-4 text-gold" />
          </div>
          <div className="leading-none">
            <span className="font-serif text-lg sm:text-xl tracking-[0.18em] text-white font-semibold block">
              BLACK GOLD
            </span>
            <span className="text-[10px] tracking-[0.35em] text-gold uppercase block mt-0.5">
              Barber Club
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8" aria-label="Navegação principal">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs uppercase tracking-[0.18em] text-neutral-300 hover:text-gold transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:block">
          <a
            href={buildWhatsAppUrl('Olá! Gostaria de agendar um horário na Black Gold Barber.')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-6 py-2.5 text-xs uppercase tracking-[0.2em] font-medium text-[#0A0A0A] bg-gold hover:bg-gold-light transition-colors rounded-sm"
          >
            Agendar
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="lg:hidden p-2 text-neutral-200 hover:text-gold transition-colors"
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
        >
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="lg:hidden bg-[#0A0A0A]/98 backdrop-blur-lg border-b border-gold/20 px-6 pt-4 pb-8">
          <nav className="flex flex-col gap-5" aria-label="Menu mobile">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-sm uppercase tracking-[0.2em] text-neutral-200 hover:text-gold transition-colors border-b border-white/5 pb-3"
              >
                {link.label}
              </a>
            ))}
            <a
              href={buildWhatsAppUrl('Olá! Gostaria de agendar um horário na Black Gold Barber.')}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="mt-2 inline-flex items-center justify-center px-6 py-3.5 text-xs uppercase tracking-[0.22em] font-semibold text-[#0A0A0A] bg-gold hover:bg-gold-light transition-colors rounded-sm"
            >
              Agendar pelo WhatsApp
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
