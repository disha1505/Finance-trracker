import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useMemo, type ReactNode } from 'react';
import { useFinanceStore } from '../store/useFinanceStore';
import { balanceTrendByMonth } from '../lib/analytics';
import { formatCurrency, formatMonthLabel } from '../lib/format';

export function BalanceTrendChart() {
  const transactions = useFinanceStore((s) => s.transactions);
  const data = useMemo(
    () =>
      balanceTrendByMonth(transactions).map((d) => ({
        ...d,
        label: formatMonthLabel(d.month),
      })),
    [transactions]
  );

  if (data.length === 0) {
    return (
      <ChartShell title="Balance trend" subtitle="Cumulative net balance by month">
        <p className="py-16 text-center text-sm text-zinc-500">
          Add transactions with dates to see your balance trend.
        </p>
      </ChartShell>
    );
  }

  return (
    <ChartShell title="Balance trend" subtitle="Cumulative net balance by month">
      <div className="h-[280px] w-full min-w-0">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="balFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#84acdd" stopOpacity={0.45} />
                <stop offset="100%" stopColor="#84acdd" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              className="stroke-zinc-200 dark:stroke-zinc-700"
              vertical={false}
            />
            <XAxis
              dataKey="label"
              tick={{ fontSize: 11, fill: 'currentColor' }}
              className="text-zinc-500"
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              tick={{ fontSize: 11, fill: 'currentColor' }}
              className="text-zinc-500"
              tickFormatter={(v) =>
                new Intl.NumberFormat('en-IN', {
                  notation: 'compact',
                  maximumFractionDigits: 1,
                }).format(Number(v))
              }
              tickLine={false}
              axisLine={false}
              width={48}
            />
            <Tooltip
              contentStyle={{
                borderRadius: 12,
                border: '1px solid rgb(228 228 231)',
                boxShadow: '0 4px 12px rgb(0 0 0 / 0.08)',
              }}
              labelStyle={{ fontWeight: 600 }}
              formatter={(value: number) => [formatCurrency(value), 'Balance']}
            />
            <Area
              type="monotone"
              dataKey="balance"
              stroke="#0a2f5a"
              strokeWidth={2}
              fill="url(#balFill)"
              name="Balance"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </ChartShell>
  );
}

function ChartShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-zinc-200/80 bg-white p-5 shadow-sm dark:border-zinc-700/80 dark:bg-zinc-900/50">
      <div className="mb-4">
        <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
          {title}
        </h2>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">{subtitle}</p>
      </div>
      {children}
    </div>
  );
}
