import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Wallet, Mail, Lock, User as UserIcon } from 'lucide-react';
import { useAppDispatch } from '../store/hooks';
import { login } from '../store/authSlice';

const ADMIN_EMAIL = 'admin@gmail.com';

export default function AuthPage() {
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please fill in all required fields.');
      return;
    }

    const normalizedEmail = email.trim().toLowerCase();

    // تحديد الاسم: إذا أدمن، نعطيه اسم Admin، وإلا الاسم المدخل أو جزء من الإيميل
    const userName =
      normalizedEmail === ADMIN_EMAIL
        ? 'Admin'
        : name || normalizedEmail.split('@')[0];

    dispatch(
      login({
        name: userName,
        email: normalizedEmail,
      })
    );

    // التوجيه: الأدمن إلى الداشبورد، والمستخدم العادي إلى الصفحة الرئيسية
    if (normalizedEmail === ADMIN_EMAIL) {
      navigate('/dashboard');
    } else {
      navigate('/');
    }
  };

  const handleWallet = () => {
    dispatch(
      login({
        name: 'Web3 Collector',
        email: 'collector@zenobia.io',
        walletConnected: true,
        walletAddress: '0x7b2f...5fa',
      })
    );
    navigate('/');
  };

  return (
    <div className="bg-heritage-cream min-h-[calc(100vh-68px)] py-12 px-4">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto">
        <p className="font-display text-[11px] font-semibold tracking-[0.22em] text-heritage-textDark uppercase">
          THE BEAUTY OF ZENOBIA
        </p>
        <h1 className="font-serif text-[36px] md:text-[46px] font-medium text-heritage-textDark leading-[1.1] mt-2">
          Welcome to Zenobia Heritage <br />
          <em className="font-normal">or</em> Join the Craft Revival
        </h1>
        <p className="font-sans text-[12.5px] text-heritage-textMuted mt-3">
          Access the decentralized archive, artisan marketplace, and provenance registry.
        </p>
      </div>

      {/* Main Content */}
      <div className="max-w-[960px] mx-auto mt-10 flex flex-col lg:flex-row items-start justify-center gap-6">
        {/* Left: Form Card with hero5 background */}
        <div
          className="relative w-full lg:w-[460px] border border-heritage-gold/50 rounded-sm shadow-sm overflow-hidden"
          style={{
            backgroundImage: "url('/images/hero5.jpg')",
            backgroundSize: '100% 100%',
            backgroundRepeat: 'no-repeat',
          }}
        >
          <div className="p-7">
            {/* Tabs */}
            <div className="grid grid-cols-2 border border-heritage-gold/50 rounded-sm overflow-hidden mb-6 bg-[#D8C9B0]/50 p-1">
              <button
                type="button"
                onClick={() => setMode('signin')}
                className={`py-1.5 font-display text-[11px] font-semibold tracking-wider rounded-sm transition ${
                  mode === 'signin'
                    ? 'bg-heritage-navy text-heritage-cream'
                    : 'text-heritage-textDark hover:text-heritage-gold'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => setMode('signup')}
                className={`py-1.5 font-display text-[11px] font-semibold tracking-wider rounded-sm transition ${
                  mode === 'signup'
                    ? 'bg-heritage-navy text-heritage-cream'
                    : 'text-heritage-textDark hover:text-heritage-gold'
                }`}
              >
                Create Account
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === 'signup' && (
                <div>
                  <label className="block font-sans text-[11.5px] font-medium text-heritage-textDark mb-1">
                    Full Name
                  </label>
                  <div className="relative">
                    <UserIcon className="w-4 h-4 text-heritage-textMuted absolute left-3 top-2.5" />
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Amira Haddad"
                      className="w-full border border-heritage-gold/50 bg-white/85 pl-9 pr-3 py-2 text-[12.5px] text-heritage-textDark outline-none focus:border-heritage-gold rounded-sm"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block font-sans text-[11.5px] font-medium text-heritage-textDark mb-1">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-heritage-textMuted absolute left-3 top-2.5" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. amira.haddad@example.com"
                    className="w-full border border-heritage-gold/50 bg-white/85 pl-9 pr-3 py-2 text-[12.5px] text-heritage-textDark outline-none focus:border-heritage-gold rounded-sm"
                  />
                </div>
                <p className="font-sans text-[10px] text-heritage-textMuted mt-1">
                  Any valid email works. For Admin access use: <strong>{ADMIN_EMAIL}</strong>
                </p>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="font-sans text-[11.5px] font-medium text-heritage-textDark">
                    Password
                  </label>
                  <button type="button" className="font-sans text-[10.5px] text-heritage-textMuted hover:text-heritage-gold">
                    Forgot Password?
                  </button>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-heritage-textMuted absolute left-3 top-2.5" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••"
                    className="w-full border border-heritage-gold/50 bg-white/85 pl-9 pr-3 py-2 text-[12.5px] text-heritage-textDark outline-none focus:border-heritage-gold rounded-sm"
                  />
                </div>
              </div>

              {error && (
                <p className="font-sans text-[11px] text-red-600">{error}</p>
              )}

              <button
                type="submit"
                className="w-full bg-heritage-navy text-heritage-cream font-display text-[11.5px] font-semibold tracking-wider py-2.5 rounded-sm border border-heritage-gold/60 hover:bg-heritage-navyLight transition"
              >
                {mode === 'signin' ? 'Sign In' : 'Create Account'}
              </button>

              <div className="relative flex py-2 items-center">
                <div className="flex-grow border-t border-heritage-gold/40" />
                <span className="flex-shrink mx-4 font-display text-[10px] tracking-widest text-heritage-textMuted">
                  OR
                </span>
                <div className="flex-grow border-t border-heritage-gold/40" />
              </div>

              <button
                type="button"
                onClick={handleSubmit}
                className="w-full bg-heritage-gold text-white font-display text-[11.5px] font-semibold tracking-wider py-2.5 rounded-sm hover:bg-heritage-goldLight transition"
              >
                SIGN IN TO YOUR ACCOUNT
              </button>

              <div className="relative flex py-1 items-center">
                <div className="flex-grow border-t border-heritage-gold/40" />
                <span className="flex-shrink mx-4 font-display text-[9.5px] tracking-widest text-heritage-textMuted uppercase">
                  OR CONNECT WITH WEB3
                </span>
                <div className="flex-grow border-t border-heritage-gold/40" />
              </div>

              <button
                type="button"
                onClick={handleWallet}
                className="w-full border border-heritage-gold/60 bg-white/85 text-heritage-textDark font-sans text-[12px] font-medium py-2 rounded-sm flex items-center justify-center gap-2 hover:bg-heritage-beige transition"
              >
                <Wallet className="w-4 h-4 text-heritage-textDark" /> Connect Web3 Wallet
              </button>
              <p className="font-sans text-[10px] text-center text-heritage-textMuted">
                Supporting MetaMask, WalletConnect, or Solana
              </p>
            </form>

            <div className="mt-5 pt-4 border-t border-heritage-gold/30 text-center space-y-1.5">
              <p className="font-sans text-[11px] text-heritage-textMuted">
                Don&apos;t have an account?{' '}
                <button
                  type="button"
                  onClick={() => setMode('signup')}
                  className="text-heritage-textDark font-semibold underline hover:text-heritage-gold"
                >
                  Create an Account
                </button>
              </p>
              <p className="font-sans text-[11px] text-heritage-textMuted">
                New to Zenobia Heritage?{' '}
                <button
                  type="button"
                  onClick={() => setMode('signup')}
                  className="text-heritage-textDark font-semibold underline hover:text-heritage-gold"
                >
                  Sign up
                </button>
              </p>
            </div>
          </div>
        </div>

        {/* Right: Carpet Card with hero6 background */}
        <div
          className="relative w-full lg:w-[240px] border border-heritage-gold/50 rounded-sm overflow-hidden shadow-sm p-5 text-center"
          style={{
            backgroundImage: "url('/images/hero6.jpg')",
            backgroundSize: '100% 100%',
            backgroundRepeat: 'no-repeat',
          }}
        >
          <div className="flex items-center justify-center h-[260px]">
            {/* ضع اسم صورة السجادة الزرقاء عندك، مثلاً carpet-blue.jpg */}
            <img
              src="/public/images/loginrug.jpg"
              alt="Palmyra Blue Carpet"
              className="max-h-[240px] w-auto object-contain border border-heritage-gold/40"
            />
          </div>
          <p className="font-sans text-[11px] text-heritage-textDark leading-relaxed mt-3">
            An immutable bridge to Levantine craftsmanship
          </p>
          <p className="font-sans text-[10px] text-heritage-textMuted mt-1">
            On-chain provenance · <br />
            Direct artisan remuneration
          </p>
        </div>
      </div>
    </div>
  );
}