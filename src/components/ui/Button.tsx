import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

type ButtonProps = {
  children: ReactNode;
  href?: string;
  to?: string;
  variant?: 'primary' | 'secondary' | 'ghost';
  className?: string;
};

const styles = {
  primary: 'bg-gold text-carbon hover:bg-[#e1b236]',
  secondary: 'bg-white text-carbon hover:bg-[#d9e1ea]',
  ghost: 'border border-line bg-panel text-white hover:border-gold/30 hover:bg-midnight',
};

export function Button({ children, href, to, variant = 'primary', className }: ButtonProps) {
  const sharedClassName = cn(
    'inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-bold transition',
    styles[variant],
    className,
  );

  if (to) {
    return (
      <Link to={to} className={sharedClassName}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={sharedClassName}>
        {children}
      </a>
    );
  }

  return <span className={sharedClassName}>{children}</span>;
}
