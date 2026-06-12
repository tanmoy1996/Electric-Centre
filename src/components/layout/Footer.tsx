import { Link } from 'react-router-dom';
import { LogoMark } from '@/components/brand/LogoMark';
import { navItems, siteConfig } from '@/data/site';

export function Footer() {
  return (
    <footer className="border-t border-line bg-[#050d18] py-14 text-white">
      <div className="container-shell grid gap-10 lg:grid-cols-[1.2fr_0.8fr_1fr]">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-gold/20 bg-panel text-gold">
              <LogoMark className="h-9 w-9" />
            </div>
            <div className="eyebrow">Electric Center</div>
          </div>
          <h2 className="max-w-md text-3xl font-semibold text-white">{siteConfig.tagline}</h2>
          <p className="max-w-lg text-white/72">
            Government licensed electrical contracting services for institutional, infrastructure,
            diplomatic, and industrial projects across Eastern India.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-white">Quick Links</h3>
          <div className="mt-4 flex flex-col gap-3">
            {navItems.map((item) => (
              <Link key={item.href} to={item.href} className="text-white/75 transition hover:text-gold">
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-white">Contact</h3>
          <div className="mt-4 space-y-3 text-white/75">
            <p className="text-white/72">{siteConfig.address}</p>
            <a href={`mailto:${siteConfig.email}`} className="block transition hover:text-gold">
              {siteConfig.email}
            </a>
            <a href={siteConfig.phoneHref} className="block transition hover:text-gold">
              {siteConfig.phone}
            </a>
            <p className="text-sm text-white/60">GSTIN: {siteConfig.gstin}</p>
            <p className="text-sm text-white/60">PAN: {siteConfig.pan}</p>
          </div>
        </div>
      </div>
      <div className="container-shell mt-10 border-t border-white/15 pt-6 text-sm text-white/55">
        © {new Date().getFullYear()} Electric Center. All rights reserved.
      </div>
    </footer>
  );
}
