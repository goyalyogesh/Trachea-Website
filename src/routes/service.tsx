import { ArrowUpRight, Check } from 'lucide-react';
import { data, Link } from 'react-router';
import type { Route } from './+types/service';
import { AiSolutions } from '@/components/home/ai-solutions';
import { Contact } from '@/components/home/contact';
import { ServiceArt } from '@/components/shared/service-art';
import { ServiceIcon } from '@/components/shared/service-icon';
import { site } from '@/constants/site';
import { findService, services } from '@/data/services';
import { seo } from '@/lib/seo';

export function loader({ params }: Route.LoaderArgs) {
  if (!findService(params.slug)) {
    throw data(null, { status: 404 });
  }

  return null;
}

export function meta({ matches, location, params }: Route.MetaArgs) {
  const service = findService(params.slug);

  if (!service) {
    return [{ title: 'Page not found — Trachea' }];
  }

  return seo({ matches, location }, {
    title: `${service.name} for small businesses — Trachea`,
    description: `${service.summary} Serving ${site.area}.`,
    image: site.shareImage,
    jsonLd: { '@context': 'https://schema.org', '@type': 'Service', name: service.name, description: service.summary, provider: { '@type': 'Organization', name: site.name }, areaServed: ['CA', 'US'] },
  });
}

export default function ServicePage({ params }: Route.ComponentProps) {
  const service = findService(params.slug)!;

  return (
    <main>
      <section className={`section page-hero tone-${service.icon}`}>
        <div className="page-hero-copy">
        <Link to="/#services" className="back-link">All services</Link>
        <span className="service-icon"><ServiceIcon name={service.icon} size={30} /></span>
        <h1>{service.headline}</h1>
        <p>{service.summary} {service.intro}</p>
        <a className="button primary" href="#contact">Ask about {service.name.toLowerCase().replace('whatsapp', 'WhatsApp').replace('ai ', 'AI ')} <ArrowUpRight size={19} /></a>
        </div>
        <ServiceArt name={service.icon} />
      </section>
      <section className="section page-columns">
        <div>
          <h2>Sound familiar?</h2>
          <ul className="check-list">{service.problems.map(item => <li key={item}><Check size={17} aria-hidden="true" />{item}</li>)}</ul>
        </div>
        <div>
          <h2>What’s included</h2>
          <ul className="check-list">{service.included.map(item => <li key={item}><Check size={17} aria-hidden="true" />{item}</li>)}</ul>
          <p className="example"><strong>For example:</strong> {service.example}</p>
        </div>
      </section>
      {service.icon === 'ai' && <AiSolutions />}
      <nav className="section other-services" aria-label="Other services">
        <h2>Other services</h2>
        <div>{services.filter(item => item !== service).map(item => <Link key={item.slug} to={`/services/${item.slug}`}>{item.name}<ArrowUpRight size={15} /></Link>)}</div>
      </nav>
      <Contact service={service.name} />
    </main>
  );
}
