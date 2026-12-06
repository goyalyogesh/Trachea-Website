import { CalendarClock } from 'lucide-react';
import { site } from '@/constants/site';
import { track } from '@/lib/analytics';
import { whatsappUrl } from '@/lib/contact-links';

// Goes to the booking page when site.bookingUrl is set, otherwise opens WhatsApp asking for a call.
export function BookCall({ place }: { place: string }) {
  const href = site.bookingUrl || whatsappUrl({ phone: site.whatsapp, text: 'Hi Trachea, I would like to book a 30-minute call.' });

  return (
    <a className="button outline-button book-call" href={href} target="_blank" rel="noreferrer" onClick={() => track('click_book_call', { place })}>
      <CalendarClock size={18} aria-hidden="true" /> Book a 30-minute call
    </a>
  );
}
