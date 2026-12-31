declare global {
  interface Window {
    umami?: {
      track: (eventName: string, eventData?: Record<string, string | number | boolean>) => void;
    };
  }
}

export type AnalyticsConsent = 'granted' | 'denied' | null;

const CONSENT_KEY = 'ajay-analytics-consent';
let scriptInjected = false;

export function isAnalyticsConfigured(): boolean {
  return Boolean(import.meta.env.VITE_UMAMI_WEBSITE_ID?.trim());
}

export function getAnalyticsConsent(): AnalyticsConsent {
  try {
    if (typeof navigator !== 'undefined' && navigator.doNotTrack === '1') {
      return 'denied';
    }
    const stored = localStorage.getItem(CONSENT_KEY);
    if (stored === 'granted' || stored === 'denied') return stored;
  } catch {
    // ignore storage errors
  }
  return null;
}

export function setAnalyticsConsent(choice: 'granted' | 'denied'): void {
  try {
    localStorage.setItem(CONSENT_KEY, choice);
  } catch {
    // ignore storage errors
  }
  if (choice === 'granted') {
    initAnalytics();
  }
}

export function initAnalytics(): void {
  if (typeof window === 'undefined' || scriptInjected) return;
  if (!isAnalyticsConfigured()) return;
  if (getAnalyticsConsent() !== 'granted') return;

  const websiteId = import.meta.env.VITE_UMAMI_WEBSITE_ID!.trim();
  const scriptUrl =
    import.meta.env.VITE_UMAMI_SCRIPT_URL?.trim() || 'https://cloud.umami.is/script.js';

  const script = document.createElement('script');
  script.defer = true;
  script.async = true;
  script.src = scriptUrl;
  script.dataset.websiteId = websiteId;
  script.dataset.doNotTrack = 'true';
  document.head.appendChild(script);
  scriptInjected = true;
}

export function trackEvent(
  eventName: string,
  eventData?: Record<string, string | number | boolean>
): void {
  if (typeof window === 'undefined') return;
  if (getAnalyticsConsent() !== 'granted') return;
  try {
    window.umami?.track(eventName, eventData);
  } catch {
    // never disrupt UI interactions
  }
}
