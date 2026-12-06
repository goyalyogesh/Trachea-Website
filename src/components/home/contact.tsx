import { track } from '@/lib/analytics';
import { ArrowUpRight } from 'lucide-react';
import type { FormEvent } from 'react';
import { Link } from 'react-router';
import { site } from '@/constants/site';
import { services } from '@/data/services';
import { useHydrated } from '@/hooks/use-hydrated';
import { mailtoHref, whatsappUrl } from '@/lib/contact-links';

// Nothing is sent to a server: the visitor's own WhatsApp or email app opens with the message filled in.
function send(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const channel = (event.nativeEvent as SubmitEvent).submitter?.getAttribute('value');
  const text = [
    `Name: ${data.get('name')}`,
    data.get('business') ? `Business: ${data.get('business')}` : '',
    `Service: ${data.get('service')}`,
    '',
    String(data.get('message')),
  ].filter((line, index) => line || index === 3).join('\n');

  track('generate_lead', { method: channel === 'email' ? 'email' : 'whatsapp', service: String(data.get('service')) });

  if (channel === 'email') {
    window.location.href = mailtoHref({ email: site.email, subject: `Enquiry: ${data.get('service')}`, body: text });
    return;
  }

  window.open(whatsappUrl({ phone: site.whatsapp, text }), '_blank', 'noopener');
}

export function Contact({ service }: { service?: string }) {
  const isHydrated = useHydrated();

  return (
    <section className="contact-section" id="contact">
      <div className="contact-copy">
        <h2>Tell us about your business</h2>
        <p>Tell us about your business and what you need. No perfect brief required.</p>
        <ul className="contact-details">
          <li>WhatsApp: <a href={whatsappUrl({ phone: site.whatsapp })} target="_blank" rel="noreferrer">{site.whatsapp}</a></li>
          <li>Email: <a href={`mailto:${site.email}`}>{site.email}</a></li>
          <li>Hours: {site.hours}</li>
          <li>Serving {site.area}</li>
        </ul>
      </div>
      <form className="contact-form" onSubmit={send}>
        <label>Your name<input name="name" required autoComplete="name" /></label>
        <label>Business name or type<input name="business" autoComplete="organization" /></label>
        <label>I’m interested in
          <select name="service" key={service} defaultValue={service ?? 'Not sure yet'}>
            {services.map(item => <option key={item.slug}>{item.name}</option>)}
            <option>Not sure yet</option>
          </select>
        </label>
        <label>What do you need?<textarea name="message" required rows={4} /></label>
        <div className="contact-actions">
          <button type="submit" value="whatsapp" className="button contact-button" disabled={!isHydrated}>Send on WhatsApp <ArrowUpRight size={18} /></button>
          <button type="submit" value="email" className="button outline-button" disabled={!isHydrated}>Send by email <ArrowUpRight size={18} /></button>
        </div>
        <small>Opens your own app with the message filled in. Press send there to reach us. <Link to="/privacy">Privacy</Link></small>
      </form>
    </section>
  );
}
