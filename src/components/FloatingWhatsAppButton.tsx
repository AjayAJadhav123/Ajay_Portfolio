import { PROFILE } from '../data/portfolio';
import { WhatsAppIcon } from './EditorialPrimitives';
import { ambientAudio } from '../utils/ambientAudio';
import { trackEvent } from '../utils/analytics';

/** Persistent bottom-right WhatsApp Click-to-Chat button for HR & recruiter outreach */
export function FloatingWhatsAppButton() {
  return (
    <div className="fixed bottom-[64px] right-4 md:bottom-[96px] md:right-7 z-[104] group">
      {/* Subtle GPU pulse ring */}
      <span
        aria-hidden="true"
        className="whatsapp-pulse-ring pointer-events-none absolute inset-0 rounded-full bg-[#25D366]"
      />

      {/* Desktop hover / focus tooltip */}
      <span
        role="tooltip"
        className="pointer-events-none hidden md:block absolute right-full top-1/2 -translate-y-1/2 mr-3 whitespace-nowrap rounded-lg bg-[#111318] border border-[#25D366]/65 px-3 py-1.5 type-mono text-[0.68rem] text-[#ECE8DC] shadow-[0_10px_28px_rgba(0,0,0,0.35)] opacity-0 translate-x-1.5 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0 group-focus-within:opacity-100 group-focus-within:translate-x-0"
      >
        Chat with me on WhatsApp
      </span>

      <a
        href={PROFILE.links.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with me on WhatsApp"
        title="Chat with me on WhatsApp"
        onMouseEnter={() => ambientAudio.tick()}
        onClick={() => trackEvent('whatsapp_click', { source: 'floating_fab' })}
        className="relative w-11 h-11 md:w-14 md:h-14 rounded-full bg-[#25D366] text-[#FFFFFF] border border-white/25 shadow-[0_12px_32px_rgba(37,211,102,0.4)] flex items-center justify-center transition-all duration-300 hover:bg-[#1EBE57] hover:scale-110 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8EE26]"
      >
        <WhatsAppIcon className="w-5 h-5 md:w-7 md:h-7" />
      </a>
    </div>
  );
}
