import { Helmet } from 'react-helmet-async';
import { siteConfig } from '@/data/site';

type SeoProps = {
  title: string;
  description: string;
  path?: string;
  image?: string;
  schema?: Record<string, unknown>;
};

export function Seo({ title, description, path = '/', image = '/og-image.svg', schema }: SeoProps) {
  const canonical = `${siteConfig.websiteUrl}${path}`;
  const metaTitle = `${title} | ${siteConfig.company}`;

  return (
    <Helmet>
      <title>{metaTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />
      <meta property="og:title" content={metaTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={`${siteConfig.websiteUrl}${image}`} />
      <meta name="twitter:title" content={metaTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={`${siteConfig.websiteUrl}${image}`} />
      {schema ? <script type="application/ld+json">{JSON.stringify(schema)}</script> : null}
    </Helmet>
  );
}
