import { Seo } from '@/components/seo/Seo';
import { PageHero } from '@/components/ui/PageHero';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { siteConfig } from '@/data/site';
import { localBusinessSchema } from '@/lib/schema';

export function ContactPage() {
  return (
    <>
      <Seo
        title="Contact"
        description="Contact Electric Center for electrical contracting inquiries across Kolkata, West Bengal, Odisha, Jharkhand, Bihar, and Sikkim."
        path="/contact"
        schema={localBusinessSchema()}
      />
      <PageHero
        eyebrow="Contact"
        title="Reach Electric Center for project consultations, site requirements, and electrical service inquiries."
        description="Connect with our team by phone, email, WhatsApp, or the inquiry form below. We’re ready to support your next infrastructure or institutional project."
      />
      <section className="section-space">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.86fr_1.14fr]">
          <div>
          <SectionHeading
            eyebrow="Get in Touch"
            title="Direct channels for project teams and procurement stakeholders."
            description="Call, email, or send your project requirement through the form."
          />
          <div className="mt-8 overflow-hidden rounded-[28px] border border-line">
            <img
              src="/images/site-team.png"
              alt="Electric Center project team at work on site"
              className="h-[260px] w-full object-cover"
            />
          </div>
          <div className="mt-8 space-y-4">
              <div className="card-panel p-6">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-mist">Address</p>
                <p className="mt-3 text-sm">{siteConfig.address}</p>
              </div>
              <div className="card-panel p-6">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-mist">Phone</p>
                <a href={siteConfig.phoneHref} className="mt-3 block text-lg font-semibold text-white">
                  {siteConfig.phone}
                </a>
              </div>
              <div className="card-panel p-6">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-mist">Email</p>
                <a href={`mailto:${siteConfig.email}`} className="mt-3 block text-lg font-semibold text-white">
                  {siteConfig.email}
                </a>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="card-panel p-6">
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-mist">GSTIN</p>
                  <p className="mt-3 text-sm font-semibold text-white">{siteConfig.gstin}</p>
                </div>
                <div className="card-panel p-6">
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-mist">PAN</p>
                  <p className="mt-3 text-sm font-semibold text-white">{siteConfig.pan}</p>
                </div>
              </div>
            </div>
          </div>
          <div className="space-y-6">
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
                    <input type="text" name="name" required className="input-dark" />
                  </label>
                  <label className="grid gap-2 text-sm font-semibold text-white">
                    Phone
                    <input type="tel" name="phone" required className="input-dark" />
                  </label>
                </div>
                <label className="grid gap-2 text-sm font-semibold text-white">
                  Email
                  <input type="email" name="email" required className="input-dark" />
                </label>
                <label className="grid gap-2 text-sm font-semibold text-white">
                  Service Required
                  <select name="service" className="input-dark">
                    <option>High Tension Systems</option>
                    <option>Low Tension Systems</option>
                    <option>Panel Design & Engineering</option>
                    <option>Electrical Installation</option>
                    <option>Electrical Planning & Design</option>
                    <option>Maintenance & Project Management</option>
                  </select>
                </label>
                <label className="grid gap-2 text-sm font-semibold text-white">
                  Project Details
                  <textarea name="message" rows={6} required className="input-dark" />
                </label>
                <button
                  type="submit"
                  className="inline-flex justify-center rounded-full bg-gold px-6 py-3 text-sm font-bold text-carbon transition hover:bg-[#e1b236]"
                >
                  Send Inquiry
                </button>
              </form>
            </div>
            <div className="card-panel overflow-hidden">
              <iframe
                title="Electric Center location"
                src="https://www.google.com/maps?q=13B%20Dhirendranath%20Ghosh%20Road%2C%20Kolkata%20700025&z=15&output=embed"
                width="100%"
                height="360"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="min-h-[360px] border-0"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
