type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description: string;
  align?: 'left' | 'center';
  theme?: 'light' | 'dark';
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  theme = 'light',
}: SectionHeadingProps) {
  return (
    <div className={align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      {eyebrow ? (
        <div className={theme === 'dark' ? 'eyebrow border-gold/20 bg-gold/10 text-gold' : 'eyebrow'}>
          {eyebrow}
        </div>
      ) : null}
      <h2 className={`mt-5 text-3xl font-semibold sm:text-4xl ${theme === 'dark' ? 'text-white' : 'text-white'}`}>
        {title}
      </h2>
      <p className={`mt-4 text-base sm:text-lg ${theme === 'dark' ? 'text-white/80' : 'text-mist'}`}>{description}</p>
    </div>
  );
}
