import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useDisclosure } from '@/hooks/use-disclosure';

export function SiteHeader() {
  const menu = useDisclosure();
  return (
    <header className="site-header">
      <a className="brand" href="/" aria-label="Trachea home"><span className="brand-mark" aria-hidden="true"><i /><i /><i /></span>trachea<span className="brand-dot">.</span></a>
      <nav className="desktop-nav" aria-label="Main navigation"><a href="#services">What we do</a><a href="#ai">AI solutions</a><a href="#process">Our approach</a></nav>
      <a className="header-cta" href="#contact">Let’s talk <ArrowUpRight size={16} /></a>
      <button className="menu-toggle" {...menu.triggerProps} aria-label={menu.isOpen ? 'Close menu' : 'Open menu'}>{menu.isOpen ? <X /> : <Menu />}</button>
      {menu.isOpen && <nav className="mobile-nav" {...menu.panelProps} aria-label="Mobile navigation"><a onClick={menu.close} href="#services">What we do</a><a onClick={menu.close} href="#ai">AI solutions</a><a onClick={menu.close} href="#process">Our approach</a><a onClick={menu.close} href="#contact">Let’s talk <ArrowUpRight size={18} /></a></nav>}
    </header>
  );
}
