declare global {
  interface Window { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void; __gaLoaded?: boolean }
}

/** Loads Google Analytics once. Call only after the visitor has agreed to analytics. */
export function loadAnalytics(id: string) {
  if (!id || window.__gaLoaded) return;
  window.__gaLoaded = true;
  window.dataLayer = window.dataLayer ?? [];
  // gtag.js only reads the `arguments` object, not an array, so this must not use rest parameters.
  window.gtag = function gtag() { window.dataLayer!.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', id);
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(script);
}

/** Records an event if analytics is running; does nothing otherwise. */
export function track(name: string, params: Record<string, string> = {}) {
  window.gtag?.('event', name, params);
}
