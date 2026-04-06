import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { useMemo } from 'react';
import { useFinanceStore } from '../store/useFinanceStore';
import { spendingByCategory } from '../lib/analytics';
import { formatCurrency } from '../lib/format';

const COLORS = [
  '#a4c4c7',
  '#84acdd',
  '#7d9ab9',
  '#0a2f5a',
  '#b3cdd1',
  '#9ab9e0',
  '#6f8ca9',
  '#133d6f',
  '#c2d9db',
];

export function SpendingBreakdownChart() {
  const transactions = useFinanceStore((s) => s.transactions);
  const data = useMemo(
    () => spendingByCategory(transactions, 'expense'),
    [transactions]
  );

  if (data.length === 0) {
    return (
      <div className="rounded-2xl border border-zinc-200/80 bg-white p-5 shadow-sm dark:border-zinc-700/80 dark:bg-zinc-900/50">
        <div className="mb-4">
          <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
            Spending by category
          </h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Share of expense totals
          </p>
        </div>
        <p className="py-16 text-center text-sm text-zinc-500">
          No expense transactions yet.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-zinc-200/80 bg-white p-5 shadow-sm dark:border-zinc-700/80 dark:bg-zinc-900/50">
      <div className="mb-4">
        <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
          Spending by category
        </h2>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          Share of expense totals
        </p>
      </div>
      <div className="flex flex-col items-center gap-6 lg:flex-row lg:items-start">
        <div className="h-[220px] w-full max-w-[280px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={56}
                outerRadius={88}
                paddingAngle={2}
              >
                {data.map((d, i) => (
                  <Cell key={d.name} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                formatter={(value: number) => formatCurrency(value)}
                contentStyle={{
                  borderRadius: 12,
                  border: '1px solid rgb(228 228 231)',
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <ul className="w-full flex-1 space-y-2 text-sm">
          {data.map((d, i) => {
            const total = data.reduce((s, x) => s + x.value, 0);
            const pct = total ? Math.round((d.value / total) * 100) : 0;
            return (
              <li
                key={d.name}
                className="flex items-center justify-between gap-3 rounded-xl border border-zinc-100 bg-zinc-50/80 px-3 py-2 dark:border-zinc-800 dark:bg-zinc-950/50"
              >
                <span className="flex items-center gap-2 min-w-0">
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: COLORS[i % COLORS.length] }}
                  />
                  <span className="truncate font-medium text-zinc-800 dark:text-zinc-200">
                    {d.name}
                  </span>
                </span>
                <span className="shrink-0 tabular-nums text-zinc-600 dark:text-zinc-400">
                  {formatCurrency(d.value)}{' '}
                  <span className="text-zinc-400 dark:text-zinc-500">({pct}%)</span>
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
