import { ArrowUpRight, Menu, X } from 'lucide-react';
import { Link } from 'react-router';
import { site } from '@/constants/site';
import { telHref } from '@/lib/contact-links';
import { useDisclosure } from '@/hooks/use-disclosure';

const links = [
  { to: '/#services', label: 'Services' },
  { to: '/#enterprise', label: 'Enterprise' },
  { to: '/#work', label: 'Our work' },
  { to: '/#process', label: 'Our approach' },
  { to: '/blog', label: 'Insights' },
  { to: '/#faq', label: 'FAQ' },
];

export function SiteHeader() {
  const menu = useDisclosure();

  return (
    <header className="site-header">
      <Link className="brand" to="/" aria-label="Trachea home"><span className="brand-mark" aria-hidden="true"><i /><i /><i /></span>trachea<span className="brand-dot">.</span></Link>
      <nav className="desktop-nav" aria-label="Main navigation">{links.map(link => <Link key={link.to} to={link.to}>{link.label}</Link>)}</nav>
      <Link className="header-cta" to="/#contact">Let’s talk <ArrowUpRight size={16} /></Link>
      <button className="menu-toggle" {...menu.triggerProps} aria-label={menu.isOpen ? 'Close menu' : 'Open menu'}>{menu.isOpen ? <X /> : <Menu />}</button>
      {menu.isOpen && (
        <nav className="mobile-nav" {...menu.panelProps} aria-label="Mobile navigation">
          {links.map(link => <Link key={link.to} to={link.to} onClick={menu.close}>{link.label}</Link>)}
          <a href={telHref(site.phone)}>Call {site.phone}</a>
          <Link to="/#contact" onClick={menu.close}>Let’s talk <ArrowUpRight size={18} /></Link>
        </nav>
      )}
    </header>
  );
}
