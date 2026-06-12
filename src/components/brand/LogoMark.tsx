import { cn } from '@/lib/utils';

type LogoMarkProps = {
  className?: string;
  title?: string;
};

export function LogoMark({ className, title = 'Electric Center logo' }: LogoMarkProps) {
  return (
    <svg
      viewBox="0 0 80 80"
      role="img"
      aria-label={title}
      className={cn('h-10 w-10', className)}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M58.89 26.79a17.6 17.6 0 0 0-4.8-.8 14.7 14.7 0 0 1 4.8.8"
        fill="currentColor"
      />
      <path
        d="M66.39 30.17V19a44.6 44.6 0 0 0-13.53-2.7 20.86 20.86 0 0 0-14 5.06A22 22 0 0 0 37 23.12a24 24 0 0 0-2.39 2.94 22 22 0 0 0-3.37 7.44h9.9a14.8 14.8 0 0 1 4.3-4.75A12.8 12.8 0 0 1 54 26h.14a14.7 14.7 0 0 1 4.8.8l.3.1a36 36 0 0 1 7.15 3.27"
        fill="currentColor"
      />
      <path
        d="M66.39 60.62V49.37l-.26.16a14.85 14.85 0 0 1-25.71-2.91h-9a22.5 22.5 0 0 0 3.43 7.31 24.6 24.6 0 0 0 2.33 2.83c.56.59 1.15 1.14 1.74 1.66A21.27 21.27 0 0 0 53.3 63.7a32.55 32.55 0 0 0 13.09-3.08"
        fill="currentColor"
      />
      <path
        d="M23.56 35.51v-9.45h7.82a27.9 27.9 0 0 1 8.21-9v-.12h-26v46.14h26V63a27.9 27.9 0 0 1-8.21-9h-7.82v-9.49h16.83a14.86 14.86 0 0 1 .51-8.95v-.05Z"
        fill="currentColor"
      />
    </svg>
  );
}
