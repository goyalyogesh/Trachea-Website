import { process } from '@/data/services';

export function Process() {
  return <section className="section process-section" id="process"><span className="edge-label">03 / THE WAY WE BUILD</span><div className="process-intro"><span className="eyebrow">OUR APPROACH</span><h2>A partner.<br />Not just<br /><em>a provider.</em></h2><p>Good software starts with a good conversation. We stay close to your business, keep the process transparent, and make every decision with purpose.</p><div className="process-signature"><span className="status-dot" /><span>YOUR AMBITION. OUR SHARED MISSION.</span></div></div><div className="process-list">{process.map(step => <article className="process-step" key={step.number}><span className="step-number">{step.number}</span><div><span className="eyebrow">{step.label}</span><h3>{step.title}</h3><p>{step.description}</p></div></article>)}</div></section>;
}
