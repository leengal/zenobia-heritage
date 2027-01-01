import { useParams, Link } from 'react-router-dom';
import { Star, ShieldCheck, ArrowRight, Wallet } from 'lucide-react';
import { mockProducts } from '../data/mockProducts';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { addToCart } from '../store/cartSlice';
import { formatPrice } from '../utils/formatPrice';
import ProductCard from '../components/ui/ProductCard';

export default function ProductDetailPage() {
  const { id } = useParams();
  const product = mockProducts.find((p) => p.id === id);
  const dispatch = useAppDispatch();
  const currency = useAppSelector((s) => s.currency.current);

  if (!product) {
    return (
      <div className="max-w-[1040px] mx-auto px-6 py-20 text-center">
        <p className="font-serif text-xl">Product not found.</p>
        <Link to="/" className="text-heritage-gold underline mt-4 inline-block">
          Back to Home
        </Link>
      </div>
    );
  }

  const related = mockProducts.filter((p) => p.id !== product.id).slice(0, 4);

  return (
    <div className="bg-heritage-cream min-h-screen">
      <div className="max-w-[1040px] mx-auto px-4 sm:px-6 py-8 sm:py-10">

        {/* Breadcrumb */}
        <p className="font-sans text-[10px] sm:text-[11px] text-heritage-textMuted mb-4">
          Collections / {product.category} / <span className="text-heritage-textDark">{product.name}</span>
        </p>

        {/* Product Main */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10 items-start">

          {/* LEFT: Image with Double Golden Frame */}
          <div>
            <div className="p-1.5 sm:p-2 border border-heritage-gold/60 bg-[#F6F5F0] rounded-sm shadow-sm">
              <div className="p-1.5 sm:p-2 border border-heritage-gold/40 bg-[#F6F5F0]">
                <div className="relative w-full h-[240px] sm:h-[300px] md:h-[340px] flex items-center justify-center overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="max-h-full max-w-full object-contain mix-blend-multiply"
                  />
                </div>
              </div>
            </div>

            <div className="mt-3 text-center">
              <span className="inline-block border border-heritage-gold/50 bg-white/70 px-3 py-1 rounded-full font-sans text-[10px] sm:text-[10.5px] text-heritage-textMuted">
                Authentic Levantine Heritage · Limited Edition
              </span>
            </div>
          </div>

          {/* RIGHT: Details */}
          <div>
            <p className="font-display text-[9.5px] sm:text-[10px] tracking-[0.16em] text-heritage-textMuted uppercase">
              {product.category}
            </p>
            <h1 className="font-serif text-[28px] sm:text-[34px] md:text-[40px] leading-[1.1] text-heritage-textDark mt-2">
              {product.name}
            </h1>
            <p className="font-sans text-[11.5px] sm:text-[12.5px] text-heritage-textMuted mt-1.5">
              Handcrafted by {product.artisan}
            </p>

            {/* Rating + Verified */}
            <div className="flex flex-wrap items-center gap-2 mt-2.5 text-heritage-gold">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-current" />
              ))}
              <span className="font-sans text-[10.5px] sm:text-[11px] text-heritage-textMuted ml-1">
                (5.0) ({product.reviewsCount} reviews)
              </span>
              <span className="font-sans text-[10.5px] sm:text-[11px] text-green-700 flex items-center gap-1 ml-2">
                <ShieldCheck className="w-3.5 h-3.5" /> Authentic Provenance Verified
              </span>
            </div>

            {/* Price */}
            <div className="mt-5 pb-4 border-b border-heritage-gold/30">
              <p className="font-serif text-[24px] sm:text-[28px] text-heritage-textDark">
                {formatPrice(product.priceUSD, currency)}{' '}
                <span className="font-sans text-[13px] sm:text-[15px] text-heritage-textMuted">
                  / {product.priceETH} ETH
                </span>
              </p>
              <p className="font-sans text-[10.5px] sm:text-[11px] text-heritage-textMuted mt-0.5">
                ${product.priceUSD} / {product.priceETH} ETH
              </p>

              <div className="inline-flex items-center gap-1.5 mt-3 border border-heritage-gold/40 bg-white/60 px-3 py-1 rounded-sm">
                <ShieldCheck className="w-3.5 h-3.5 text-heritage-gold" />
                <span className="font-sans text-[10px] sm:text-[10.5px] text-heritage-textDark">
                  On-Chain Certificate of Origin · NFC/NFT Provenance Verified
                </span>
              </div>
            </div>

            {/* Description */}
            <p className="font-sans text-[11.5px] sm:text-[12.5px] text-heritage-textMuted leading-relaxed mt-4">
              {product.description}
            </p>

            {/* Info Columns */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mt-6 text-[10.5px] sm:text-[11px]">
              <div>
                <p className="font-display font-semibold text-heritage-textDark mb-1.5">Craft & Materials</p>
                <ul className="font-sans text-heritage-textMuted space-y-1">
                  <li>• Handcrafted by artisan</li>
                  <li>• Natural materials</li>
                  <li>• Limited edition</li>
                </ul>
              </div>
              <div>
                <p className="font-display font-semibold text-heritage-textDark mb-1.5">Artisan Provenance</p>
                <ul className="font-sans text-heritage-textMuted space-y-1">
                  <li>• {product.artisan}</li>
                  <li>• Direct fair remuneration</li>
                  <li>• Ethical heritage craft</li>
                </ul>
              </div>
              <div>
                <p className="font-display font-semibold text-heritage-textDark mb-1.5">On-Chain Verification</p>
                <ul className="font-sans text-heritage-textMuted space-y-1">
                  <li>• Immutable provenance</li>
                  <li>• Ethereum / TON</li>
                  <li>• NFC tag embedded</li>
                </ul>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex items-center gap-2.5 sm:gap-3 mt-6">
              <button
                onClick={() => dispatch(addToCart(product))}
                className="flex-1 bg-heritage-navy text-heritage-cream font-display text-[10px] sm:text-[11px] font-semibold tracking-wider py-2.5 rounded-sm hover:bg-heritage-navyLight transition"
              >
                Add to Cart
              </button>
              <button className="flex-1 bg-heritage-gold text-white font-display text-[10px] sm:text-[11px] font-semibold tracking-wider py-2.5 rounded-sm hover:bg-heritage-goldLight transition flex items-center justify-center gap-1.5">
                <Wallet className="w-3.5 h-3.5" /> Buy with Crypto
              </button>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-2.5 sm:gap-3 mt-2.5">
              <button className="w-full sm:flex-1 border border-heritage-gold/50 bg-white/60 font-sans text-[10px] sm:text-[11px] text-heritage-textDark py-2 rounded-sm hover:bg-heritage-beige transition">
                Request Custom Sizing
              </button>
              <button className="w-full sm:flex-1 border border-heritage-gold/50 bg-white/60 font-sans text-[10px] sm:text-[11px] text-heritage-textDark py-2 rounded-sm hover:bg-heritage-beige transition">
                View Provenance Ledger
              </button>
            </div>
          </div>
        </div>

        {/* MEET THE ARTIST */}
        <section className="mt-10 sm:mt-14 pt-8 sm:pt-10 border-t border-heritage-gold/30 grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-8 items-center">
          <div className="md:col-span-1">
            <img
              src="/images/artist.jpg"
              alt="Syrian Craft Artist"
              className="w-full h-32 sm:h-40 md:h-52 object-cover border border-heritage-gold/40 rounded-sm shadow-sm"
            />
          </div>
          <div className="md:col-span-2">
            <p className="font-display text-[9.5px] sm:text-[10px] tracking-[0.18em] text-heritage-gold uppercase">
              ARTISAN & PROVENANCE STORY
            </p>
            <h2 className="font-serif text-[22px] sm:text-[26px] md:text-[30px] text-heritage-textDark mt-1">
              MEET THE ARTISAN: {product.artisan.toUpperCase()}
            </h2>
            <p className="font-sans text-[11.5px] sm:text-[12.5px] text-heritage-textMuted leading-relaxed mt-2">
              Continuing a multi-generational legacy of Syrian heritage craftsmanship. Every purchase directly empowers Levantine artisans through decentralized payments and on-chain verification.
            </p>
          </div>
        </section>

        {/* RELATED PRODUCTS - عمودين على الموبايل، 4 على الديسكتوب */}
        <section className="mt-10 sm:mt-14 pt-8 sm:pt-10 border-t border-heritage-gold/30">
          <h2 className="font-display text-[11px] sm:text-[12px] font-semibold tracking-[0.16em] text-heritage-textDark uppercase mb-4 sm:mb-6">
            RELATED HERITAGE PIECES
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>

        <div className="mt-8 sm:mt-10 text-center">
          <Link to="/" className="text-[11px] sm:text-[12px] font-display text-heritage-gold inline-flex items-center gap-1.5 hover:underline">
            Back to Collections <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}