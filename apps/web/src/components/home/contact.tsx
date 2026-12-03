import { ArrowUpRight } from 'lucide-react';
import { site } from '@/constants/site';

export function Contact() {
  return <section className="contact-section" id="contact"><span className="edge-label">04 / YOUR NEXT CHAPTER</span><div><span className="eyebrow">LET’S MAKE SOMETHING THAT MATTERS</span><h2>Have an idea?<br />Let’s <em>build on it.</em></h2><p>A new website, a custom app, or a smarter way to work.<br />Tell us what you have in mind.</p><a className="button contact-button" href={`mailto:${site.email}?subject=Let%E2%80%99s%20build%20with%20Trachea`}>Start a conversation <ArrowUpRight size={22} /></a></div><div className="contact-aside"><span className="contact-graphic" aria-hidden="true"><ArrowUpRight strokeWidth={0.8} /></span><span className="mono">NO PERFECT BRIEF REQUIRED.</span><a href={`mailto:${site.email}`}>{site.email} <ArrowUpRight size={16} /></a></div></section>;
}
