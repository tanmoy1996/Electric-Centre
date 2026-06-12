import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  primaryCta?: { label: string; to: string };
};

export function PageHero({ eyebrow, title, description, primaryCta }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-carbon py-20 text-white sm:py-24">
      <div className="absolute inset-0 bg-halo" />
      <div className="absolute inset-0 bg-gridline opacity-60" />
      <div className="absolute inset-y-0 right-0 hidden w-1/2 bg-gradient-to-l from-gold/10 to-transparent lg:block" />
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        className="container-shell relative z-10"
      >
        <div className="eyebrow">{eyebrow}</div>
        <h1 className="mt-6 max-w-3xl text-4xl font-semibold text-white sm:text-5xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-lg text-white/80">{description}</p>
        {primaryCta ? (
          <div className="mt-8">
            <Button to={primaryCta.to}>{primaryCta.label}</Button>
          </div>
        ) : null}
      </motion.div>
    </section>
  );
}
