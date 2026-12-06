import { ShieldCheck } from 'lucide-react';
import { commitments, proof } from '@/data/enterprise';

// Stats, client logos and testimonials come from data/enterprise.ts and only show once real, approved content is added.
export function Trust() {
  const { stats, clients, testimonials } = proof;

  return (
    <section className="section trust" aria-label="How we work with you">
      {stats.length > 0 && <dl className="stats">{stats.map(item => <div key={item.label}><dt>{item.label}</dt><dd>{item.value}</dd></div>)}</dl>}
      {clients.length > 0 && <ul className="client-logos" aria-label="Clients">{clients.map(item => <li key={item.name}><img src={item.logo} alt={item.name} height={36} loading="lazy" /></li>)}</ul>}
      {testimonials.length > 0 && <div className="testimonials">{testimonials.map(item => <figure key={item.name}><blockquote>“{item.quote}”</blockquote><figcaption><strong>{item.name}</strong>, {item.role}</figcaption></figure>)}</div>}
      <ul className="commitments">{commitments.map(item => <li key={item}><ShieldCheck size={18} aria-hidden="true" />{item}</li>)}</ul>
    </section>
  );
}
