import { ArrowUpRight, Gavel, Newspaper } from 'lucide-react';
import { scenarios } from '@/data/enterprise';

export function Work() {
  return (
    <section className="section" id="work">
      <div className="section-heading">
        <h2>Recent work</h2>
        <p>Recent projects, and the kind of work we do for larger teams.</p>
      </div>
      <article className="work-card">
        <div className="work-copy">
          <span className="work-tag"><Gavel size={16} aria-hidden="true" /> Law office in Brampton, Ontario</span>
          <h3>RSA LAW</h3>
          <p>A website for a criminal, real estate and immigration law practice with notary services.</p>
          <ul>
            <li>Pages for each practice area, with common questions</li>
            <li>Appointment request and enquiry forms</li>
            <li>Call and WhatsApp buttons</li>
            <li>Articles the firm can publish itself</li>
            <li>Search engine setup</li>
          </ul>
          <a className="text-link" href="https://rsalaw.ca" target="_blank" rel="noreferrer">Visit rsalaw.ca<ArrowUpRight size={18} /></a>
        </div>
        <a className="work-shot" href="https://rsalaw.ca" target="_blank" rel="noreferrer" aria-label="Open the RSA LAW website">
          <span className="shot-bar" aria-hidden="true"><i /><i /><i /><b>rsalaw.ca</b></span>
          <img src="/images/work/rsalaw.webp" width={1100} height={688} loading="lazy" alt="Home page of the RSA LAW website: a law office in Brampton with call and appointment buttons" />
        </a>
      </article>
      <article className="work-card work-card-second">
        <div className="work-copy">
          <span className="work-tag"><Newspaper size={16} aria-hidden="true" /> AI news publication for Canadians</span>
          <h3>AI Face</h3>
          <p>A news and learning site that explains AI in plain language for Canadian readers.</p>
          <ul>
            <li>Short news summaries, each linked to its original source</li>
            <li>A "why it matters to you" note on every story</li>
            <li>Canada section, upcoming events, guides and tools</li>
            <li>A fact-check page for claims about AI</li>
            <li>Privacy policy and cookie consent</li>
          </ul>
          <a className="text-link" href="https://aiface.ca" target="_blank" rel="noreferrer">Visit aiface.ca<ArrowUpRight size={18} /></a>
        </div>
        <a className="work-shot" href="https://aiface.ca" target="_blank" rel="noreferrer" aria-label="Open the AI Face website">
          <span className="shot-bar" aria-hidden="true"><i /><i /><i /><b>aiface.ca</b></span>
          <img src="/images/work/aiface.webp" width={1100} height={688} loading="lazy" alt="Home page of AI Face: AI news explained in plain language for Canadians" />
        </a>
      </article>
      <div className="scenarios">
        <h3 className="subheading">What we build for larger teams</h3>
        <p className="scenarios-note">Illustrative scenarios, not client results. Enterprise work is usually under NDA, so we share details in a conversation.</p>
        <div>
          {scenarios.map(item => <article key={item.title}><span className="work-tag">{item.tag}</span><h4>{item.title}</h4><p>{item.text}</p></article>)}
        </div>
      </div>
    </section>
  );
}
