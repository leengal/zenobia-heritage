import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Users, Package, ShoppingCart, Award, Archive, Settings,
  Search, Bell, TrendingUp, LogOut, ChevronDown, Menu, X
} from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { updateOrderStatus, resetDashboard } from '../store/dashboardSlice';
import { logout } from '../store/authSlice';
import { OrderStatus } from '../types';
import { mockProducts } from '../data/mockProducts';

const navItems = [
  { label: 'Overview', icon: LayoutDashboard },
  { label: 'Artisans', icon: Users },
  { label: 'Heritage Products', icon: Package },
  { label: 'Orders & Crypto Escrow', icon: ShoppingCart },
  { label: 'On-Chain Certificates', icon: Award },
  { label: 'Provenance Archive', icon: Archive },
  { label: 'Settings', icon: Settings },
];

const chartData = [
  { month: 'Jan', usd: 10, eth: 6 },
  { month: 'Feb', usd: 22, eth: 10 },
  { month: 'Mar', usd: 18, eth: 8 },
  { month: 'Apr', usd: 34, eth: 14 },
  { month: 'May', usd: 28, eth: 12 },
  { month: 'Jun', usd: 42, eth: 18 },
  { month: 'Jul', usd: 36, eth: 15 },
  { month: 'Aug', usd: 52, eth: 22 },
  { month: 'Sep', usd: 45, eth: 19 },
  { month: 'Oct', usd: 58, eth: 25 },
  { month: 'Nov', usd: 50, eth: 22 },
  { month: 'Dec', usd: 66, eth: 28 },
];

// تمت إضافة القسم الخامس هنا مع اللون #292f17
const breakdown = [
  { label: 'Textiles & Brocades', pct: 63, color: '#112233' },
  { label: 'Brassware & Woodwork', pct: 50, color: '#B68F40' },
  { label: 'Fine Art & Apothecary', pct: 35, color: '#8C1D18' },
  { label: 'Damascene Woodwork & Instruments', pct: 28, color: '#6B4F2A' },
  { label: 'Heritage Artifacts', pct: 18, color: '#292f17' },
];

const productCategories = [
  '01 / TEXTILES & BROCADES',
  '02 / BRASSWARE, WOODWORK & LIGHTING',
  '03 / FINE ART PRINTS & APOTHECARY',
  '04 / DAMASCENE WOODWORK & INSTRUMENTS',
  '05 / ARCHITECTURAL & HERITAGE ARTIFACTS',
];

