import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { site } from '@/constants/site';

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-topline"><span className="eyebrow"><span className="status-dot" /> SOFTWARE CONSULTING. HUMAN AMBITION.</span><span className="hero-coordinate">STRATEGY → ENGINEERING → IMPACT</span></div>
      <div className="hero-copy"><h1 id="hero-title">Your next big idea.<br />Our next <em>build.</em></h1><div className="hero-bottom"><p>We turn ambitious ideas into websites, applications,<br className="desktop-break" /> and AI-powered solutions. Built for your business.<br className="desktop-break" /> Engineered for what’s next.</p><a className="button primary" href="#contact">Build with Trachea <ArrowUpRight size={19} /></a></div></div>
      <div className="hero-exhibit"><img src={site.image} srcSet="/images/hero-375.webp 375w, /images/hero-768.webp 768w, /images/hero-1024.webp 1024w, /images/hero-1344.webp 1344w" sizes="(min-width: 1440px) 1344px, 96vw" alt="Interconnected optical glass blocks illuminated by electric blue lines, representing connected software systems" width={1344} height={768} fetchPriority="high" /><div className="exhibit-shade" /><span className="exhibit-label">FIG. 01 / IDEAS, CONNECTED.</span><span className="exhibit-corner corner-one" /><span className="exhibit-corner corner-two" /><span className="exhibit-tag">HUMAN VISION.<br /><strong>DIGITAL POSSIBILITIES.</strong></span><a href="#services" className="explore-link">Explore our capabilities <ArrowDown size={16} /></a></div>
      <div className="capability-strip"><span>FROM FIRST IDEA TO WHAT’S NEXT</span><div><span>Web experiences</span><b>+</b><span>Custom applications</span><b>+</b><span>Intelligent solutions</span></div></div>
    </section>
  );
}
