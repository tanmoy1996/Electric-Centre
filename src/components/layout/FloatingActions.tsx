import { FaPhoneAlt, FaWhatsapp } from 'react-icons/fa';
import { siteConfig } from '@/data/site';

export function FloatingActions() {
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-3">
      <a
        href={siteConfig.whatsappHref}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-2xl text-white shadow-lg transition hover:scale-105"
      >
        <FaWhatsapp />
      </a>
      <a
        href={siteConfig.phoneHref}
        aria-label="Call Electric Center"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-gold text-xl text-carbon shadow-lg transition hover:scale-105"
      >
        <FaPhoneAlt />
      </a>
    </div>
  );
}
