import type { Route } from './+types/home';
import { seo, siteOriginFrom } from '@/lib/seo';
import { site } from '@/constants/site';
import { Hero } from '@/components/home/hero';
import { Services } from '@/components/home/services';
import { AiSolutions } from '@/components/home/ai-solutions';
import { Process } from '@/components/home/process';
import { Contact } from '@/components/home/contact';

export function meta({ matches, location }: Route.MetaArgs) {
  const origin = siteOriginFrom(matches);
  return seo({ matches, location }, {
    title: 'Trachea — Websites, Apps & AI-Powered Solutions',
    description: 'Trachea turns ambitious ideas into websites, custom applications, and practical AI-powered solutions. A software consulting partner for your next build.',
    image: site.shareImage,
    jsonLd: [
      { '@context': 'https://schema.org', '@type': 'WebSite', name: 'Trachea', url: origin },
      { '@context': 'https://schema.org', '@type': 'Organization', name: 'Trachea', url: origin, description: 'Software consulting for websites, custom applications, and AI-powered business solutions.' },
    ],
  });
}

export default function HomePage() {
  return <main><Hero /><Services /><AiSolutions /><Process /><Contact /></main>;
}
