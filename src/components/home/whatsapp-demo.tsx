import { ArrowUpRight, FileText } from 'lucide-react';
import { useState } from 'react';
import type { CSSProperties } from 'react';
import { Link } from 'react-router';
import { useInView } from '@/hooks/use-in-view';

type Message = { from: 'customer' | 'business'; text: string; source?: string };

const demos = {
  whatsapp: {
    label: 'Customer chat',
    title: 'Answer customers even when you’re busy',
    text: 'Common questions, bookings and orders can be handled in the chat your customers already use, with your team stepping in when needed.',
    link: { to: '/services/whatsapp-integration', label: 'See WhatsApp integration' },
    caption: 'Example conversation for illustration.',
    messages: [
      { from: 'customer', text: 'Hi, do you have a table for 4 on Saturday?' },
      { from: 'business', text: 'Yes. We have 6:00 PM or 8:30 PM. Which suits you?' },
      { from: 'customer', text: '6 PM please' },
      { from: 'business', text: 'Booked: Saturday 6:00 PM, 4 people. See you then!' },
    ] as Message[],
  },
  rag: {
    label: 'Company knowledge (RAG)',
    title: 'Ask your company’s documents anything',
    text: 'A RAG assistant searches your own policies, contracts and wikis, answers in plain language and shows the source, only for people who are allowed to see it.',
    link: { to: '/services/rag-knowledge-assistants', label: 'See RAG & knowledge assistants' },
    caption: 'Example conversation for illustration.',
    messages: [
      { from: 'customer', text: 'How many days of notice do we need to give a supplier to end the contract?' },
      { from: 'business', text: 'Sixty days’ written notice, unless the supplier breached the agreement.', source: 'Supplier agreement, section 12.2' },
      { from: 'customer', text: 'Who has to sign the notice?' },
      { from: 'business', text: 'An authorised signatory: a director or the head of procurement.', source: 'Signing authority policy, p. 3' },
    ] as Message[],
  },
};

type DemoId = keyof typeof demos;

export function WhatsappDemo() {
  const [active, setActive] = useState<DemoId>('whatsapp');
  const { ref, state } = useInView<HTMLElement>();
  const demo = demos[active];

  return (
    <section className="section demo-section" aria-labelledby="demo-title">
      <div>
        <div className="demo-tabs" role="group" aria-label="Choose an example">
          {(Object.keys(demos) as DemoId[]).map(id => <button key={id} type="button" aria-pressed={active === id} onClick={() => setActive(id)}>{demos[id].label}</button>)}
        </div>
        <h2 id="demo-title">{demo.title}</h2>
        <p>{demo.text}</p>
        <Link to={demo.link.to} className="text-link">{demo.link.label}<ArrowUpRight size={18} /></Link>
      </div>
      <figure className="chat" key={active} ref={ref} data-motion={state}>
        {demo.messages.map((message, index) => (
          <p key={message.text} className={`bubble ${message.from}`} style={{ '--i': index } as CSSProperties}>
            {message.text}
            {message.source && <span className="source"><FileText size={13} aria-hidden="true" /> {message.source}</span>}
            {message.from === 'business' && <span className="dots" aria-hidden="true"><i /><i /><i /></span>}
          </p>
        ))}
        <figcaption>{demo.caption}</figcaption>
      </figure>
    </section>
  );
}
