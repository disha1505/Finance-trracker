import { useMemo } from 'react';
import { useFinanceStore } from '../store/useFinanceStore';
import type { Transaction } from '../types';

function sortList(
  list: Transaction[],
  sortBy: 'date' | 'amount',
  sortDir: 'asc' | 'desc'
): Transaction[] {
  const mul = sortDir === 'asc' ? 1 : -1;
  return [...list].sort((a, b) => {
    if (sortBy === 'date') {
      return (new Date(a.date).getTime() - new Date(b.date).getTime()) * mul;
    }
    return (a.amount - b.amount) * mul;
  });
}

export function useFilteredTransactions(): Transaction[] {
  const transactions = useFinanceStore((s) => s.transactions);
  const filterType = useFinanceStore((s) => s.filterType);
  const filterCategory = useFinanceStore((s) => s.filterCategory);
  const search = useFinanceStore((s) => s.search);
  const sortBy = useFinanceStore((s) => s.sortBy);
  const sortDir = useFinanceStore((s) => s.sortDir);

  return useMemo(() => {
    const q = search.trim().toLowerCase();
    let list = transactions.filter((t) => {
      if (filterType !== 'all' && t.type !== filterType) return false;
      if (filterCategory !== 'all' && t.category !== filterCategory)
        return false;
      if (q) {
        const hay = `${t.description} ${t.category}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    return sortList(list, sortBy, sortDir);
  }, [
    transactions,
    filterType,
    filterCategory,
    search,
    sortBy,
    sortDir,
  ]);
}
