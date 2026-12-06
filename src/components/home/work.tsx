import { ArrowUpRight, Gavel } from 'lucide-react';

export function Work() {
  return (
    <section className="section" id="work">
      <div className="section-heading">
        <h2>Recent work</h2>
        <p>More projects will be added here.</p>
      </div>
      <article className="work-card">
        <div>
          <span className="work-tag"><Gavel size={16} aria-hidden="true" /> Law office in Brampton, Ontario</span>
          <h3>RSA LAW</h3>
          <p>A website for a criminal, real estate and immigration law practice with notary services.</p>
          <a className="text-link" href="https://rsalaw.ca" target="_blank" rel="noreferrer">Visit rsalaw.ca<ArrowUpRight size={18} /></a>
        </div>
        <ul>
          <li>Pages for each practice area, with common questions</li>
          <li>Appointment request and enquiry forms</li>
          <li>Call and WhatsApp buttons</li>
          <li>Articles the firm can publish itself</li>
          <li>Search engine setup</li>
        </ul>
      </article>
    </section>
  );
}
