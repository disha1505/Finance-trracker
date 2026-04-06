import { Lightbulb, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { useMemo } from 'react';
import { useFinanceStore } from '../store/useFinanceStore';
import { monthlyComparison, spendingByCategory } from '../lib/analytics';
import { formatCurrency, formatMonthLabel } from '../lib/format';

export function Insights() {
  const transactions = useFinanceStore((s) => s.transactions);

  const insights = useMemo(() => {
    const byCat = spendingByCategory(transactions, 'expense');
    const top = byCat[0];
    const cmp = monthlyComparison(transactions);
    const diff = cmp.thisMonth - cmp.lastMonth;
    const diffPct =
      cmp.lastMonth > 0 ? Math.round((diff / cmp.lastMonth) * 100) : null;

    return {
      topCategory: top
        ? { name: top.name, amount: top.value }
        : null,
      cmp,
      diff,
      diffPct,
    };
  }, [transactions]);

  const items: { title: string; body: string; icon: typeof Lightbulb }[] = [];

  if (insights.topCategory) {
    items.push({
      title: 'Highest spending category',
      body: `${insights.topCategory.name} leads your expenses at ${formatCurrency(insights.topCategory.amount)} all time.`,
      icon: Lightbulb,
    });
  }

  items.push({
    title: 'Monthly comparison',
    body:
      insights.cmp.lastMonth === 0 && insights.cmp.thisMonth === 0
        ? `No expenses recorded for ${formatMonthLabel(insights.cmp.thisMonthKey)} or the prior month.`
        : `This month (${formatMonthLabel(insights.cmp.thisMonthKey)}): ${formatCurrency(insights.cmp.thisMonth)} expenses vs ${formatCurrency(insights.cmp.lastMonth)} last month.`,
    icon: Lightbulb,
  });

  if (insights.diffPct !== null && insights.cmp.lastMonth > 0) {
    const up = insights.diff > 0;
    items.push({
      title: up ? 'Spending velocity' : 'Spending improvement',
      body: up
        ? `Expenses are ${Math.abs(insights.diffPct)}% higher than last month — worth a quick budget check.`
        : `Expenses are ${Math.abs(insights.diffPct)}% lower than last month.`,
      icon: Lightbulb,
    });
  }

  if (transactions.length === 0) {
    return (
      <section className="rounded-2xl border border-dashed border-zinc-300 bg-zinc-50/50 p-8 text-center dark:border-zinc-600 dark:bg-zinc-900/30">
        <Lightbulb className="mx-auto h-8 w-8 text-[#4f6f91]" />
        <p className="mt-3 text-sm font-medium text-zinc-700 dark:text-zinc-300">
          No insights yet
        </p>
        <p className="mt-1 text-sm text-zinc-500">
          Import or add transactions to unlock spending insights.
        </p>
      </section>
    );
  }

  return (
    <section>
      <h2 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-zinc-50">
        Insights
      </h2>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, i) => (
          <li
            key={`${item.title}-${i}`}
            className="animate-fade-in flex gap-3 rounded-2xl border border-zinc-200/80 bg-white p-4 shadow-sm dark:border-zinc-700/80 dark:bg-zinc-900/50"
            style={{ animationDelay: `${i * 50}ms` }}
          >
            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#a4c4c7]/45 text-[#0a2f5a] dark:bg-[#0a2f5a]/35 dark:text-[#84acdd]">
              <item.icon className="h-4 w-4" aria-hidden />
            </span>
            <div>
              <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                {item.title}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {item.body}
              </p>
            </div>
          </li>
        ))}
        {insights.cmp.thisMonth > 0 && insights.cmp.lastMonth > 0 && (
          <li className="flex items-center justify-center rounded-2xl border border-[#84acdd]/60 bg-[#a4c4c7]/20 p-4 dark:border-[#7d9ab9]/50 dark:bg-[#0a2f5a]/30">
            <div className="flex items-center gap-2 text-sm font-medium text-[#0a2f5a] dark:text-[#84acdd]">
              {insights.diff <= 0 ? (
                <ArrowDownRight className="h-5 w-5" />
              ) : (
                <ArrowUpRight className="h-5 w-5" />
              )}
              <span>
                Month-over-month:{' '}
                {insights.diff <= 0 ? 'down' : 'up'}{' '}
                {formatCurrency(Math.abs(insights.diff))}
              </span>
            </div>
          </li>
        )}
      </ul>
    </section>
  );
}
