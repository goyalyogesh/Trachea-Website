import { track } from '@/lib/analytics';
import { ArrowUpRight } from 'lucide-react';
import type { FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router';
import { site } from '@/constants/site';
import { services } from '@/data/services';
import { useHydrated } from '@/hooks/use-hydrated';
import { BookCall } from '@/components/shared/book-call';
import { mailtoHref, telHref, whatsappUrl } from '@/lib/contact-links';

// Nothing is sent to a server: the visitor's own WhatsApp or email app opens with the message filled in.
function send(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const channel = (event.nativeEvent as SubmitEvent).submitter?.getAttribute('value');
  const text = [
    `Name: ${data.get('name')}`,
    data.get('business') ? `Business: ${data.get('business')}` : '',
    data.get('size') ? `Company size: ${data.get('size')}` : '',
    data.get('budget') ? `Budget: ${data.get('budget')}` : '',
    `Service: ${data.get('service')}`,
    '',
    String(data.get('message')),
  ].filter((line, index, lines) => line || lines[index - 1]).join('\n');

  track('generate_lead', { method: channel === 'email' ? 'email' : 'whatsapp', service: String(data.get('service')) });

  if (channel === 'email') {
    window.location.href = mailtoHref({ email: site.email, subject: `Enquiry: ${data.get('service')}`, body: text });
    return;
  }

  window.open(whatsappUrl({ phone: site.whatsapp, text }), '_blank', 'noopener');
}

export function Contact({ service }: { service?: string }) {
  const isHydrated = useHydrated();
  const [params] = useSearchParams();
  const enquiry = params.get('enquiry');
  const defaultInterest = service ?? (enquiry === 'Enterprise consultation' ? enquiry : 'Not sure yet');

  return (
    <section className="contact-section" id="contact">
      <div className="contact-copy">
        <h2>Tell us about your business</h2>
        <p>Small business or enterprise team, tell us what you need. No perfect brief required. For larger projects we can set up a discovery call and sign an NDA first.</p>
        <ul className="contact-details">
          <li>WhatsApp: <a href={whatsappUrl({ phone: site.whatsapp })} target="_blank" rel="noreferrer">{site.whatsapp}</a></li>
          <li>Phone: <a href={telHref(site.phone)} onClick={() => track('click_phone', { place: 'contact' })}>{site.phone}</a></li>
          <li>Email: <a href={`mailto:${site.email}`}>{site.email}</a></li>
          <li>Hours: {site.hours}</li>
          <li>Serving {site.area}</li>
        </ul>
        <BookCall place="contact" />
      </div>
      <form className="contact-form" onSubmit={send}>
        <label>Your name<input name="name" required autoComplete="name" /></label>
        <label>Business name or type<input name="business" autoComplete="organization" /></label>
        <label>I’m interested in
          <select name="service" key={defaultInterest} defaultValue={defaultInterest}>
            {services.map(item => <option key={item.slug}>{item.name}</option>)}
            <option>Enterprise consultation</option>
            <option>Not sure yet</option>
          </select>
        </label>
        <div className="form-row">
          <label>Company size
            <select name="size" defaultValue="">
              <option value="">Prefer not to say</option>
              <option>Just me</option>
              <option>2–10 people</option>
              <option>11–50 people</option>
              <option>51–250 people</option>
              <option>251–1000 people</option>
              <option>1000+ people</option>
            </select>
          </label>
          <label>Budget (optional)
            <select name="budget" defaultValue="">
              <option value="">Not sure yet</option>
              <option>Under $5,000</option>
              <option>$5,000–$25,000</option>
              <option>$25,000–$100,000</option>
              <option>$100,000+</option>
            </select>
          </label>
        </div>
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
