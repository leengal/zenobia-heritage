import { Bitcoin, CircleDollarSign, Wallet } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative bg-heritage-navy text-heritage-cream overflow-hidden">
      {/* الإطار الذهبي المزدوج: خط خارجي وخط داخلي */}
      <div className="border-t-2 border-b-2 border-heritage-gold/80">
        <div className="border-t border-b border-heritage-gold/40">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-10 md:py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 md:gap-8">

            {/* الشعار */}
            <div className="md:col-span-1">
              <img
                src="/images/logo.png"
                alt="Zenobia Heritage"
                className="h-14 w-auto object-contain mb-3"
              />
              <p className="text-[11px] text-heritage-cream/75 leading-relaxed font-sans">
                Preserving Syrian Artisanal Craftsmanship on the Blockchain.
              </p>
            </div>

            <div>
              <p className="font-display text-xs font-semibold tracking-wider mb-3 text-heritage-goldLight">
                Collections
              </p>
              <ul className="space-y-1.5 text-[12px] text-heritage-cream/80 font-sans">
                <li className="hover:text-heritage-goldLight cursor-pointer transition">Our Collections</li>
                <li className="hover:text-heritage-goldLight cursor-pointer transition">Artisan Collections</li>
                <li className="hover:text-heritage-goldLight cursor-pointer transition">Limited Editions</li>
              </ul>
            </div>

            <div>
              <p className="font-display text-xs font-semibold tracking-wider mb-3 text-heritage-goldLight">
                Provenance & Web3
              </p>
              <ul className="space-y-1.5 text-[12px] text-heritage-cream/80 font-sans">
                <li className="hover:text-heritage-goldLight cursor-pointer transition">On-Chain Certification</li>
                <li className="hover:text-heritage-goldLight cursor-pointer transition">Artisan Fund</li>
                <li className="hover:text-heritage-goldLight cursor-pointer transition">Shef Gortaada</li>
              </ul>
            </div>

            <div>
              <p className="font-display text-xs font-semibold tracking-wider mb-3 text-heritage-goldLight">
                The Artisan Fund
              </p>
              <ul className="space-y-1.5 text-[12px] text-heritage-cream/80 font-sans">
                <li className="hover:text-heritage-goldLight cursor-pointer transition">Heritage Preservation</li>
                <li className="hover:text-heritage-goldLight cursor-pointer transition">Community Cottage</li>
                <li className="hover:text-heritage-goldLight cursor-pointer transition">Apprenticeships</li>
              </ul>
            </div>

            <div>
              <p className="font-display text-xs font-semibold tracking-wider mb-3 text-heritage-goldLight">
                Contact & Shipping
              </p>
              <ul className="space-y-1.5 text-[12px] text-heritage-cream/80 font-sans">
                <li className="hover:text-heritage-goldLight cursor-pointer transition">Nostalgic & Support</li>
                <li className="hover:text-heritage-goldLight cursor-pointer transition">Gilded Courier</li>
                <li className="hover:text-heritage-goldLight cursor-pointer transition">FAQ</li>
              </ul>
            </div>
          </div>

          {/* الشريط السفلي */}
          <div className="border-t border-heritage-gold/40 py-4 px-4 sm:px-6 max-w-[1280px] mx-auto flex flex-col md:flex-row items-center justify-between text-[10.5px] sm:text-[11px] text-heritage-cream/80 gap-3">
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 font-display tracking-wider">
              <span className="flex items-center gap-1.5">
                <Bitcoin className="w-4 h-4 text-heritage-goldLight" /> Bitcoin
              </span>
              <span className="flex items-center gap-1.5">
                <Wallet className="w-4 h-4 text-heritage-goldLight" /> Ethereum
              </span>
              <span className="flex items-center gap-1.5">
                <CircleDollarSign className="w-4 h-4 text-heritage-goldLight" /> TON
              </span>
              <span className="flex items-center gap-1.5">
                <CircleDollarSign className="w-4 h-4 text-heritage-goldLight" /> Solana
              </span>
              <span className="flex items-center gap-1.5">
                <CircleDollarSign className="w-4 h-4 text-heritage-goldLight" /> USDT
              </span>
              <span className="flex items-center gap-1.5">
                <CircleDollarSign className="w-4 h-4 text-heritage-goldLight" /> USDC
              </span>
            </div>
            <p className="font-sans text-center">
              © ZENOBIA HERITAGE - Preserving Syrian Artisanal Craftsmanship on the Blockchain
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}