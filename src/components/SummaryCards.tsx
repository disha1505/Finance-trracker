import { TrendingDown, TrendingUp, Wallet } from 'lucide-react';
import { useMemo } from 'react';
import { useFinanceStore } from '../store/useFinanceStore';
import { computeTotals } from '../lib/analytics';
import { formatCurrency } from '../lib/format';

export function SummaryCards() {
  const transactions = useFinanceStore((s) => s.transactions);
  const { balance, income, expense } = useMemo(
    () => computeTotals(transactions),
    [transactions]
  );

  const cards = [
    {
      title: 'Total balance',
      value: formatCurrency(balance),
      sub: 'Income minus expenses (all time)',
      icon: Wallet,
      accent: 'from-[#a4c4c7]/45 to-[#84acdd]/20 text-[#0a2f5a] dark:text-[#84acdd]',
      border: 'border-[#84acdd]/60 dark:border-[#7d9ab9]/60',
    },
    {
      title: 'Income',
      value: formatCurrency(income),
      sub: 'Recorded inflows',
      icon: TrendingUp,
      accent: 'from-[#84acdd]/35 to-[#a4c4c7]/20 text-[#4f6f91] dark:text-[#84acdd]',
      border: 'border-[#84acdd]/60 dark:border-[#7d9ab9]/60',
    },
    {
      title: 'Expenses',
      value: formatCurrency(expense),
      sub: 'Recorded outflows',
      icon: TrendingDown,
      accent: 'from-[#7d9ab9]/35 to-[#0a2f5a]/15 text-[#0a2f5a] dark:text-[#84acdd]',
      border: 'border-[#7d9ab9]/60 dark:border-[#4f6f91]/70',
    },
  ];

  return (
    <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {cards.map((c, i) => (
        <div
          key={c.title}
          className={`animate-fade-in hover-lift group relative overflow-hidden rounded-2xl border bg-gradient-to-br ${c.accent} p-5 shadow-sm ${c.border}`}
          style={{ animationDelay: `${i * 60}ms` }}
        >
          <div className="pointer-events-none absolute inset-x-0 -top-16 h-28 bg-white/30 blur-2xl transition-opacity duration-300 group-hover:opacity-100 dark:bg-white/10" />
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
                {c.title}
              </p>
              <p className="mt-2 text-2xl font-semibold tabular-nums tracking-tight text-zinc-900 dark:text-zinc-50">
                {c.value}
              </p>
              <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-500">
                {c.sub}
              </p>
            </div>
            <span className="rounded-xl bg-white/60 p-2.5 text-current shadow-sm ring-1 ring-black/5 transition-transform duration-300 group-hover:scale-110 dark:bg-zinc-950/40 dark:ring-white/10">
              <c.icon className="h-5 w-5" aria-hidden />
            </span>
          </div>
        </div>
      ))}
    </section>
  );
}
