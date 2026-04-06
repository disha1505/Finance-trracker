import { useState } from 'react';
import { Pencil, Plus, Search } from 'lucide-react';
import { useFinanceStore } from '../store/useFinanceStore';
import { useFilteredTransactions } from '../hooks/useFilteredTransactions';
import { formatCurrency } from '../lib/format';
import { CATEGORIES } from '../data/mockTransactions';
import { TransactionModal } from './TransactionModal';
import type { Transaction } from '../types';

export function TransactionsSection() {
  const role = useFinanceStore((s) => s.role);
  const filterType = useFinanceStore((s) => s.filterType);
  const setFilterType = useFinanceStore((s) => s.setFilterType);
  const filterCategory = useFinanceStore((s) => s.filterCategory);
  const setFilterCategory = useFinanceStore((s) => s.setFilterCategory);
  const search = useFinanceStore((s) => s.search);
  const setSearch = useFinanceStore((s) => s.setSearch);
  const sortBy = useFinanceStore((s) => s.sortBy);
  const sortDir = useFinanceStore((s) => s.sortDir);
  const setSort = useFinanceStore((s) => s.setSort);
  const transactions = useFilteredTransactions();

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Transaction | null>(null);

  const isAdmin = role === 'admin';

  function openNew() {
    setEditing(null);
    setModalOpen(true);
  }

  function openEdit(t: Transaction) {
    setEditing(t);
    setModalOpen(true);
  }

  function closeModal() {
    setModalOpen(false);
    setEditing(null);
  }

  return (
    <section className="hover-lift rounded-2xl border border-zinc-200/80 bg-white shadow-sm dark:border-zinc-700/80 dark:bg-zinc-900/50">
      <div className="flex flex-col gap-4 border-b border-zinc-200/80 p-5 dark:border-zinc-700/80 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
            Transactions
          </h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Filter, sort, and search your activity.
          </p>
        </div>
        {isAdmin && (
          <button
            type="button"
            onClick={openNew}
            className="pressable inline-flex items-center justify-center gap-2 rounded-xl bg-[#0a2f5a] px-4 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-[#08284c]"
          >
            <Plus className="h-4 w-4" aria-hidden />
            Add transaction
          </button>
        )}
      </div>

      <div className="flex flex-col gap-3 border-b border-zinc-200/80 p-4 dark:border-zinc-700/80 lg:flex-row lg:flex-wrap lg:items-end">
        <label className="flex min-w-[200px] flex-1 flex-col gap-1">
          <span className="text-xs font-medium uppercase tracking-wide text-zinc-500">
            Search
          </span>
          <span className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Description or category…"
              className="w-full rounded-xl border border-zinc-200 bg-zinc-50/80 py-2 pl-9 pr-3 text-sm dark:border-zinc-600 dark:bg-zinc-950"
            />
          </span>
        </label>

        <label className="flex min-w-[140px] flex-col gap-1">
          <span className="text-xs font-medium uppercase tracking-wide text-zinc-500">
            Type
          </span>
          <select
            value={filterType}
            onChange={(e) =>
              setFilterType(e.target.value as 'all' | 'income' | 'expense')
            }
            className="rounded-xl border border-zinc-200 bg-zinc-50/80 px-3 py-2 text-sm dark:border-zinc-600 dark:bg-zinc-950"
          >
            <option value="all">All</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </label>

        <label className="flex min-w-[160px] flex-col gap-1">
          <span className="text-xs font-medium uppercase tracking-wide text-zinc-500">
            Category
          </span>
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="rounded-xl border border-zinc-200 bg-zinc-50/80 px-3 py-2 text-sm dark:border-zinc-600 dark:bg-zinc-950"
          >
            <option value="all">All categories</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>

        <label className="flex min-w-[140px] flex-col gap-1">
          <span className="text-xs font-medium uppercase tracking-wide text-zinc-500">
            Sort by
          </span>
          <select
            value={`${sortBy}-${sortDir}`}
            onChange={(e) => {
              const [by, dir] = e.target.value.split('-') as [
                'date' | 'amount',
                'asc' | 'desc',
              ];
              setSort(by, dir);
            }}
            className="rounded-xl border border-zinc-200 bg-zinc-50/80 px-3 py-2 text-sm dark:border-zinc-600 dark:bg-zinc-950"
          >
            <option value="date-desc">Date (newest)</option>
            <option value="date-asc">Date (oldest)</option>
            <option value="amount-desc">Amount (high)</option>
            <option value="amount-asc">Amount (low)</option>
          </select>
        </label>
      </div>

      <div className="overflow-x-auto">
        {transactions.length === 0 ? (
          <div className="px-6 py-16 text-center">
            <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
              No transactions match your filters
            </p>
            <p className="mt-1 text-sm text-zinc-500">
              Try clearing search or widening filters.
            </p>
          </div>
        ) : (
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-zinc-200 bg-zinc-50/90 text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:border-zinc-700 dark:bg-zinc-950/80 dark:text-zinc-400">
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Description</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Type</th>
                <th className="px-4 py-3 text-right">Amount</th>
                {isAdmin && <th className="px-4 py-3 text-right">Actions</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
              {transactions.map((t) => (
                <tr
                  key={t.id}
                  className="transition-all duration-150 hover:bg-zinc-50/80 hover:translate-x-[1px] dark:hover:bg-zinc-800/40"
                >
                  <td className="whitespace-nowrap px-4 py-3 tabular-nums text-zinc-600 dark:text-zinc-400">
                    {t.date}
                  </td>
                  <td className="max-w-[200px] truncate px-4 py-3 text-zinc-800 dark:text-zinc-200">
                    {t.description}
                  </td>
                  <td className="px-4 py-3">
                    <span className="inline-flex rounded-lg bg-zinc-100 px-2 py-0.5 text-xs font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                      {t.category}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex rounded-full px-2 py-0.5 text-xs font-semibold ${
                        t.type === 'income'
                          ? 'bg-[#a4c4c7]/45 text-[#0a2f5a] dark:bg-[#84acdd]/25 dark:text-[#84acdd]'
                          : 'bg-[#7d9ab9]/30 text-[#0a2f5a] dark:bg-[#0a2f5a]/40 dark:text-[#84acdd]'
                      }`}
                    >
                      {t.type}
                    </span>
                  </td>
                  <td
                    className={`px-4 py-3 text-right font-semibold tabular-nums ${
                      t.type === 'income'
                        ? 'text-[#4f6f91] dark:text-[#84acdd]'
                        : 'text-[#0a2f5a] dark:text-[#7d9ab9]'
                    }`}
                  >
                    {t.type === 'income' ? '+' : '−'}
                    {formatCurrency(t.amount)}
                  </td>
                  {isAdmin && (
                    <td className="px-4 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => openEdit(t)}
                        className="pressable inline-flex items-center gap-1 rounded-lg border border-zinc-200 px-2 py-1 text-xs font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-600 dark:text-zinc-300 dark:hover:bg-zinc-800"
                      >
                        <Pencil className="h-3.5 w-3.5" aria-hidden />
                        Edit
                      </button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <TransactionModal
        open={modalOpen}
        onClose={closeModal}
        editing={editing}
      />
    </section>
  );
}
