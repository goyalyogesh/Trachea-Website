import { ArrowUpRight, Check } from 'lucide-react';
import { data, Link } from 'react-router';
import type { Route } from './+types/service';
import { AiSolutions } from '@/components/home/ai-solutions';
import { Contact } from '@/components/home/contact';
import { ServiceArt } from '@/components/shared/service-art';
import { ServiceIcon } from '@/components/shared/service-icon';
import { site } from '@/constants/site';
import { findService, services } from '@/data/services';
import { seo, siteOriginFrom } from '@/lib/seo';

export function loader({ params }: Route.LoaderArgs) {
  if (!findService(params.slug)) {
    throw data(null, { status: 404 });
  }

  return null;
}

export function meta({ matches, location, params }: Route.MetaArgs) {
  const service = findService(params.slug);

  if (!service) {
    return [{ title: 'Page not found — Trachea' }, { name: 'robots', content: 'noindex' }];
  }

  return seo({ matches, location }, {
    title: service.seoTitle ?? `${service.name} — Trachea`,
    description: `${service.summary} ${service.seoPhrase ? `${service.seoPhrase.charAt(0).toUpperCase()}${service.seoPhrase.slice(1)} in ${site.area}.` : `Serving businesses of every size in ${site.area}.`}`,
    image: site.shareImage,
    jsonLd: [
      { '@context': 'https://schema.org', '@type': 'Service', name: service.name, serviceType: service.name, description: `${service.summary} ${service.intro}`, url: `${siteOriginFrom(matches)}/services/${service.slug}`, audience: { '@type': 'BusinessAudience', name: 'Small businesses and enterprises' }, provider: { '@id': `${siteOriginFrom(matches)}/#business`, '@type': 'ProfessionalService', name: site.name }, areaServed: [{ '@type': 'Country', name: 'Canada' }, { '@type': 'Country', name: 'United States' }] },
      { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: siteOriginFrom(matches) + '/' }, { '@type': 'ListItem', position: 2, name: service.name, item: `${siteOriginFrom(matches)}/services/${service.slug}` }] },
    ],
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
          <p className="example"><strong>Small business example:</strong> {service.example}</p>
          {service.enterpriseExample && <p className="example"><strong>Enterprise example:</strong> {service.enterpriseExample}</p>}
        </div>
      </section>
      {['ai', 'rag', 'agents'].includes(service.icon) && <AiSolutions />}
      <nav className="section other-services" aria-label="Other services">
        <h2>Other services</h2>
        <div>{services.filter(item => item !== service).map(item => <Link key={item.slug} to={`/services/${item.slug}`}>{item.name}<ArrowUpRight size={15} /></Link>)}</div>
      </nav>
      <Contact service={service.name} />
    </main>
  );
}
