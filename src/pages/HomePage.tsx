import {
  AboutOverviewSection,
  CertificationsSection,
  ClientLogosSection,
  ContactSection,
  CoverageSection,
  CtaBanner,
  FaqSection,
  HeroSection,
  ProjectShowcaseSection,
  SafetyComplianceSection,
  ServicesSection,
  TestimonialsSection,
  WhyChooseUsSection,
} from '@/components/sections/HomeSections';
import { Seo } from '@/components/seo/Seo';
import { faqSchema, localBusinessSchema } from '@/lib/schema';

export function HomePage() {
  return (
    <>
      <Seo
        title="Government Licensed Electrical Contractor"
        description="Electric Center delivers trusted electrical contracting services across Eastern India, including HT and LT systems, panel design, planning, installation, and maintenance."
        path="/"
        schema={{
          '@context': 'https://schema.org',
          '@graph': [localBusinessSchema(), faqSchema()],
        }}
      />
      <HeroSection />
      <ClientLogosSection />
      <AboutOverviewSection />
      <ServicesSection />
      <WhyChooseUsSection />
      <SafetyComplianceSection />
      <ProjectShowcaseSection />
      <CertificationsSection />
      <CoverageSection />
      <TestimonialsSection />
      <FaqSection />
      <ContactSection />
      <CtaBanner />
    </>
  );
}
