import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';
import { Product } from '../../types';
import { useAppDispatch } from '../../store/hooks';
import { addToCart } from '../../store/cartSlice';

export default function ProductCard({ product }: { product: Product }) {
  const dispatch = useAppDispatch();

  return (
    <div className="flex flex-col bg-heritage-cream relative">

      {/* القوس: أصغر على الموبايل، عادي على الشاشات الكبيرة */}
      <Link
        to={`/product/${product.id}`}
        className="relative block w-full h-[135px] sm:h-[200px] md:h-[230px]"
      >
        <svg viewBox="0 0 260 230" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
          <path
            d="M 3 230
               L 3 118
               C 3 68, 32 38, 76 29
               C 106 23, 117 8, 130 2
               C 143 8, 154 23, 184 29
               C 228 38, 257 68, 257 118
               L 257 230
               L 3 230 Z"
            fill="#F6F5F0"
            stroke="#CBB894"
            strokeWidth="1.2"
          />
        </svg>

        {/* الصورة داخل القوس */}
        <div className="relative z-10 w-full h-full flex items-center justify-center px-3 sm:px-6 pt-5 sm:pt-8 pb-2 sm:pb-3">
          <img
            src={product.image}
            alt={product.name}
            className="max-h-[85px] sm:max-h-[130px] md:max-h-[150px] max-w-[85%] object-contain mix-blend-multiply"
          />
        </div>

        {/* الإطار الداخلي المزدوج */}
        <svg
          viewBox="0 0 260 230"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full pointer-events-none z-20"
        >
          <path
            d="M 9 224
               L 9 120
               C 9 73, 36 44, 78 35
               C 107 29, 118 15, 130 9
               C 142 15, 153 29, 182 35
               C 224 44, 251 73, 251 120
               L 251 224
               L 9 224 Z"
            fill="none"
            stroke="#CBB894"
            strokeWidth="0.7"
            opacity="0.8"
          />
        </svg>
      </Link>

      {/* معلومات المنتج */}
      <div className="relative px-2 sm:px-3 pb-2 sm:pb-3 pt-1.5 sm:pt-2 border-x border-b border-[#CBB894]">
        <Link to={`/product/${product.id}`}>
          <h3 className="font-sans font-semibold text-[10px] sm:text-[11px] md:text-[11.5px] text-heritage-textDark leading-[1.25] line-clamp-2 min-h-[26px] sm:min-h-[30px]">
            {product.name}
          </h3>
        </Link>

        <p className="font-sans text-[9px] sm:text-[10px] md:text-[10.5px] text-heritage-textMuted mt-1">
          ${product.priceUSD} / {product.priceETH} ETH
        </p>

        {/* النجوم */}
        <div className="flex items-center gap-0.5 mt-1 text-heritage-gold">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="w-2 h-2 sm:w-2.5 sm:h-2.5 fill-current" />
          ))}
          <span className="font-sans text-[8px] sm:text-[9.5px] text-heritage-textMuted ml-0.5 sm:ml-1">
            ({product.reviewsCount})
          </span>
        </div>

        {/* الأزرار: أصغر على الموبايل وتظل جنب بعض */}
        <div className="flex items-center gap-1 sm:gap-1.5 mt-1.5 sm:mt-2">
          <button
            onClick={() => dispatch(addToCart(product))}
            className="flex-1 bg-[#FAF8F2] border border-heritage-gold/50 text-heritage-textDark font-sans text-[8px] sm:text-[9px] md:text-[9.5px] font-medium py-1 rounded-sm hover:bg-heritage-beige transition leading-tight"
          >
            Add to Cart
          </button>
          <button className="flex-1 bg-[#B38B44] text-white font-sans text-[8px] sm:text-[9px] md:text-[9.5px] font-medium py-1 rounded-sm hover:bg-heritage-goldLight transition leading-tight">
            Buy with Crypto
          </button>
        </div>
      </div>
    </div>
  );
}