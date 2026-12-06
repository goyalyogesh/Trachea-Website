import { ArrowRight, ChevronRight } from 'lucide-react';
import { Link } from 'react-router';
import { enterpriseCapabilities, enterpriseFlow, engagementModels } from '@/data/enterprise';
import { BookCall } from '@/components/shared/book-call';
import { track } from '@/lib/analytics';

export function Enterprise() {
  return (
    <section className="section enterprise" id="enterprise" aria-labelledby="enterprise-title">
      <div className="section-heading">
        <h2 id="enterprise-title">Built for enterprise requirements</h2>
        <p>Larger projects come with bigger questions about security, integration and support. We plan for them from the start.</p>
      </div>
      <ul className="capability-grid">
        {enterpriseCapabilities.map(({ icon: Icon, title, text }) => (
          <li key={title}><span className="badge cobalt"><Icon size={24} aria-hidden="true" /></span><h3>{title}</h3><p>{text}</p></li>
        ))}
      </ul>
      <h3 className="subheading">How we work together</h3>
      <ol className="enterprise-flow">{enterpriseFlow.map((step, index) => <li key={step}><b>{index + 1}</b>{step}{index < enterpriseFlow.length - 1 && <ChevronRight size={16} aria-hidden="true" />}</li>)}</ol>
      <div className="engagement-grid">
        {engagementModels.map(({ icon: Icon, title, text }) => (
          <article key={title}><Icon size={26} aria-hidden="true" /><h3>{title}</h3><p>{text}</p></article>
        ))}
      </div>
      <div className="enterprise-cta">
        <Link className="button primary" to="/?enquiry=Enterprise%20consultation#contact" onClick={() => track('click_enterprise_cta', { place: 'enterprise_section' })}>Book an enterprise consultation <ArrowRight size={18} /></Link>
        <BookCall place="enterprise_section" />
      </div>
    </section>
  );
}
