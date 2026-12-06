import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router';

const messages = [
  { from: 'customer', text: 'Hi, do you have a table for 4 on Saturday?' },
  { from: 'business', text: 'Yes. We have 6:00 PM or 8:30 PM. Which suits you?' },
  { from: 'customer', text: '6 PM please' },
  { from: 'business', text: 'Booked: Saturday 6:00 PM, 4 people. See you then!' },
];

export function WhatsappDemo() {
  return (
    <section className="section demo-section" aria-labelledby="demo-title">
      <div>
        <h2 id="demo-title">Answer customers even when you’re busy</h2>
        <p>Common questions, bookings and orders can be handled in the chat your customers already use, with your team stepping in when needed.</p>
        <Link to="/services/whatsapp-integration" className="text-link">See WhatsApp integration<ArrowUpRight size={18} /></Link>
      </div>
      <figure className="chat">
        {messages.map(message => <p key={message.text} className={`bubble ${message.from}`}>{message.text}</p>)}
        <figcaption>Example conversation for illustration.</figcaption>
      </figure>
    </section>
  );
}
