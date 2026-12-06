import { MessageCircle } from 'lucide-react';
import { Link } from 'react-router';
import { site } from '@/constants/site';
import { services } from '@/data/services';
import { whatsappUrl } from '@/lib/contact-links';

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div>
          <Link to="/" className="brand">trachea<span className="brand-dot">.</span></Link>
          <p>Websites, apps and AI for small businesses<br />in {site.area}.</p>
        </div>
        <nav aria-label="Services">{services.map(service => <Link key={service.slug} to={`/services/${service.slug}`}>{service.name}</Link>)}</nav>
        <nav aria-label="Contact">
          <a href={whatsappUrl({ phone: site.whatsapp })} target="_blank" rel="noreferrer">WhatsApp {site.whatsapp}</a>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <Link to="/privacy">Privacy policy</Link>
        </nav>
      </div>
      <div className="footer-bottom"><span>© {new Date().getUTCFullYear()} Trachea. All rights reserved.</span><a href="#top">Back to top ↑</a></div>
      <a className="whatsapp-float" href={whatsappUrl({ phone: site.whatsapp, text: 'Hi Trachea, I have a question.' })} target="_blank" rel="noreferrer" aria-label="Message us on WhatsApp"><MessageCircle size={26} /></a>
    </footer>
  );
}
