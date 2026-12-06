import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router';
import type { Route } from './+types/blog';
import { posts } from '@/data/blog';
import { seo, siteOriginFrom } from '@/lib/seo';
import { site } from '@/constants/site';

export function meta({ matches, location }: Route.MetaArgs) {
  return seo({ matches, location }, {
    title: 'Insights on AI, RAG and software — Trachea',
    description: 'Practical guides on RAG, AI for small business and choosing a software partner, from the Trachea team.',
    image: site.shareImage,
    jsonLd: { '@context': 'https://schema.org', '@type': 'Blog', name: 'Trachea insights', url: `${siteOriginFrom(matches)}/blog` },
  });
}

export default function BlogPage() {
  return (
    <main className="section blog">
      <div className="section-heading">
        <h1>Insights</h1>
        <p>Practical guides on AI, RAG and software, written for business owners and teams.</p>
      </div>
      <ul className="post-list">
        {posts.map(post => (
          <li key={post.slug}>
            <Link to={`/blog/${post.slug}`}>
              <span className="work-tag">{post.tag}</span>
              <h2>{post.title}</h2>
              <p>{post.description}</p>
              <small>{new Date(post.published).toLocaleDateString('en-CA', { dateStyle: 'long', timeZone: 'UTC' })} · {post.readMinutes} min read</small>
              <span className="service-more">Read article <ArrowUpRight size={16} /></span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
