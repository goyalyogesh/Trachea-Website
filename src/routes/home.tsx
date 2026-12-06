import type { Route } from './+types/home';
import { Audiences } from '@/components/home/audiences';
import { Contact } from '@/components/home/contact';
import { Enterprise } from '@/components/home/enterprise';
import { Hero } from '@/components/home/hero';
import { Industries } from '@/components/home/industries';
import { Process } from '@/components/home/process';
import { Services } from '@/components/home/services';
import { Trust } from '@/components/home/trust';
import { WhatsappDemo } from '@/components/home/whatsapp-demo';
import { Work } from '@/components/home/work';
import { Faq } from '@/components/shared/faq';
import { site } from '@/constants/site';
import { faqs } from '@/data/faq';
import { services } from '@/data/services';
import { seo, siteOriginFrom } from '@/lib/seo';

export function meta({ matches, location }: Route.MetaArgs) {
  const origin = siteOriginFrom(matches);
  const description = 'Websites, mobile and web apps, AI integration, RAG knowledge assistants and custom enterprise software for startups, small businesses and enterprises in Canada and the US.';

  return seo({ matches, location }, {
    title: 'Trachea — Websites, Apps, AI & RAG for Every Business Size',
    description,
    image: site.shareImage,
    jsonLd: [
      { '@context': 'https://schema.org', '@type': 'WebSite', name: site.name, url: origin },
      { '@context': 'https://schema.org', '@type': 'ProfessionalService', '@id': `${origin}/#business`, name: site.name, url: origin, logo: `${origin}/favicon.png`, image: `${origin}${site.shareImage}`, description, email: site.email, telephone: site.whatsapp, areaServed: [{ '@type': 'Country', name: 'Canada' }, { '@type': 'Country', name: 'United States' }], knowsAbout: [...services.map(item => item.name), 'Retrieval-augmented generation', 'Enterprise software development', 'AI integration'], audience: { '@type': 'BusinessAudience', name: 'Startups, small and medium businesses and enterprises' }, contactPoint: { '@type': 'ContactPoint', contactType: 'sales', telephone: site.whatsapp, email: site.email, availableLanguage: 'English' } },
      { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(item => ({ '@type': 'Question', name: item.question, acceptedAnswer: { '@type': 'Answer', text: item.answer } })) },
    ],
  });
}

export default function HomePage() {
  return <main><Hero /><Trust /><Audiences /><Services /><Enterprise /><Industries /><WhatsappDemo /><Work /><Process /><Faq /><Contact /></main>;
}
