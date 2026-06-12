import { motion } from 'framer-motion';
import { Seo } from '@/components/seo/Seo';
import { PageHero } from '@/components/ui/PageHero';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { services } from '@/data/site';

export function ServicesPage() {
  return (
    <>
      <Seo
        title="Services"
        description="Explore Electric Center’s services, including high tension systems, low tension systems, panel engineering, installation, planning, and maintenance."
        path="/services"
      />
      <PageHero
        eyebrow="Services"
        title="Electrical contracting services designed to support infrastructure from concept to continuity."
        description="Electric Center delivers structured electrical services that cover design support, installations, upgrades, maintenance, and execution management."
        primaryCta={{ label: 'Request a Consultation', to: '/contact' }}
      />
      <section className="section-space">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Capabilities"
            title="A comprehensive service portfolio for institutional and infrastructure projects."
            description="Focused delivery across planning, systems, installation, and ongoing support."
          />
          <div className="mt-8 overflow-hidden rounded-[32px] border border-line">
            <img
              src="/images/panel-detail.png"
              alt="Detailed engineered electrical panel installation"
              className="h-[300px] w-full object-cover"
            />
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.article
                  key={service.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ delay: index * 0.05 }}
                  className="card-panel p-7"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-gold/20 bg-carbon text-2xl text-gold">
                    <Icon />
                  </div>
                  <h2 className="mt-5 text-2xl font-semibold">{service.title}</h2>
                  <p className="mt-4 text-sm">{service.description}</p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
