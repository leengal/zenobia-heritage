import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { mockProducts } from '../data/mockProducts';
import ProductCard from '../components/ui/ProductCard';

const categories = [
  '01 / TEXTILES & BROCADES',
  '02 / BRASSWARE, WOODWORK & LIGHTING',
  '03 / FINE ART PRINTS & APOTHECARY',
  '04 / DAMASCENE WOODWORK & INSTRUMENTS',
  '05 / ARCHITECTURAL & HERITAGE ARTIFACTS',
];

export default function HomePage() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const timer = setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [location]);

  return (
    <div className="bg-heritage-cream">

      {/* ================= HERO ================= */}
      <section className="w-full">
        <div className="relative w-full h-[430px] sm:h-[500px] md:h-[600px] overflow-hidden">

          {/* صورة الموبايل */}
          <img
            src="/public/images/heroresponsiv.jpg"
            alt="Zenobia Heritage Mobile Hero"
            className="block md:hidden absolute inset-0 w-full h-full object-cover object-center"
          />

          {/* صورة الديسكتوب/التابلت */}
          <img
            src="/images/hero.jpg"
            alt="Zenobia Heritage Hero"
            className="hidden md:block absolute inset-0 w-full h-full object-cover object-center"
          />

          {/* تظليل خفيف على الموبايل */}
          <div className="absolute inset-0 bg-black/5 md:bg-transparent" />

          {/* صندوق النص */}
          <div className="relative z-10 w-full h-full flex items-center justify-center px-4">
            <div className="text-center max-w-[85%] sm:max-w-[420px] md:max-w-xl bg-heritage-cream/92 sm:bg-heritage-cream/85 backdrop-blur-[3px] px-4 py-4 sm:px-6 sm:py-5 md:px-8 md:py-6 rounded-sm border border-heritage-gold/35 shadow-sm">
              <p className="font-display text-[8px] sm:text-[10px] md:text-[11px] font-semibold tracking-[0.16em] sm:tracking-[0.2em] text-heritage-textDark uppercase">
                THE BEAUTY OF ZENOBIA
              </p>

              <h1 className="font-serif text-[22px] sm:text-[32px] md:text-[48px] lg:text-[56px] font-medium text-heritage-textDark leading-[1.1] mt-1.5 sm:mt-2">
                Timeless Syrian <br /> Craft, Reborn.
              </h1>

              <div className="inline-block mt-2 sm:mt-3 md:mt-4 border border-heritage-gold/50 bg-heritage-beige/70 px-2.5 sm:px-3 md:px-4 py-0.5 sm:py-1 rounded-full">
                <span className="font-display text-[7px] sm:text-[9px] md:text-[10px] font-medium tracking-[0.08em] sm:tracking-[0.12em] text-heritage-textDark uppercase">
                  HANDCRAFTED LEVANTINE HERITAGE · LIMITED EDITION
                </span>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 md:gap-6 mt-3 sm:mt-4 md:mt-6">
                <Link
                  to="#collections"
                  className="btn-navy text-[9px] sm:text-[10px] md:text-[11px] px-3 sm:px-4 py-1.5 sm:py-2 w-full sm:w-auto"
                >
                  EXPLORE THE COLLECTION
                </Link>
                <Link
                  to="/#artisans"
                  className="flex items-center gap-1 sm:gap-1.5 font-display text-[9px] sm:text-[10px] md:text-[11px] font-semibold text-heritage-textDark hover:text-heritage-gold transition"
                >
                  Meet the Artisans <ArrowRight className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= CATEGORIES / PRODUCTS ================= */}
      <div id="collections" className="max-w-[1280px] mx-auto px-3 sm:px-6 pt-8 sm:pt-10 pb-4">
        {categories.map((cat) => {
          const items = mockProducts.filter((p) => p.category === cat);
          if (!items.length) return null;
          return (
            <section key={cat} className="mb-10 sm:mb-14">
              <h2 className="font-display text-[11px] sm:text-[12px] font-semibold tracking-[0.08em] text-heritage-textDark mb-4 sm:mb-5 uppercase">
                {cat}
              </h2>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 lg:gap-8">
                {items.slice(0, 4).map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </section>
          );
        })}
      </div>

      {/* ================= ARCHIVE ================= */}
      <section
        id="archive"
        className="max-w-[1040px] mx-auto px-4 sm:px-6 py-8 sm:py-12 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-center"
      >
        <div>
          <div className="grid grid-cols-2 gap-3">
            <img
              src="/images/hero2.jpg"
              alt="Craft fabric"
              className="w-full h-28 sm:h-40 object-cover border border-heritage-gold/30"
            />
            <img
              src="/images/hero3.jpg"
              alt="Tile pattern"
              className="w-full h-28 sm:h-40 object-cover border border-heritage-gold/30"
            />
          </div>
          <div className="flex items-center gap-1.5 mt-3">
            <span className="w-4 sm:w-5 h-1.5 bg-[#112233]" />
            <span className="w-4 sm:w-5 h-1.5 bg-[#1E3A5F]" />
            <span className="w-4 sm:w-5 h-1.5 bg-[#B68F40]" />
            <span className="w-4 sm:w-5 h-1.5 bg-[#8B4513]" />
            <span className="w-4 sm:w-5 h-1.5 bg-[#C0392B]" />
          </div>
        </div>
        <div>
          <h2 className="font-display text-[11px] sm:text-[12px] font-semibold tracking-[0.16em] text-heritage-textDark uppercase">
            MATERIAL, CRAFT & PROVENANCE ARCHIVE
          </h2>
          <p className="font-sans text-[11.5px] sm:text-[12.5px] text-heritage-textMuted mt-2 sm:mt-3 leading-relaxed">
            Every artifact carries an immutable on-chain certificate of origin. Directly empowering Levantine artisans through decentralized payments.
          </p>
          <ul className="font-sans text-[11.5px] sm:text-[12.5px] text-heritage-textMuted mt-3 sm:mt-4 space-y-1.5">
            <li>• 100% Artisan Direct Remuneration</li>
            <li>• On-Chain Provenance Tracking</li>
            <li>• Global Crypto & Fiat Shipping</li>
          </ul>
        </div>
      </section>

      {/* ================= CONTACT US ================= */}
      <section id="contact" className="border-t border-heritage-gold/30 bg-[#F2EDE0] py-5 sm:py-6">
        <div className="max-w-[1040px] mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-display text-[11px] sm:text-[12px] font-semibold tracking-[0.18em] text-heritage-textDark uppercase">
            CONTACT US
          </h2>
          <p className="font-sans text-[10.5px] sm:text-[11.5px] text-heritage-textMuted mt-1.5">
            Reach the Zenobia Heritage team across our social channels
          </p>
          <div className="flex items-center justify-center gap-4 sm:gap-10 mt-3 sm:mt-4">
            {[
              {
                href: 'https://instagram.com',
                label: 'Instagram',
                icon: (
                  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
                  </svg>
                ),
              },
              {
                href: 'https://facebook.com',
                label: 'Facebook',
                icon: (
                  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
                    <path d="M13.5 21v-7h2.4l.4-3h-2.8V9.1c0-.9.3-1.5 1.6-1.5h1.4V5c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H8v3h2.1v7h3.4z" />
                  </svg>
                ),
              },
              {
                href: 'mailto:info@zenobiaheritage.com',
                label: 'Email',
                icon: (
                  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="M3.5 7l8.5 6 8.5-6" />
                  </svg>
                ),
              },
              {
                href: 'https://threads.net',
                label: 'Threads',
                icon: (
                  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.6">
                    <path d="M12 21c-4.5 0-7.5-3-7.5-9S7.5 3 12 3s7.2 2.8 7.2 7.2c0 2.5-1.2 4.2-3 4.2-1.4 0-2.2-.8-2.2-2.2 0-1.9 1.4-3.2 3.5-3.2 1.3 0 2.3.3 3 .8" />
                    <path d="M14.5 13c-.4 2.4-2 4-4.2 4-1.9 0-3.2-1.3-3.2-3.2 0-2.5 2-4.3 4.8-4.3 1.2 0 2.3.3 3.1.8" />
                  </svg>
                ),
              },
              {
                href: 'https://x.com',
                label: 'X',
                icon: (
                  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
                    <path d="M18.9 3h2.7l-5.9 6.8L22.7 21h-5.4l-4.2-5.5L8.3 21H5.6l6.3-7.2L5.2 3h5.5l3.8 5 4.4-5zm-1 16.2h1.5L8.2 4.7H6.6l11.3 14.5z" />
                  </svg>
                ),
              },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border border-heritage-gold/50 flex items-center justify-center text-heritage-navy hover:bg-heritage-navy hover:text-heritage-cream transition"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}