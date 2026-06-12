import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiBars3BottomRight, HiMiniXMark } from 'react-icons/hi2';
import { Link, NavLink } from 'react-router-dom';
import { LogoMark } from '@/components/brand/LogoMark';
import { navItems, siteConfig } from '@/data/site';
import { cn } from '@/lib/utils';

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header
      className={cn(
        'sticky top-0 z-50 border-b transition-all duration-300',
        scrolled ? 'border-line bg-carbon/95 shadow-sm backdrop-blur' : 'border-transparent bg-carbon/75 backdrop-blur',
      )}
    >
      <div className="container-shell flex h-20 items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-3" aria-label={siteConfig.company}>
          <div className="flex h-11 w-11 items-center justify-center text-gold">
            <LogoMark className="h-11 w-11" />
          </div>
          <div>
            <div className="font-display text-lg font-semibold text-white">{siteConfig.company}</div>
            <div className="text-xs uppercase tracking-[0.22em] text-mist">Licensed Electric Government Contractor</div>
          </div>
        </Link>

        <nav className="hidden items-center gap-2 lg:flex" aria-label="Primary">
          {navItems.map((item) => (
            <NavLink
              key={item.href}
              to={item.href}
              className={({ isActive }) =>
                cn(
                  'rounded-full px-4 py-2 text-sm font-semibold transition-colors',
                  isActive ? 'bg-gold text-carbon' : 'text-mist hover:bg-panel hover:text-white',
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a href={siteConfig.phoneHref} className="text-sm font-semibold text-white">
            {siteConfig.phone}
          </a>
          <Link
            to="/contact"
            className="rounded-full bg-gold px-5 py-3 text-sm font-bold text-carbon transition hover:bg-[#e1b236]"
          >
            Request a Quote
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-panel text-2xl text-white lg:hidden"
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <HiMiniXMark /> : <HiBars3BottomRight />}
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="border-t border-line bg-carbon lg:hidden"
          >
            <nav className="container-shell flex flex-col gap-2 py-4" aria-label="Mobile">
              {navItems.map((item) => (
                <NavLink
                  key={item.href}
                  to={item.href}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      'rounded-2xl px-4 py-3 text-sm font-semibold',
                      isActive ? 'bg-gold text-carbon' : 'bg-panel text-white',
                    )
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <a
                href={siteConfig.phoneHref}
                className="rounded-2xl border border-line px-4 py-3 text-sm font-semibold text-white"
              >
                Call {siteConfig.phone}
              </a>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
