import { useEffect, useState } from 'react';
import { site } from '@/constants/site';
import { loadAnalytics } from '@/lib/analytics';
import { CookieConsentCategory, hasConsentDecision, isConsentGranted, onCookiePreferencesRequested, saveConsent } from '@/lib/cookie-consent';

// Google Analytics runs only when site.analyticsId is set and the visitor says yes.
export function Analytics() {
  const [asking, setAsking] = useState(false);

  useEffect(() => {
    if (!site.analyticsId) return;
    if (isConsentGranted(CookieConsentCategory.Analytics)) loadAnalytics(site.analyticsId);
    else if (!hasConsentDecision()) setAsking(true);
    return onCookiePreferencesRequested(() => setAsking(true));
  }, []);

  if (!site.analyticsId || !asking) return null;

  function choose(allow: boolean) {
    saveConsent({ analytics: allow, marketing: false, platformAnalytics: false });
    if (allow) loadAnalytics(site.analyticsId);
    setAsking(false);
  }

  return (
    <div className="consent" role="dialog" aria-label="Analytics choice">
      <p>We use Google Analytics to count visits and see which pages help. It sets cookies only if you agree.</p>
      <div>
        <button type="button" className="button primary" onClick={() => choose(true)}>Allow</button>
        <button type="button" className="button outline-button" onClick={() => choose(false)}>No thanks</button>
      </div>
    </div>
  );
}
