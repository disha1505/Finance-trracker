import type { Transaction } from '../types';

export function computeTotals(transactions: Transaction[]) {
  let income = 0;
  let expense = 0;
  for (const t of transactions) {
    if (t.type === 'income') income += t.amount;
    else expense += t.amount;
  }
  return {
    income,
    expense,
    balance: income - expense,
  };
}

/** Net balance at end of each month (cumulative), sorted by month key. */
export function balanceTrendByMonth(transactions: Transaction[]) {
  const byMonth = new Map<string, { income: number; expense: number }>();
  for (const t of transactions) {
    const key = t.date.slice(0, 7);
    const cur = byMonth.get(key) ?? { income: 0, expense: 0 };
    if (t.type === 'income') cur.income += t.amount;
    else cur.expense += t.amount;
    byMonth.set(key, cur);
  }
  const months = [...byMonth.keys()].sort();
  let cumulative = 0;
  return months.map((month) => {
    const { income, expense } = byMonth.get(month)!;
    cumulative += income - expense;
    return { month, label: month, balance: cumulative, income, expense };
  });
}

export function spendingByCategory(
  transactions: Transaction[],
  type: 'expense' | 'income' = 'expense'
) {
  const map = new Map<string, number>();
  for (const t of transactions) {
    if (t.type !== type) continue;
    map.set(t.category, (map.get(t.category) ?? 0) + t.amount);
  }
  return [...map.entries()]
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);
}

export function monthlyComparison(transactions: Transaction[]) {
  const now = new Date();
  const thisKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  const prev = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  const prevKey = `${prev.getFullYear()}-${String(prev.getMonth() + 1).padStart(2, '0')}`;

  function monthExpense(key: string) {
    return transactions
      .filter((t) => t.type === 'expense' && t.date.startsWith(key))
      .reduce((s, t) => s + t.amount, 0);
  }

  return {
    thisMonth: monthExpense(thisKey),
    lastMonth: monthExpense(prevKey),
    thisMonthKey: thisKey,
    prevMonthKey: prevKey,
  };
}
