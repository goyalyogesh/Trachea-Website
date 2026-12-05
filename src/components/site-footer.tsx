import { ArrowUpRight } from 'lucide-react';
import { site } from '@/constants/site';

export function SiteFooter() {
  return <footer className="site-footer"><div className="footer-top"><a href="/" className="brand">trachea<span className="brand-dot">.</span></a><p>Thoughtfully designed.<br />Purposefully engineered.</p><nav aria-label="Footer navigation"><a href="#services">What we do</a><a href="#ai">AI solutions</a><a href="#process">Our approach</a><a href={`mailto:${site.email}`}>Get in touch <ArrowUpRight size={14} /></a></nav></div><div className="footer-bottom"><span>© 2026 Trachea. All rights reserved.</span><span className="mono">SOFTWARE FOR WHAT’S NEXT.</span><a href="#hero-title">Back to top ↑</a></div></footer>;
}
