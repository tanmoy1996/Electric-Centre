import { PageHero } from '@/components/ui/PageHero';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Seo } from '@/components/seo/Seo';
import { stats, siteConfig, whyChooseUs } from '@/data/site';
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';
import { localBusinessSchema } from '@/lib/schema';

export function AboutPage() {
  return (
    <>
      <Seo
        title="About"
        description="Learn about Electric Center, a government licensed electrical contractor founded in 1989 by Tapan Kumar Barash."
        path="/about"
        schema={localBusinessSchema()}
      />
      <PageHero
        eyebrow="About Electric Center"
        title="A legacy of electrical contracting built on trust, continuity, and responsible execution."
        description="Founded in 1989 by Tapan Kumar Barash, Electric Center has grown through reputation, discipline, and dependable service for demanding project environments."
      />
      <section className="section-space">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <SectionHeading
              eyebrow="Our Story"
              title="From Kolkata roots to multi-state project delivery."
              description="A long-standing contractor trusted for disciplined execution across institutional and infrastructure environments."
            />
            <div className="mt-8 overflow-hidden rounded-[28px] border border-line">
              <img
                src="/images/site-team.png"
                alt="Electrical contracting team reviewing plans on site"
                className="h-[280px] w-full object-cover"
              />
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {stats.map((stat) => (
                <AnimatedCounter key={stat.label} {...stat} />
              ))}
            </div>
          </div>
          <div className="card-panel bg-gradient-to-br from-panel to-midnight p-8 text-white sm:p-10">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-gold">Company Snapshot</p>
            <div className="mt-6 space-y-5">
              <div>
                <div className="text-sm uppercase tracking-[0.18em] text-white/55">Founder</div>
                <div className="mt-1 text-xl font-semibold text-white">{siteConfig.founder}</div>
              </div>
              <div>
                <div className="text-sm uppercase tracking-[0.18em] text-white/55">Founded</div>
                <div className="mt-1 text-xl font-semibold text-white">{siteConfig.founded}</div>
              </div>
              <div>
                <div className="text-sm uppercase tracking-[0.18em] text-white/55">Business Type</div>
                <div className="mt-1 text-xl font-semibold text-white">Government Licensed Electrical Contractor</div>
              </div>
              <div>
                <div className="text-sm uppercase tracking-[0.18em] text-white/55">Service Footprint</div>
                <div className="mt-1 text-xl font-semibold text-white">{siteConfig.serviceAreas.join(', ')}</div>
              </div>
              <div>
                <div className="text-sm uppercase tracking-[0.18em] text-white/55">GSTIN</div>
                <div className="mt-1 text-xl font-semibold text-white">{siteConfig.gstin}</div>
              </div>
              <div>
                <div className="text-sm uppercase tracking-[0.18em] text-white/55">PAN</div>
                <div className="mt-1 text-xl font-semibold text-white">{siteConfig.pan}</div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="section-space bg-[#081321]">
        <div className="container-shell">
          <SectionHeading
            eyebrow="What Sets Us Apart"
            title="Practical strengths shaped by long-term client trust."
            description="Technical execution paired with clear coordination and accountable site delivery."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {whyChooseUs.map((item) => (
              <div key={item} className="card-panel p-6">
                <p className="text-base text-white">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
