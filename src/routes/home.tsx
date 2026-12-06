import type { Route } from './+types/home';
import { Contact } from '@/components/home/contact';
import { Hero } from '@/components/home/hero';
import { Industries } from '@/components/home/industries';
import { Process } from '@/components/home/process';
import { Services } from '@/components/home/services';
import { WhatsappDemo } from '@/components/home/whatsapp-demo';
import { Work } from '@/components/home/work';
import { Faq } from '@/components/shared/faq';
import { site } from '@/constants/site';
import { faqs } from '@/data/faq';
import { services } from '@/data/services';
import { seo, siteOriginFrom } from '@/lib/seo';

export function meta({ matches, location }: Route.MetaArgs) {
  const origin = siteOriginFrom(matches);
  const description = 'Websites, mobile apps, web apps, AI and WhatsApp integration and ad clips for small businesses in Canada and the United States.';

  return seo({ matches, location }, {
    title: 'Trachea — Websites, Apps & AI for Small Businesses',
    description,
    image: site.shareImage,
    jsonLd: [
      { '@context': 'https://schema.org', '@type': 'WebSite', name: site.name, url: origin },
      { '@context': 'https://schema.org', '@type': 'ProfessionalService', '@id': `${origin}/#business`, name: site.name, url: origin, logo: `${origin}/favicon.png`, image: `${origin}${site.shareImage}`, description, email: site.email, telephone: site.whatsapp, areaServed: [{ '@type': 'Country', name: 'Canada' }, { '@type': 'Country', name: 'United States' }], knowsAbout: services.map(item => item.name), contactPoint: { '@type': 'ContactPoint', contactType: 'sales', telephone: site.whatsapp, email: site.email, availableLanguage: 'English' } },
      { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(item => ({ '@type': 'Question', name: item.question, acceptedAnswer: { '@type': 'Answer', text: item.answer } })) },
    ],
  });
}

export default function HomePage() {
  return <main><Hero /><Services /><Industries /><WhatsappDemo /><Work /><Process /><Faq /><Contact /></main>;
}
