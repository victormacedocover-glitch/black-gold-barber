import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/mockData';

export default function WhatsAppButton() {
  return (
    <a
      href={buildWhatsAppUrl('Olá! Gostaria de agendar um horário na Black Gold Barber.')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Agendar pelo WhatsApp"
      className="fixed bottom-6 right-6 z-40 group flex items-center gap-2.5 bg-gold hover:bg-gold-light text-[#0A0A0A] px-4 py-3.5 rounded-full shadow-2xl shadow-gold/25 transition-all hover:scale-105"
    >
      <MessageCircle className="w-5 h-5" />
      <span className="text-xs uppercase tracking-[0.15em] font-semibold hidden sm:inline">
        Agendar
      </span>
    </a>
  );
}
