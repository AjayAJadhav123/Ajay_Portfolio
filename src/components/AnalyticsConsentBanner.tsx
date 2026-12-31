import { useEffect, useState } from 'react';
import { ShieldCheck, X } from 'lucide-react';
import {
  getAnalyticsConsent,
  initAnalytics,
  isAnalyticsConfigured,
  setAnalyticsConsent,
} from '../utils/analytics';

/** Privacy-first consent prompt (renders only when Umami tracking is configured and consent is unset) */
export function AnalyticsConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!isAnalyticsConfigured()) return;
    const consent = getAnalyticsConsent();
    if (consent === 'granted') {
      initAnalytics();
      return;
    }
    if (consent === null) {
      setVisible(true);
    }
  }, []);

  if (!visible) return null;

  const handleChoice = (choice: 'granted' | 'denied') => {
    setAnalyticsConsent(choice);
    setVisible(false);
  };

  return (
    <aside
      role="dialog"
      aria-label="Privacy & Analytics Consent"
      className="fixed bottom-4 left-4 right-16 sm:right-auto sm:max-w-[380px] z-[104] rounded-xl border border-[#E8EE26]/50 bg-[#111318]/95 backdrop-blur-md text-[#ECE8DC] p-4 shadow-[0_18px_40px_rgba(0,0,0,0.45)]"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-2.5">
          <ShieldCheck className="w-4 h-4 text-[#E8EE26] shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="type-mono text-[0.66rem] uppercase text-[#E8EE26]">
              Privacy-Friendly Analytics
            </p>
            <p className="type-body text-xs text-[#ECE8DC]/85 leading-relaxed">
              Cookie-less aggregate stats help measure project &amp; contact engagement without
              storing personal data or IP addresses.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => handleChoice('denied')}
          aria-label="Decline analytics"
          className="text-[#ECE8DC]/60 hover:text-[#ECE8DC] cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
      <div className="mt-3 flex items-center gap-2">
        <button
          type="button"
          onClick={() => handleChoice('granted')}
          className="flex-1 bg-[#E8EE26] text-[#111111] px-3 py-1.5 rounded-lg type-nav text-[0.68rem] font-bold hover:bg-[#ECE8DC] transition-colors cursor-pointer"
        >
          ALLOW STATS
        </button>
        <button
          type="button"
          onClick={() => handleChoice('denied')}
          className="px-3 py-1.5 rounded-lg border border-[#ECE8DC]/25 text-[#ECE8DC]/80 type-nav text-[0.68rem] hover:border-[#ECE8DC]/50 transition-colors cursor-pointer"
        >
          DECLINE
        </button>
      </div>
    </aside>
  );
}
