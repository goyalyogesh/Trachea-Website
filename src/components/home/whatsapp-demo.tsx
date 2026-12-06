import { ArrowUpRight } from 'lucide-react';
import type { CSSProperties } from 'react';
import { Link } from 'react-router';
import { useInView } from '@/hooks/use-in-view';

const messages = [
  { from: 'customer', text: 'Hi, do you have a table for 4 on Saturday?' },
  { from: 'business', text: 'Yes. We have 6:00 PM or 8:30 PM. Which suits you?' },
  { from: 'customer', text: '6 PM please' },
  { from: 'business', text: 'Booked: Saturday 6:00 PM, 4 people. See you then!' },
];

export function WhatsappDemo() {
  const { ref, state } = useInView<HTMLElement>();

  return (
    <section className="section demo-section" aria-labelledby="demo-title">
      <div>
        <h2 id="demo-title">Answer customers even when you’re busy</h2>
        <p>Common questions, bookings and orders can be handled in the chat your customers already use, with your team stepping in when needed.</p>
        <Link to="/services/whatsapp-integration" className="text-link">See WhatsApp integration<ArrowUpRight size={18} /></Link>
      </div>
      <figure className="chat" ref={ref} data-motion={state}>
        {messages.map((message, index) => (
          <p key={message.text} className={`bubble ${message.from}`} style={{ '--i': index } as CSSProperties}>
            {message.text}
            {message.from === 'business' && <span className="dots" aria-hidden="true"><i /><i /><i /></span>}
          </p>
        ))}
        <figcaption>Example conversation for illustration.</figcaption>
      </figure>
    </section>
  );
}
