import { faqs, siteConfig } from '@/data/site';

export function localBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Electrician',
    name: siteConfig.company,
    description: siteConfig.tagline,
    foundingDate: siteConfig.founded,
    founder: {
      '@type': 'Person',
      name: siteConfig.founder,
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: '13B, Dhirendranath Ghosh Road',
      addressLocality: 'Kolkata',
      postalCode: '700025',
      addressRegion: 'West Bengal',
      addressCountry: 'IN',
    },
    telephone: siteConfig.phone,
    email: siteConfig.email,
    vatID: siteConfig.gstin,
    taxID: siteConfig.pan,
    areaServed: siteConfig.serviceAreas,
    url: siteConfig.websiteUrl,
  };
}

export function faqSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}
