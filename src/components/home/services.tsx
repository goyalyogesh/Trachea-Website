import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router';
import { ServiceArt } from '@/components/shared/service-art';
import { ServiceIcon } from '@/components/shared/service-icon';
import { services } from '@/data/services';

export function Services() {
  return (
    <section className="section services" id="services">
      <div className="section-heading">
        <h2>Everything your business needs, in one place</h2>
        <p>Pick a service to see what is included.</p>
      </div>
      <div className="service-grid">
        {services.map(service => (
          <Link to={`/services/${service.slug}`} className={`service-card tone-${service.icon}`} key={service.slug}>
            <span className="service-icon"><ServiceIcon name={service.icon} size={26} /></span>
            <h3>{service.name}</h3>
            <p>{service.summary}</p>
            <ServiceArt name={service.icon} />
            <span className="service-more">See what’s included <ArrowRight size={17} /></span>
          </Link>
        ))}
      </div>
    </section>
  );
}
