import { data, Link } from 'react-router';
import type { Route } from './+types/blog.post';
import { Contact } from '@/components/home/contact';
import { site } from '@/constants/site';
import { findPost, posts } from '@/data/blog';
import { seo, siteOriginFrom } from '@/lib/seo';

export function loader({ params }: Route.LoaderArgs) {
  if (!findPost(params.slug)) {
    throw data(null, { status: 404 });
  }

  return null;
}

export function meta({ matches, location, params }: Route.MetaArgs) {
  const post = findPost(params.slug);

  if (!post) {
    return [{ title: 'Page not found — Trachea' }, { name: 'robots', content: 'noindex' }];
  }

  const origin = siteOriginFrom(matches);

  return seo({ matches, location }, {
    title: `${post.title} — Trachea`,
    description: post.description,
    image: site.shareImage,
    type: 'article',
    jsonLd: [
      { '@context': 'https://schema.org', '@type': 'BlogPosting', headline: post.title, description: post.description, datePublished: post.published, dateModified: post.published, mainEntityOfPage: `${origin}/blog/${post.slug}`, image: `${origin}${site.shareImage}`, author: { '@type': 'Organization', name: site.name, url: origin }, publisher: { '@type': 'Organization', name: site.name, url: origin } },
      { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` }, { '@type': 'ListItem', position: 2, name: 'Insights', item: `${origin}/blog` }, { '@type': 'ListItem', position: 3, name: post.title, item: `${origin}/blog/${post.slug}` }] },
    ],
  });
}

export default function BlogPostPage({ params }: Route.ComponentProps) {
  const post = findPost(params.slug)!;
  const more = posts.filter(item => item !== post);

  return (
    <>
      <article className="section legal article">
        <Link to="/blog" className="back-link">All insights</Link>
        <span className="work-tag">{post.tag}</span>
        <h1>{post.title}</h1>
        <p className="article-meta">{new Date(post.published).toLocaleDateString('en-CA', { dateStyle: 'long', timeZone: 'UTC' })} · {post.readMinutes} min read</p>
        <p className="article-intro">{post.intro}</p>
        {post.sections.map(section => (
          <section key={section.heading}>
            <h2>{section.heading}</h2>
            {section.paragraphs?.map(text => <p key={text}>{text}</p>)}
            {section.bullets && <ul>{section.bullets.map(text => <li key={text}>{text}</li>)}</ul>}
          </section>
        ))}
        <nav className="article-more" aria-label="More articles">
          <h2>Keep reading</h2>
          <ul>{more.map(item => <li key={item.slug}><Link to={`/blog/${item.slug}`}>{item.title}</Link></li>)}</ul>
        </nav>
      </article>
      <Contact />
    </>
  );
}