export default function DashboardPage() {
  const {
    totalSalesUSD, totalSalesETH, activeArtisans, mintedCertificates,
    pendingOrders, pendingETH, monthlyGrowth, revenueUSD, revenueETH, orders
  } = useAppSelector((s) => s.dashboard);
  const user = useAppSelector((s) => s.auth.user);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [activeNav, setActiveNav] = useState('Overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // 🔒 حماية الأدمن
  if (!user || user.email !== 'admin@gmail.com') {
    return <Navigate to="/" replace />;
  }

  const handleLogout = () => {
    dispatch(logout());
    navigate('/auth');
  };

  return (
    <div className="min-h-screen flex bg-heritage-cream relative">

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`fixed md:sticky top-0 left-0 h-screen w-[240px] shrink-0 text-heritage-cream flex flex-col justify-between overflow-hidden z-50 transition-transform duration-300
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}
        style={{
          backgroundImage: "url('/images/hero7.jpg')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-[#0E2238]/80 pointer-events-none" />

        <div className="relative z-10 flex flex-col h-full justify-between">
          <div>
            <div className="p-4 border-b border-heritage-gold/30 flex items-center justify-between">
              <img src="/images/logo.png" alt="Zenobia Heritage" className="h-16 w-auto object-contain" />
              <button onClick={() => setSidebarOpen(false)} className="md:hidden text-heritage-cream">
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="p-3 space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = activeNav === item.label;
                return (
                  <button
                    key={item.label}
                    onClick={() => {
                      setActiveNav(item.label);
                      setSidebarOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-2 text-[12px] font-sans rounded-sm transition text-left ${
                      active
                        ? 'bg-heritage-gold/25 text-heritage-goldLight border-l-2 border-heritage-gold'
                        : 'text-heritage-cream/80 hover:bg-white/5'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    {item.label}
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="p-4 border-t border-heritage-gold/30 text-[10px]">
            <p className="font-semibold text-heritage-cream">Admin: {user.name || 'Leen Nidal Galout'}</p>
            <p className="text-heritage-cream/60">Connected: 0x7b2f...5fa</p>
            <div className="flex gap-3 mt-2.5">
              <Link to="/" className="text-heritage-goldLight underline">Store</Link>
              <button onClick={handleLogout} className="flex items-center gap-1 text-red-300 hover:text-red-200">
                <LogOut className="w-3 h-3" /> Logout
              </button>
            </div>
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 min-w-0 p-4 sm:p-6 overflow-x-hidden">

        {/* Header */}
        <header className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="md:hidden text-heritage-textDark border border-heritage-gold/40 p-1.5 rounded-sm bg-white"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <h1 className="font-serif text-[20px] sm:text-[24px] text-heritage-textDark leading-tight">
                Welcome back, {user.name || 'Leen Nidal Galout'}
              </h1>
              <p className="font-sans text-[10.5px] sm:text-[11px] text-heritage-textMuted">
                Friday, January 1, 2027
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <div className="flex items-center gap-2 border border-heritage-gold/40 bg-white px-2.5 sm:px-3 py-1.5 rounded-sm">
              <Search className="w-4 h-4 text-heritage-textMuted shrink-0" />
              <input
                placeholder="Search products, artisans..."
                className="font-sans text-[11px] outline-none bg-transparent w-32 sm:w-48"
              />
            </div>

            <span className="hidden sm:inline-block text-[10px] font-display tracking-wide border border-heritage-gold/40 bg-white px-2.5 py-1.5 rounded-sm text-heritage-textDark">
              Mainnet: Ethereum / Solana / TON
            </span>

            <Bell className="w-4 h-4 text-heritage-textDark cursor-pointer" />
          </div>
        </header>

        {/* ================= OVERVIEW ================= */}
        {activeNav === 'Overview' && (
          <>
            {/* 4 Stat Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4 mb-5">
              <StatCard
                title="TOTAL SALES (USD & CRYPTO)"
                value={`$${totalSalesUSD.toLocaleString()} USD / ${totalSalesETH} ETH`}
                sub={`+${monthlyGrowth}% this month`}
                icon={TrendingUp}
              />
              <StatCard
                title="ACTIVE ARTISANS"
                value={`${activeArtisans} Artisans`}
                sub="+12 new this quarter"
                extra="Levantine & Syrian Workshops"
                icon={Users}
              />
              <StatCard
                title="MINTED PROVENANCE CERTIFICATES"
                value={`${mintedCertificates.toLocaleString()} Certificates`}
                sub="100% on-chain verified"
                icon={Award}
              />
              <StatCard
                title="PENDING ORDERS & ESCROW"
                value={`${pendingOrders} Pending / ${pendingETH} ETH`}
                sub="Secure Multi-Crypto"
                icon={ShoppingCart}
              />
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 mb-5">
              <div className="xl:col-span-2 border border-heritage-gold/40 p-4 sm:p-5 bg-white/70 rounded-sm">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="font-serif text-[16px] sm:text-[18px] text-heritage-textDark">Sales & Crypto Volume</h2>
                  <button className="flex items-center gap-1 text-[10.5px] font-display border border-heritage-gold/40 px-2.5 py-1 bg-white rounded-sm">
                    Month <ChevronDown className="w-3 h-3" />
                  </button>
                </div>

                <div className="flex items-center gap-4 text-[9.5px] font-display text-heritage-textMuted mb-3 justify-end">
                  <span className="flex items-center gap-1">
                    <span className="w-2.5 h-2.5 rounded-full bg-heritage-gold inline-block" /> USD
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-2.5 h-2.5 rounded-full bg-heritage-navy inline-block" /> Crypto ETH/USDT
                  </span>
                </div>

                <div className="h-40 sm:h-44 flex items-end gap-1 sm:gap-2 border-b border-heritage-gold/30 pb-1">
                  {chartData.map((d) => (
                    <div key={d.month} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                      <div className="w-full flex items-end justify-center gap-0.5 h-full">
                        <div className="w-1/2 bg-heritage-gold/70 rounded-t-sm" style={{ height: `${(d.usd / 66) * 100}%` }} />
                        <div className="w-1/2 bg-heritage-navy/80 rounded-t-sm" style={{ height: `${(d.eth / 28) * 100}%` }} />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex justify-between text-[8px] sm:text-[9.5px] font-display text-heritage-textMuted mt-1.5 px-1">
                  {chartData.map((d) => (
                    <span key={d.month}>{d.month}</span>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mt-4 pt-3 border-t border-heritage-gold/30 text-[10px] sm:text-[10.5px]">
                  <div>
                    <p className="text-heritage-textMuted">Monthly Growth</p>
                    <p className="font-semibold text-green-700 mt-0.5">+{monthlyGrowth}% this month</p>
                  </div>
                  <div>
                    <p className="text-heritage-textMuted">Revenue Breakdowns</p>
                    <p className="font-semibold text-heritage-textDark mt-0.5">
                      ${revenueUSD.toLocaleString()} / {revenueETH} ETH
                    </p>
                  </div>
                  <div>
                    <p className="text-heritage-textMuted">Key Metrics</p>
                    <p className="font-semibold text-heritage-textDark mt-0.5">
                      Levantine Craft Trade Volume
                    </p>
                  </div>
                </div>
              </div>

              {/* Artisan Craft Breakdown */}
              <div className="border border-heritage-gold/40 p-4 sm:p-5 bg-white/70 rounded-sm">
                <h2 className="font-serif text-[16px] sm:text-[18px] text-heritage-textDark mb-4">
                  Artisan Craft Breakdown
                </h2>

                <div className="flex items-center gap-4 mb-5">
                  <div
                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-full shrink-0"
                    style={{
                      background:
  'conic-gradient(#112233 0% 30%, #B68F40 30% 52%, #8C1D18 52% 72%, #6B4F2A 72% 86%, #292f17 86% 100%)',
                      mask: 'radial-gradient(circle, transparent 45%, black 46%)',
                      WebkitMask: 'radial-gradient(circle, transparent 45%, black 46%)',
                    }}
                  />
                  <div className="space-y-1.5 text-[10px] sm:text-[10.5px] font-sans text-heritage-textDark">
                    {breakdown.map((b) => (
                      <div key={b.label} className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: b.color }} />
                        {b.label}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  {breakdown.map((b) => (
                    <div key={b.label}>
                      <div className="flex justify-between text-[10.5px] sm:text-[11px] font-sans mb-1">
                        <span className="text-heritage-textDark">{b.label}</span>
                        <span className="font-semibold text-heritage-textDark">{b.pct}%</span>
                      </div>
                      <div className="h-2 bg-heritage-beige/60 rounded-full overflow-hidden">
                        <div className="h-full rounded-full" style={{ width: `${b.pct}%`, backgroundColor: b.color }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Recent Orders */}
            <div className="border border-heritage-gold/40 p-4 sm:p-5 bg-white/70 rounded-sm">
              <div className="flex flex-wrap justify-between items-center gap-2 mb-4">
                <h2 className="font-serif text-[16px] sm:text-[18px] text-heritage-textDark">
                  Recent Orders & Artisan Payouts
                </h2>
                <button
                  onClick={() => dispatch(resetDashboard())}
                  className="text-[10px] font-display text-red-600 underline"
                >
                  Reset Demo Data
                </button>
              </div>

              <div className="hidden sm:block overflow-x-auto">
                <table className="w-full text-[11.5px] font-sans">
                  <thead className="text-[9.5px] font-display tracking-wider text-heritage-textMuted border-b border-heritage-gold/40">
                    <tr>
                      <th className="text-left py-2">ORDER ID</th>
                      <th className="text-left py-2">ARTIFACT / PRODUCT</th>
                      <th className="text-left py-2">ARTISAN</th>
                      <th className="text-left py-2">AMOUNT</th>
                      <th className="text-left py-2">STATUS</th>
                      <th className="text-left py-2">TX</th>
                      <th className="text-left py-2">ACTIONS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((o) => (
                      <tr key={o.id} className="border-b border-heritage-gold/15">
                        <td className="py-2.5 text-heritage-textDark font-medium">{o.id}</td>
                        <td className="py-2.5 text-heritage-textDark">{o.productName}</td>
                        <td className="py-2.5 text-heritage-textMuted">{o.artisan}</td>
                        <td className="py-2.5">
                          <p className="font-semibold text-heritage-textDark">${o.amountUSD}</p>
                          <p className="text-[9.5px] text-heritage-textMuted">{o.amountETH} ETH</p>
                        </td>
                        <td className="py-2.5"><StatusBadge status={o.status} /></td>
                        <td className="py-2.5 text-[10.5px] text-heritage-textMuted">{o.txHash}</td>
                        <td className="py-2.5">
                          <select
                            value={o.status}
                            onChange={(e) =>
                              dispatch(updateOrderStatus({ id: o.id, status: e.target.value as OrderStatus }))
                            }
                            className="text-[10.5px] font-display border border-heritage-gold/50 px-2 py-1 bg-white rounded-sm outline-none"
                          >
                            <option value="Completed">Completed</option>
                            <option value="In Escrow">In Escrow</option>
                            <option value="Pending Verification">Pending Verification</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="sm:hidden space-y-3">
                {orders.map((o) => (
                  <div key={o.id} className="border border-heritage-gold/35 rounded-sm p-3 bg-white/80">
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="font-display text-[10px] font-semibold text-heritage-textDark">{o.id}</span>
                      <StatusBadge status={o.status} />
                    </div>
                    <p className="font-sans font-semibold text-[11.5px] text-heritage-textDark leading-snug">{o.productName}</p>
                    <p className="font-sans text-[10.5px] text-heritage-textMuted mt-0.5">Artisan: {o.artisan}</p>
                    <div className="flex items-center justify-between mt-2 pt-2 border-t border-heritage-gold/20">
                      <div>
                        <p className="font-sans font-semibold text-[11.5px] text-heritage-textDark">${o.amountUSD}</p>
                        <p className="font-sans text-[9.5px] text-heritage-textMuted">{o.amountETH} ETH</p>
                      </div>
                      <div className="text-right">
                        <p className="font-sans text-[9.5px] text-heritage-textMuted">Tx: {o.txHash}</p>
                      </div>
                    </div>
                    <div className="mt-2">
                      <select
                        value={o.status}
                        onChange={(e) =>
                          dispatch(updateOrderStatus({ id: o.id, status: e.target.value as OrderStatus }))
                        }
                        className="w-full text-[10.5px] font-display border border-heritage-gold/50 px-2 py-1.5 bg-white rounded-sm outline-none"
                      >
                        <option value="Completed">Completed</option>
                        <option value="In Escrow">In Escrow</option>
                        <option value="Pending Verification">Pending Verification</option>
                      </select>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {/* ================= HERITAGE PRODUCTS ================= */}
        {activeNav === 'Heritage Products' && (
          <div className="space-y-5">
            {productCategories.map((cat) => {
              const items = mockProducts.filter((p) => p.category === cat);
              if (!items.length) return null;
              const isFifth = cat.startsWith('05');
              return (
                <div
                  key={cat}
                  className={`border p-4 sm:p-5 rounded-sm bg-white/70 ${isFifth ? 'border-[#292f17]' : 'border-heritage-gold/40'}`}
                  style={isFifth ? { backgroundColor: '#292f17' } : undefined}
                >
                  <h3
                    className={`font-display text-[12px] font-semibold tracking-wider uppercase mb-3 ${isFifth ? 'text-[#F6F5F0]' : 'text-heritage-gold'}`}
                  >
                    {cat} ({items.length})
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    {items.map((p) => (
                      <div
                        key={p.id}
                        className={`border rounded-sm p-3 flex items-center gap-3 ${
                          isFifth
                            ? 'border-[#F6F5F0]/30 bg-[#1f2412]'
                            : 'border-heritage-gold/35 bg-[#FAF8F2]'
                        }`}
                      >
                        <img
                          src={p.image}
                          alt={p.name}
                          className="w-12 h-12 object-contain bg-white border border-heritage-gold/20 rounded-sm shrink-0"
                        />
                        <div className="min-w-0">
                          <p className={`font-sans font-semibold text-[11px] line-clamp-1 ${isFifth ? 'text-[#F6F5F0]' : 'text-heritage-textDark'}`}>
                            {p.name}
                          </p>
                          <p className={`font-sans text-[10px] ${isFifth ? 'text-[#D4D4C8]' : 'text-heritage-textMuted'}`}>
                            ${p.priceUSD} / {p.priceETH} ETH
                          </p>
                          <p className={`font-sans text-[9.5px] ${isFifth ? 'text-[#D4D4C8]' : 'text-heritage-textMuted'}`}>
                            {p.artisan}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {activeNav !== 'Overview' && activeNav !== 'Heritage Products' && (
          <div className="border border-heritage-gold/40 p-6 bg-white/70 rounded-sm text-center">
            <p className="font-serif text-[18px] text-heritage-textDark">{activeNav}</p>
            <p className="font-sans text-[11.5px] text-heritage-textMuted mt-2">
              This section is under construction or ready for your custom data.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}

function StatCard({
  title, value, sub, extra, icon: Icon,
}: {
  title: string;
  value: string;
  sub: string;
  extra?: string;
  icon: React.ElementType;
}) {
  return (
    <div
      className="relative border border-heritage-gold/50 p-4 rounded-sm overflow-hidden"
      style={{
        backgroundImage: "url('/images/hero8.jpg')",
        backgroundSize: '100% 100%',
      }}
    >
      <div className="flex justify-between items-start gap-2">
        <p className="font-display text-[8.5px] sm:text-[9px] tracking-[0.12em] text-heritage-textMuted uppercase">
          {title}
        </p>
        <Icon className="w-4 h-4 text-heritage-gold shrink-0" />
      </div>
      <p className="font-serif text-[18px] sm:text-[20px] text-heritage-textDark mt-2 leading-tight">
        {value}
      </p>
      <p className="font-sans text-[10px] text-green-700 mt-1">{sub}</p>
      {extra && <p className="font-sans text-[9.5px] text-heritage-textMuted mt-1">{extra}</p>}
    </div>
  );
}

function StatusBadge({ status }: { status: OrderStatus }) {
  const styles: Record<OrderStatus, string> = {
    'Completed': 'bg-[#1F4E79] text-white',
    'In Escrow': 'bg-[#B68F40] text-white',
    'Pending Verification': 'bg-[#8C1D18] text-white',
  };
  const labels: Record<OrderStatus, string> = {
    'Completed': 'Completed',
    'In Escrow': 'In Escrow',
    'Pending Verification': 'Pending',
  };
  return (
    <span className={`inline-block text-[8.5px] sm:text-[9.5px] font-display px-2 py-0.5 rounded-full whitespace-nowrap ${styles[status]}`}>
      {labels[status]}
    </span>
  );
}