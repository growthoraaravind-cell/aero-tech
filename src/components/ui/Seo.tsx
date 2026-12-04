import { Helmet } from 'react-helmet-async';
import { DEFAULT_OG_IMAGE, ORG_JSON_LD, SITE_NAME, SITE_URL, WEBSITE_JSON_LD, KEYWORDS } from '@/data/seo';
import type { FaqItem } from '@/types';

interface Crumb {
  name: string;
  path: string;
}

interface Props {
  title: string;
  description: string;
  path: string;
  image?: string;
  crumbs?: Crumb[];
  faqs?: FaqItem[];
  /** include Organization + WebSite structured data (Home only) */
  withOrg?: boolean;
  noindex?: boolean;
}

export function Seo({ title, description, path, image = DEFAULT_OG_IMAGE, crumbs, faqs, withOrg = false, noindex = false }: Props) {
  const canonical = `${SITE_URL}${path === '/' ? '' : path}`;
  const breadcrumb = crumbs
    ? {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: crumbs.map((c, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: c.name,
          item: `${SITE_URL}${c.path === '/' ? '' : c.path}`,
        })),
      }
    : null;
  const faq = faqs
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
      }
    : null;

  return (
    <Helmet>
      <html lang="en-IN" />
      <title>{title}</title>
      <meta name="description" content={description} />
      {path === '/' ? <meta name="keywords" content={KEYWORDS.join(', ')} /> : null}
      <link rel="canonical" href={canonical} />
      <meta name="robots" content={noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large'} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={image} />
      <meta property="og:locale" content="en_IN" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      {withOrg ? <script type="application/ld+json">{JSON.stringify(ORG_JSON_LD)}</script> : null}
      {withOrg ? <script type="application/ld+json">{JSON.stringify(WEBSITE_JSON_LD)}</script> : null}
      {breadcrumb ? <script type="application/ld+json">{JSON.stringify(breadcrumb)}</script> : null}
      {faq ? <script type="application/ld+json">{JSON.stringify(faq)}</script> : null}
    </Helmet>
  );
}
