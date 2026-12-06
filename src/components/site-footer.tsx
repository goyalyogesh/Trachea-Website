import { track } from '@/lib/analytics';
import { MessageCircle } from 'lucide-react';
import { Link } from 'react-router';
import { site } from '@/constants/site';
import { services } from '@/data/services';
import { telHref, whatsappUrl } from '@/lib/contact-links';
import { openCookiePreferences } from '@/lib/cookie-consent';

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div>
          <Link to="/" className="brand">trachea<span className="brand-dot">.</span></Link>
          <p>Websites, apps and AI for businesses of every size<br />in {site.area}.</p>
        </div>
        <nav aria-label="Services">{services.map(service => <Link key={service.slug} to={`/services/${service.slug}`}>{service.name}</Link>)}</nav>
        <nav aria-label="Contact">
          <a href={whatsappUrl({ phone: site.whatsapp })} target="_blank" rel="noreferrer" onClick={() => track('click_whatsapp', { place: 'footer' })}>WhatsApp {site.whatsapp}</a>
          <a href={telHref(site.phone)}>Call {site.phone}</a>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <Link to="/blog">Insights</Link>
          <Link to="/privacy">Privacy policy</Link>
          {site.analyticsId && <button type="button" className="link-button" onClick={openCookiePreferences}>Cookie settings</button>}
        </nav>
      </div>
      <div className="footer-bottom"><span>© {new Date().getUTCFullYear()} Trachea. All rights reserved.</span><a href="#top">Back to top ↑</a></div>
      <a className="whatsapp-float" href={whatsappUrl({ phone: site.whatsapp, text: 'Hi Trachea, I have a question.' })} target="_blank" rel="noreferrer" aria-label="Message us on WhatsApp" onClick={() => track('click_whatsapp', { place: 'floating_button' })}><MessageCircle size={26} /></a>
    </footer>
  );
}
