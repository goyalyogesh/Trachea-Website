import type { Route } from './+types/privacy';
import { site } from '@/constants/site';
import { seo } from '@/lib/seo';

export function meta({ matches, location }: Route.MetaArgs) {
  return seo({ matches, location }, {
    title: 'Privacy policy — Trachea',
    description: 'What information tracheainc.com handles when you visit or contact us, and the choices you have.',
  });
}

export default function PrivacyPage() {
  return (
    <main className="section legal">
      <h1>Privacy policy</h1>
      <p>Last updated 6 December 2026.</p>
      <h2>This website</h2>
      <p>tracheainc.com has no user accounts and we do not add advertising trackers. {site.analyticsId ? 'If you allow it, Google Analytics counts visits and button clicks, such as which page you read and whether you open WhatsApp or email, and sets cookies in your browser. If you decline, it does not run. You can change this with Cookie settings in the footer.' : 'We do not use analytics.'} The enquiry form does not send anything to our server: it opens your own WhatsApp or email app with your message filled in, and nothing reaches us until you press send there.</p>
      <h2>Other services involved</h2>
      <p>Our hosting provider, Hostinger, keeps standard server logs such as IP address, browser type and time of request, and may run security checks in your browser. Fonts load from Google Fonts, so Google receives your IP address. If you use WhatsApp or email, those providers handle your message under their own policies.</p>
      <h2>When you contact us</h2>
      <p>We receive what you choose to send, such as your name, number, email address and project details. We use it to reply to you and to carry out work you ask for. We do not sell it.</p>
      <h2>Your choices</h2>
      <p>You can ask to see, correct or delete the information you sent us by writing to <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
    </main>
  );
}
