import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Minus, Plus, Trash2, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { updateQuantity, removeFromCart, clearCart } from '../store/cartSlice';
import { addOrder } from '../store/dashboardSlice';
import { formatPrice } from '../utils/formatPrice';

export default function CartPage() {
  const items = useAppSelector((s) => s.cart.items);
  const currency = useAppSelector((s) => s.currency.current);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const [artisanCode, setArtisanCode] = useState('');
  const [codeApplied, setCodeApplied] = useState(false);

  const subtotalUSD = items.reduce((sum, i) => sum + i.priceUSD * i.quantity, 0);
  const subtotalETH = items.reduce((sum, i) => sum + i.priceETH * i.quantity, 0);
  const shippingUSD = items.length ? 35 : 0;
  const totalUSD = subtotalUSD + shippingUSD;
  const totalETH = subtotalETH + (shippingUSD ? 0.009 : 0);

  const handleApplyCode = () => {
    if (artisanCode.trim()) {
      setCodeApplied(true);
    }
  };

  const handleCheckout = () => {
    items.forEach((item, idx) => {
      dispatch(
        addOrder({
          id: `#ZH-${Date.now()}-${idx}`,
          productName: item.name,
          artisan: item.artisan,
          amountUSD: item.priceUSD * item.quantity,
          amountETH: item.priceETH * item.quantity,
          status: 'Completed',
          txHash: '0x' + Math.random().toString(16).slice(2, 10),
          date: new Date().toISOString().slice(0, 10),
        })
      );
    });
    dispatch(clearCart());
    navigate('/');
  };

  return (
    <div className="bg-heritage-cream min-h-screen py-10 px-6">
      <div className="max-w-[1040px] mx-auto">

        {/* Header */}
        <div className="text-center">
          <h1 className="font-serif text-[36px] md:text-[44px] text-heritage-textDark">
            YOUR SHOPPING CART
          </h1>
          <p className="font-display text-[11px] tracking-[0.2em] text-heritage-textMuted uppercase mt-1">
            CRAFTING HERITAGE · SECURED ON-CHAIN
          </p>
        </div>

        {/* Table Header */}
        {items.length > 0 && (
          <div className="hidden md:grid grid-cols-12 gap-4 mt-10 pb-2 border-b border-heritage-gold/40 font-display text-[10px] tracking-[0.14em] text-heritage-textMuted uppercase">
            <div className="col-span-5">Item Details</div>
            <div className="col-span-2">Category & Artisan</div>
            <div className="col-span-2 text-center">Quantity</div>
            <div className="col-span-1 text-right">Unit Price</div>
            <div className="col-span-1 text-right">Total</div>
            <div className="col-span-1 text-right">Remove</div>
          </div>
        )}

        {/* Items */}
        {items.length === 0 ? (
          <div className="text-center py-16">
            <p className="font-sans text-sm text-heritage-textMuted">Your cart is empty.</p>
            <Link
              to="/"
              className="inline-block mt-4 font-display text-xs text-heritage-gold underline"
            >
              Explore Collections
            </Link>
          </div>
        ) : (
          <div className="divide-y divide-heritage-gold/30">
            {items.map((item) => (
              <div
                key={item.id}
                className="grid grid-cols-1 md:grid-cols-12 gap-4 py-6 items-center"
              >
                {/* Item details with larger Arabic arch + double gold frame */}
                <div className="md:col-span-5 flex items-center gap-5">
                  <div className="relative w-[150px] h-[170px] shrink-0">
                    <svg
                      viewBox="0 0 150 170"
                      preserveAspectRatio="none"
                      className="absolute inset-0 w-full h-full"
                    >
                      {/* إطار خارجي ذهبي */}
                      <path
                        d="M 2 168
                           L 2 76
                           C 2 44, 24 25, 52 19
                           C 66 15, 70 6, 75 2
                           C 80 6, 84 15, 98 19
                           C 126 25, 148 44, 148 76
                           L 148 168 Z"
                        fill="#F6F5F0"
                        stroke="#CBB894"
                        strokeWidth="1.4"
                      />
                      {/* إطار داخلي مزدوج */}
                      <path
                        d="M 8 162
                           L 8 78
                           C 8 50, 28 32, 54 26
                           C 67 22, 71 13, 75 9
                           C 79 13, 83 22, 96 26
                           C 122 32, 142 50, 142 78
                           L 142 162 Z"
                        fill="none"
                        stroke="#CBB894"
                        strokeWidth="0.8"
                        opacity="0.85"
                      />
                    </svg>
                    <div className="relative z-10 w-full h-full flex items-center justify-center px-3 pt-6 pb-3">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="max-h-[132px] max-w-[90%] object-contain mix-blend-multiply"
                      />
                    </div>
                  </div>

                  <div>
                    <Link
                      to={`/product/${item.id}`}
                      className="font-sans font-semibold text-[13.5px] text-heritage-textDark hover:text-heritage-gold transition leading-snug"
                    >
                      {item.name}
                    </Link>
                    <span className="inline-flex items-center gap-1 mt-2 border border-heritage-gold/40 bg-white/70 px-2 py-0.5 rounded-sm text-[10px] font-sans text-heritage-textMuted">
                      <ShieldCheck className="w-3 h-3 text-heritage-gold" /> On-Chain Certified
                    </span>
                  </div>
                </div>

                {/* Category & Artisan */}
                <div className="md:col-span-2">
                  <p className="font-sans text-[10.5px] text-heritage-textMuted uppercase leading-snug">
                    {item.category}
                  </p>
                  <p className="font-sans text-[11px] text-heritage-textDark mt-0.5">
                    Artisan: {item.artisan}
                  </p>
                </div>

                {/* Quantity */}
                <div className="md:col-span-2 flex md:justify-center">
                  <div className="inline-flex items-center border border-heritage-gold/50 bg-white/70 rounded-sm">
                    <button
                      onClick={() =>
                        dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))
                      }
                      className="px-2.5 py-1.5 hover:bg-heritage-beige transition"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="font-sans text-[12px] w-6 text-center">{item.quantity}</span>
                    <button
                      onClick={() =>
                        dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))
                      }
                      className="px-2.5 py-1.5 hover:bg-heritage-beige transition"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                </div>

                {/* Unit Price */}
                <div className="md:col-span-1 md:text-right">
                  <p className="font-sans font-semibold text-[12.5px] text-heritage-textDark">
                    {formatPrice(item.priceUSD, currency)}
                  </p>
                  <p className="font-sans text-[10px] text-heritage-textMuted">
                    {item.priceETH} ETH
                  </p>
                </div>

                {/* Total */}
                <div className="md:col-span-1 md:text-right">
                  <p className="font-sans font-semibold text-[12.5px] text-heritage-textDark">
                    {formatPrice(item.priceUSD * item.quantity, currency)}
                  </p>
                  <p className="font-sans text-[10px] text-heritage-textMuted">
                    {(item.priceETH * item.quantity).toFixed(2)} ETH
                  </p>
                </div>

                {/* Remove */}
                <div className="md:col-span-1 flex md:justify-end">
                  <button
                    onClick={() => dispatch(removeFromCart(item.id))}
                    aria-label="Remove item"
                    className="text-heritage-textMuted hover:text-red-600 transition"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Summary Box with Double Golden Frame */}
        {items.length > 0 && (
          <div className="mt-8 relative">
            <div className="border border-heritage-gold/60 p-1.5 bg-[#F6F5F0] rounded-sm shadow-sm">
              <div className="border border-heritage-gold/40 p-6 grid grid-cols-1 md:grid-cols-3 gap-8">

                {/* Order Summary */}
                <div>
                  <h3 className="font-serif text-[18px] text-heritage-textDark mb-4">
                    ORDER SUMMARY
                  </h3>
                  <div className="space-y-2.5 font-sans text-[12px] text-heritage-textMuted">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <div className="text-right">
                        <p className="text-heritage-textDark font-semibold">
                          {formatPrice(subtotalUSD, currency)}
                        </p>
                        <p className="text-[10px]">{subtotalETH.toFixed(2)} ETH</p>
                      </div>
                    </div>

                    <div className="flex justify-between">
                      <span>Estimated Shipping</span>
                      <div className="text-right">
                        <p className="text-heritage-textDark font-semibold">
                          {formatPrice(shippingUSD, currency)}
                        </p>
                        <p className="text-[10px]">0.009 ETH</p>
                      </div>
                    </div>

                    <div className="flex justify-between">
                      <span>Provenance Fee</span>
                      <span className="text-heritage-textDark font-semibold">Included ($0.00)</span>
                    </div>

                    <div className="border-t border-heritage-gold/40 pt-2.5 flex justify-between items-baseline">
                      <span className="font-semibold text-heritage-textDark text-[13px]">Total</span>
                      <div className="text-right">
                        <p className="font-serif text-[18px] text-heritage-textDark">
                          {formatPrice(totalUSD, currency)}
                        </p>
                        <p className="font-sans text-[10px] text-heritage-textMuted">
                          {totalETH.toFixed(2)} ETH (~{totalUSD} USDT)
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Checkout & Payment */}
                <div className="flex flex-col justify-center">
                  <h3 className="font-serif text-[18px] text-heritage-textDark mb-4">
                    CHECKOUT & PAYMENT
                  </h3>

                  <button
                    onClick={handleCheckout}
                    className="w-full bg-heritage-navy text-heritage-cream font-display text-[11.5px] font-semibold tracking-wider py-2.5 rounded-sm border border-heritage-gold/60 hover:bg-heritage-navyLight transition flex items-center justify-center gap-2"
                  >
                    PROCEED TO CHECKOUT <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    onClick={handleCheckout}
                    className="w-full mt-2.5 bg-heritage-gold text-white font-display text-[11.5px] font-semibold tracking-wider py-2.5 rounded-sm hover:bg-heritage-goldLight transition"
                  >
                    PAY WITH CRYPTO
                  </button>
                </div>

                {/* Archive Info */}
                <div className="flex flex-col justify-center">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-5 h-5 text-heritage-gold" />
                    <h3 className="font-display text-[11px] font-semibold tracking-wider text-heritage-textDark uppercase">
                      MATERIAL, CRAFT & PROVENANCE ARCHIVE
                    </h3>
                  </div>
                  <ul className="font-sans text-[11px] text-heritage-textMuted mt-3 space-y-1.5">
                    <li>• 100% Artisan Direct Remuneration</li>
                    <li>• On-Chain Provenance Certificate</li>
                    <li>• Secure Web3 Escrow</li>
                    <li>• Global Insured Shipping</li>
                  </ul>
                  <p className="font-sans text-[10.5px] text-heritage-textMuted mt-3 leading-relaxed">
                    Each artifact carries an immutable certificate of origin directly empowering Levantine artisans.
                  </p>
                </div>

              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}