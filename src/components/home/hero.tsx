import type { CSSProperties } from 'react';
import { ArrowRight, Building2, CalendarCheck, MessageCircle, ShoppingBag, Star } from 'lucide-react';
import { Link } from 'react-router';
import { track } from '@/lib/analytics';
import { site } from '@/constants/site';
import { whatsappUrl } from '@/lib/contact-links';

const storefronts = [
  { image: 'restaurant', alt: 'Restaurant owner holding a tablet in a doorway', color: 'tomato', icon: CalendarCheck, note: 'Table booked' },
  { image: 'plumber', alt: 'Plumber checking a phone beside a kitchen sink', color: 'cobalt', icon: MessageCircle, note: 'New quote request' },
  { image: 'lawyer', alt: 'Lawyer working on a laptop in an office', color: 'plum', icon: Star, note: 'Appointment set' },
  { image: 'shop', alt: 'Shop owner using a phone behind the counter', color: 'jade', icon: ShoppingBag, note: 'Pickup order' },
];

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <h1 id="hero-title">Websites, apps and AI for businesses of every size.</h1>
        <p>From local shops to enterprise teams, we build websites, mobile and web apps, AI integrations, RAG knowledge assistants and custom software across Canada and the United States.</p>
        <div className="hero-actions">
          <a className="button primary" href="#contact">Start your project <ArrowRight size={18} /></a>
          <Link className="button outline-button" to="/?enquiry=Enterprise%20consultation#contact" onClick={() => track('click_enterprise_cta', { place: 'hero' })}><Building2 size={18} /> Enterprise consultation</Link>
          <a className="button whatsapp" href={whatsappUrl({ phone: site.whatsapp })} target="_blank" rel="noreferrer" onClick={() => track('click_whatsapp', { place: 'hero' })}><MessageCircle size={18} /> Chat on WhatsApp</a>
        </div>
      </div>
      <div className="storefronts">
        {storefronts.map(({ image, alt, color, icon: Icon, note }, index) => (
          <figure key={image} className={`storefront ${color}`} style={{ '--n': index } as CSSProperties}>
            <img src={`/images/people/${image}.webp`} alt={alt} width={800} height={image === 'lawyer' ? 800 : 960} />
            <figcaption><Icon size={16} aria-hidden="true" /> {note}</figcaption>
          </figure>
        ))}
      </div>
      <small className="image-note">Illustrative images, not clients.</small>
    </section>
  );
}
