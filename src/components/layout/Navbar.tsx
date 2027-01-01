import { useState, useRef, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, Search, ChevronDown, Menu, X } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { CURRENCIES, CurrencyCode, setCurrency } from '../../store/currencySlice';

const currencyOrder: CurrencyCode[] = ['USD', 'SYP', 'TRY', 'AED'];

export default function Navbar() {
  const dispatch = useAppDispatch();
  const currentCurrency = useAppSelector((s) => s.currency.current);
  const cartCount = useAppSelector((s) =>
    s.cart.items.reduce((sum, i) => sum + i.quantity, 0)
  );
  const user = useAppSelector((s) => s.auth.user);

  const [open, setOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const scrollToSection = (sectionId: string) => {
    setMobileMenu(false);
    if (location.pathname === '/') {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      navigate('/');
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 300);
    }
  };

  return (
    <header className="w-full bg-heritage-navy border-b border-heritage-gold/40 sticky top-0 z-50 shadow-sm">
      <div className="max-w-[1280px] mx-auto pl-2 sm:pl-4 pr-4 sm:pr-6 h-[60px] sm:h-[68px] flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex items-center h-full shrink-0">
          <img
            src="/images/logo.png"
            alt="Zenobia Heritage"
            className="h-[52px] sm:h-[72px] w-auto object-contain"
            style={{ transform: 'scale(1.1)', transformOrigin: 'left center' }}
          />
        </Link>

        {/* Desktop Links */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-8 font-sans text-[13px] lg:text-[14px] font-medium text-heritage-cream">
          <button onClick={() => scrollToSection('collections')} className="hover:text-heritage-goldLight transition-colors">
            Collections
          </button>
          <button onClick={() => scrollToSection('archive')} className="hover:text-heritage-goldLight transition-colors">
            Archive
          </button>
          <button onClick={() => scrollToSection('contact')} className="hover:text-heritage-goldLight transition-colors">
            Contact Us
          </button>
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-3 sm:gap-4">

          {/* Currency Switcher */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setOpen((v) => !v)}
              className="flex items-center gap-1.5 border border-heritage-gold/60 bg-heritage-navyLight/40 px-2 sm:px-3 py-1 rounded-sm font-display text-[10px] sm:text-[11px] font-medium tracking-wider text-heritage-cream hover:border-heritage-goldLight transition"
            >
              <span>{CURRENCIES[currentCurrency].label}</span>
              <ChevronDown className="w-3 h-3 text-heritage-goldLight" />
            </button>

            {open && (
              <div className="absolute right-0 mt-2 w-32 bg-heritage-cream border border-heritage-gold/50 shadow-lg rounded-sm z-50">
                {currencyOrder.map((code) => (
                  <button
                    key={code}
                    onClick={() => {
                      dispatch(setCurrency(code));
                      setOpen(false);
                    }}
                    className={`w-full text-left px-3 py-2 font-display text-[11px] tracking-wider transition ${
                      currentCurrency === code
                        ? 'bg-heritage-gold text-white'
                        : 'hover:bg-heritage-beige text-heritage-textDark'
                    }`}
                  >
                    {CURRENCIES[code].label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Cart */}
          <Link to="/cart" className="relative text-heritage-cream hover:text-heritage-goldLight transition">
            <ShoppingCart className="w-[18px] h-[18px]" strokeWidth={1.7} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-heritage-gold text-white text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>

          {/* Account */}
          <Link
            to={user?.email === 'admin@gmail.com' ? '/dashboard' : '/auth'}
            className="text-heritage-cream hover:text-heritage-goldLight transition"
          >
            <User className="w-[18px] h-[18px]" strokeWidth={1.7} />
          </Link>

          {/* Search - مخفي على الموبايل الصغير */}
          <button className="hidden sm:block text-heritage-cream hover:text-heritage-goldLight transition">
            <Search className="w-[18px] h-[18px]" strokeWidth={1.7} />
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenu((v) => !v)}
            className="md:hidden text-heritage-cream"
            aria-label="Toggle menu"
          >
            {mobileMenu ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenu && (
        <div className="md:hidden bg-heritage-navy border-t border-heritage-gold/30 px-6 py-4 space-y-3 font-sans text-[14px] text-heritage-cream">
          <button onClick={() => scrollToSection('collections')} className="block w-full text-left hover:text-heritage-goldLight">
            Collections
          </button>
          <button onClick={() => scrollToSection('archive')} className="block w-full text-left hover:text-heritage-goldLight">
            Archive
          </button>
          <button onClick={() => scrollToSection('contact')} className="block w-full text-left hover:text-heritage-goldLight">
            Contact Us
          </button>
        </div>
      )}
    </header>
  );
}