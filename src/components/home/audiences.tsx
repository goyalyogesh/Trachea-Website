import { ArrowRight, Check } from 'lucide-react';
import { Link } from 'react-router';
import { audiences } from '@/data/enterprise';
import { track } from '@/lib/analytics';

export function Audiences() {
  return (
    <section className="section audiences" aria-labelledby="audiences-title">
      <div className="section-heading">
        <h2 id="audiences-title">One team, whatever your size</h2>
        <p>Small businesses get speed and clear pricing. Larger organisations get scale, security and integration. Same people, same care.</p>
      </div>
      <div className="audience-grid">
        {audiences.map(item => (
          <article key={item.id} className={`audience ${item.tone}`}>
            <h3>{item.label}</h3>
            <p className="audience-title">{item.title}</p>
            <ul>{item.points.map(point => <li key={point}><Check size={17} aria-hidden="true" />{point}</li>)}</ul>
            <Link className="button audience-cta" to={item.href} onClick={() => track('click_audience_cta', { audience: item.id })}>{item.cta} <ArrowRight size={18} /></Link>
          </article>
        ))}
      </div>
    </section>
  );
}
