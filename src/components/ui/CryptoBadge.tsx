import { Bitcoin, Wallet, CircleDollarSign } from 'lucide-react';

export default function CryptoBadge({ label }: { label: string }) {
  const icon =
    label.toLowerCase().includes('bitcoin') ? <Bitcoin className="w-4 h-4" /> :
    label.toLowerCase().includes('usdt') ? <CircleDollarSign className="w-4 h-4" /> :
    <Wallet className="w-4 h-4" />;
  return (
    <span className="inline-flex items-center gap-1 text-xs border border-heritage-gold/40 px-2 py-1 rounded-sm">
      {icon}
      {label}
    </span>
  );
}