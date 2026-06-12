import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { FaArrowRight, FaCircleCheck, FaLocationDot, FaShieldHalved } from 'react-icons/fa6';
import { Link } from 'react-router-dom';
import { LogoMark } from '@/components/brand/LogoMark';
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import {
  certifications,
  clients,
  faqs,
  projects,
  safetyPoints,
  services,
  siteConfig,
  stats,
  testimonials,
  whyChooseUs,
} from '@/data/site';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-line bg-carbon pb-16 pt-14 text-white sm:pb-20 sm:pt-16">
      <div className="absolute inset-0 bg-halo" />
      <div className="absolute inset-0 bg-gridline opacity-60" />
      <div className="absolute inset-y-0 right-0 hidden w-[42%] bg-gradient-to-l from-gold/12 to-transparent lg:block" />
      <div className="container-shell relative z-10 grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="eyebrow">Since 1989</div>
          <h1 className="mt-6 max-w-3xl text-4xl font-semibold text-white sm:text-5xl lg:text-6xl">
            Power systems expertise built for critical infrastructure and trusted institutions.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-white/80">
            Government licensed electrical contracting for public, diplomatic, industrial, and commercial infrastructure projects across Eastern India.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Button to="/contact">Start Your Project</Button>
            <Button to="/projects" variant="ghost">
              View Recent Work
            </Button>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-4 text-sm text-white/70">
            <span className="inline-flex items-center gap-2">
              <FaShieldHalved className="text-gold" /> Government Licensed Contractor
            </span>
            <span className="inline-flex items-center gap-2">
              <FaLocationDot className="text-gold" /> Kolkata, West Bengal, Odisha, Jharkhand, Bihar, Sikkim
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="relative overflow-hidden rounded-[32px] border border-line shadow-glow"
        >
          <img
            src="/images/hero-control-room.png"
            alt="Electrical engineers reviewing plans inside a modern control room"
            className="h-full min-h-[420px] w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-carbon via-carbon/20 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-7">
            <div className="rounded-[28px] border border-white/10 bg-carbon/82 p-5 backdrop-blur-xl">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.22em] text-mist">Execution Focus</p>
                  <h2 className="mt-2 text-2xl font-semibold text-white">Operational Confidence on Every Site</h2>
                </div>
                <div className="hidden h-14 w-14 items-center justify-center rounded-2xl bg-gold/15 text-gold sm:flex">
                  <LogoMark className="h-9 w-9" />
                </div>
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {[
                  'HT and LT power distribution systems',
                  'Panel engineering and installation delivery',
                  'Maintenance-backed project management',
                  'Trusted by consulates, institutions, and infrastructure clients',
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <FaCircleCheck className="mt-1 text-gold" />
                    <p className="text-sm text-mist">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function ClientLogosSection() {
  return (
    <section className="border-y border-line bg-[#081321] py-8">
      <div className="container-shell">
        <p className="text-center text-xs font-bold uppercase tracking-[0.28em] text-mist">
          Trusted by public institutions, consulates, utilities, and commercial stakeholders
        </p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {clients.slice(0, 8).map((client) => (
            <div key={client} className="rounded-2xl border border-line bg-panel px-4 py-4 text-center text-sm font-semibold text-white">
              {client}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AboutOverviewSection() {
  return (
    <section className="section-space">
      <div className="container-shell grid gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:items-center">
        <div className="relative overflow-hidden rounded-[32px] border border-line shadow-glow">
          <img
            src="/images/site-team.png"
            alt="Electric Center team coordinating work at an infrastructure site"
            className="h-[420px] w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-carbon via-carbon/10 to-transparent" />
          <div className="absolute bottom-5 left-5 right-5 rounded-[24px] border border-white/10 bg-carbon/82 p-5 backdrop-blur-xl sm:max-w-sm">
            <div className="eyebrow">Founded by {siteConfig.founder}</div>
            <h2 className="mt-4 text-2xl font-semibold text-white">35+ years of field-led delivery.</h2>
            <p className="mt-3 text-sm text-white/75">
              Built on disciplined execution, dependable supervision, and trusted long-term client relationships.
            </p>
          </div>
        </div>
        <div>
          <SectionHeading
            eyebrow="About Electric Center"
            title="A contractor built around long-term trust, field discipline, and code-conscious execution."
            description="Serving mission-critical environments across Eastern India since 1989."
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {stats.map((stat) => (
              <AnimatedCounter key={stat.label} {...stat} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function ServicesSection() {
  return (
    <section className="section-space bg-[#081321]">
      <div className="container-shell">
        <SectionHeading
          eyebrow="Core Services"
          title="End-to-end electrical contracting services engineered for reliability and responsible delivery."
          description="From planning to commissioning, one accountable partner across the project lifecycle."
        />
        <div className="mt-8 overflow-hidden rounded-[32px] border border-line">
          <img
            src="/images/panel-detail.png"
            alt="Close-up of engineered electrical panel components"
            className="h-[280px] w-full object-cover"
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
                <h3 className="mt-5 text-2xl font-semibold">{service.title}</h3>
                <p className="mt-4 text-sm">{service.description}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function WhyChooseUsSection() {
  return (
    <section className="section-space">
      <div className="container-shell grid gap-10 lg:grid-cols-[1fr_0.92fr]">
        <div>
          <SectionHeading
            eyebrow="Why Choose Us"
            title="A delivery partner that understands high-accountability environments."
            description="Electric Center brings the professionalism, coordination, and execution focus required by institutional and infrastructure projects."
          />
          <div className="mt-8 space-y-4">
            {whyChooseUs.map((point) => (
              <div key={point} className="card-panel flex items-start gap-4 p-5">
                <FaCircleCheck className="mt-1 text-gold" />
                <p className="text-sm">{point}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="card-panel bg-gradient-to-br from-navy to-[#173965] p-8 text-white sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-gold">Audience Fit</p>
          <h3 className="mt-5 text-3xl font-semibold text-white">Built for the expectations of public, diplomatic, and industrial stakeholders.</h3>
          <div className="mt-8 grid gap-4">
            {[
              'Government organizations',
              'Consulates and diplomatic facilities',
              'Educational institutions',
              'Industrial and commercial infrastructure projects',
            ].map((item) => (
              <div key={item} className="rounded-2xl border border-line bg-carbon/60 px-5 py-4 text-sm text-white/80">
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function SafetyComplianceSection() {
  return (
    <section className="section-space border-y border-line bg-[#081321] text-white">
      <div className="container-shell grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
        <SectionHeading
          eyebrow="Safety & Compliance"
          title="Execution governed by safety awareness, documentation discipline, and operational responsibility."
          description="We approach each project with practical safety planning and delivery rigor suited for regulated and high-visibility environments."
          theme="dark"
        />
        <div className="grid gap-5 md:grid-cols-3">
          {safetyPoints.map((point) => (
            <div key={point} className="rounded-[28px] border border-line bg-panel p-6">
              <FaShieldHalved className="text-3xl text-gold" />
              <p className="mt-5 text-sm text-white/80">{point}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProjectShowcaseSection() {
  const [activeFilter, setActiveFilter] = useState<'All' | typeof projects[number]['category']>('All');

  const categories = useMemo(() => ['All', 'Government', 'Consulate', 'Education', 'Industrial', 'Infrastructure'] as const, []);
  const filtered = activeFilter === 'All' ? projects : projects.filter((project) => project.category === activeFilter);

  return (
    <section className="section-space">
      <div className="container-shell">
        <SectionHeading
          eyebrow="Project Showcase"
          title="Representative work aligned to real-world infrastructure and institutional needs."
          description="A quick look at the sectors and environments we serve."
        />
        <div className="mt-8 overflow-hidden rounded-[32px] border border-line">
          <img
            src="/images/metro-infrastructure.png"
            alt="Completed metro infrastructure environment with integrated electrical systems"
            className="h-[300px] w-full object-cover"
          />
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveFilter(category)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                activeFilter === category ? 'bg-gold text-carbon' : 'bg-panel text-mist'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((project) => (
            <motion.article
              key={project.title}
              layout
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              className="card-panel overflow-hidden"
            >
                <div className="h-48 bg-gradient-to-br from-panel via-navy to-gold/70 p-6">
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.22em] text-white">
                  {project.category}
                </span>
                <h3 className="mt-6 text-2xl font-semibold text-white">{project.title}</h3>
              </div>
              <div className="p-6">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gold">{project.location}</p>
                <p className="mt-4 text-sm">{project.summary}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CertificationsSection() {
  return (
    <section className="section-space bg-[#081321]">
      <div className="container-shell grid gap-10 lg:grid-cols-[1fr_0.95fr]">
        <div>
          <SectionHeading
            eyebrow="Certifications"
            title="Credibility built through licensing, experience, and execution consistency."
            description="Electric Center’s positioning is grounded in long-standing electrical contracting experience and work delivered for demanding client environments."
          />
          <div className="mt-8 space-y-4">
            {certifications.map((item) => (
              <div key={item} className="card-panel flex items-start gap-4 p-5">
                <FaCircleCheck className="mt-1 text-gold" />
                <p className="text-sm">{item}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="card-panel bg-panel p-8 sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-mist">Coverage Areas</p>
          <h3 className="mt-5 text-3xl font-semibold">Project capability across Eastern India.</h3>
          <div className="mt-8 grid grid-cols-2 gap-4">
            {siteConfig.serviceAreas.map((area) => (
              <div key={area} className="rounded-2xl border border-line bg-carbon px-4 py-5 text-center text-sm font-semibold text-white">
                {area}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function TestimonialsSection() {
  return (
    <section className="section-space">
      <div className="container-shell">
        <SectionHeading
          eyebrow="Testimonials"
          title="A reputation shaped by steady execution and professional accountability."
          description="Representative perspectives from the kinds of stakeholders and partners Electric Center supports."
          align="center"
        />
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <div key={testimonial.name} className="card-panel p-7">
              <p className="text-base text-white">“{testimonial.quote}”</p>
              <div className="mt-6">
                <div className="font-semibold text-white">{testimonial.name}</div>
                <div className="text-sm text-mist">{testimonial.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FaqSection() {
  return (
    <section className="section-space bg-[#081321]">
      <div className="container-shell">
        <SectionHeading
          eyebrow="FAQ"
          title="Answers for teams evaluating an electrical contractor for infrastructure work."
          description="A quick overview of how Electric Center operates, who we serve, and how to start a project conversation."
        />
        <div className="mt-10 grid gap-4">
          {faqs.map((item) => (
            <details key={item.question} className="card-panel group p-6">
              <summary className="cursor-pointer list-none text-lg font-semibold text-white">
                {item.question}
              </summary>
              <p className="mt-4 text-sm text-mist">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ContactSection() {
  return (
    <section className="section-space">
      <div className="container-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <SectionHeading
            eyebrow="Contact"
            title="Start a conversation about your next electrical infrastructure requirement."
            description="Share your scope, timeline, and location. We’ll help with the right next step."
          />
          <div className="mt-8 overflow-hidden rounded-[28px] border border-line">
            <img
              src="/images/site-team.png"
              alt="Electric Center team coordinating a live installation project"
              className="h-[260px] w-full object-cover"
            />
          </div>
          <div className="mt-8 space-y-4">
            <div className="card-panel p-5">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-mist">Address</p>
              <p className="mt-2 text-sm">{siteConfig.address}</p>
            </div>
            <div className="card-panel p-5">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-mist">Phone & Email</p>
              <a href={siteConfig.phoneHref} className="mt-2 block text-sm font-semibold text-white">
                {siteConfig.phone}
              </a>
              <a href={`mailto:${siteConfig.email}`} className="mt-1 block text-sm text-white">
                {siteConfig.email}
              </a>
            </div>
          </div>
        </div>
        <div className="card-panel p-6 sm:p-8">
          <form
            name="contact"
            method="POST"
            data-netlify="true"
            netlify-honeypot="bot-field"
            className="grid gap-4"
          >
            <input type="hidden" name="form-name" value="contact" />
            <input type="hidden" name="bot-field" />
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-2 text-sm font-semibold text-white">
                Name
                <input
                  type="text"
                  name="name"
                  required
                  className="input-dark"
                />
              </label>
              <label className="grid gap-2 text-sm font-semibold text-white">
                Phone
                <input
                  type="tel"
                  name="phone"
                  required
                  className="input-dark"
                />
              </label>
            </div>
            <label className="grid gap-2 text-sm font-semibold text-white">
              Email
              <input
                type="email"
                name="email"
                required
                className="input-dark"
              />
            </label>
            <label className="grid gap-2 text-sm font-semibold text-white">
              Organization
              <input type="text" name="organization" className="input-dark" />
            </label>
            <label className="grid gap-2 text-sm font-semibold text-white">
              Project Details
              <textarea
                name="message"
                rows={5}
                required
                className="input-dark"
              />
            </label>
            <button
              type="submit"
              className="inline-flex justify-center rounded-full bg-gold px-6 py-3 text-sm font-bold text-carbon transition hover:bg-[#e1b236]"
            >
              Submit Inquiry
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export function CoverageSection() {
  return (
    <section className="section-space border-y border-line bg-[#081321] text-white">
      <div className="container-shell grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
        <div>
          <SectionHeading
            eyebrow="Coverage Areas"
            title="Supporting electrical projects across Kolkata and the wider Eastern India region."
            description="Whether the requirement is institutional, industrial, or infrastructure-led, Electric Center serves multiple states with dependable field coordination."
            theme="dark"
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          {siteConfig.serviceAreas.map((area) => (
            <div key={area} className="rounded-[24px] border border-line bg-panel px-4 py-6 text-center font-semibold text-white">
                {area}
              </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CtaBanner() {
  return (
    <section className="section-space">
      <div className="container-shell">
        <div className="rounded-[36px] border border-line bg-gradient-to-r from-panel to-navy px-6 py-12 text-white sm:px-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-gold">Project Partnership</p>
              <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
                Need a contractor who can deliver with discipline, clarity, and trust?
              </h2>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Button to="/contact">Talk to Electric Center</Button>
              <Link
                to="/services"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/10"
              >
                Explore Services <FaArrowRight />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
