import { Moon, Sun, Download, RotateCcw } from 'lucide-react';
import { useFinanceStore } from '../store/useFinanceStore';
import type { Role } from '../types';
import { useFilteredTransactions } from '../hooks/useFilteredTransactions';

const roles: { value: Role; label: string; hint: string }[] = [
  { value: 'viewer', label: 'Viewer', hint: 'View only' },
  { value: 'admin', label: 'Admin', hint: 'Add & edit' },
];

function exportCsv(rows: ReturnType<typeof useFilteredTransactions>) {
  const header = ['Date', 'Amount', 'Category', 'Type', 'Description'];
  const lines = [
    header.join(','),
    ...rows.map((r) =>
      [
        r.date,
        r.amount,
        `"${r.category.replace(/"/g, '""')}"`,
        r.type,
        `"${r.description.replace(/"/g, '""')}"`,
      ].join(',')
    ),
  ];
  const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `transactions-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

export function Header() {
  const role = useFinanceStore((s) => s.role);
  const setRole = useFinanceStore((s) => s.setRole);
  const darkMode = useFinanceStore((s) => s.darkMode);
  const setDarkMode = useFinanceStore((s) => s.setDarkMode);
  const resetDemoData = useFinanceStore((s) => s.resetDemoData);
  const filtered = useFilteredTransactions();

  return (
    <header className="flex flex-col gap-4 border-b border-zinc-200/80 bg-white/80 px-4 py-5 backdrop-blur-md dark:border-zinc-700/80 dark:bg-zinc-950/80 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
      <div>
        <p className="text-xs font-medium uppercase tracking-widest text-[#4f6f91] dark:text-[#84acdd]">
          Overview
        </p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          Finance Dashboard
        </h1>
        <p className="mt-1 max-w-xl text-sm text-zinc-500 dark:text-zinc-400">
          Track balance, spending patterns, and transactions in one place.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2 sm:justify-end">
        <div className="flex items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-50/80 p-1 dark:border-zinc-700 dark:bg-zinc-900/80">
          {roles.map((r) => (
            <button
              key={r.value}
              type="button"
              onClick={() => setRole(r.value)}
              title={r.hint}
              className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                role === r.value
                  ? 'bg-white text-[#0a2f5a] shadow-sm dark:bg-zinc-800 dark:text-[#84acdd]'
                  : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200'
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => exportCsv(filtered)}
          className="pressable inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm font-medium text-zinc-700 shadow-sm transition hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
        >
          <Download className="h-4 w-4" aria-hidden />
          Export CSV
        </button>

        <button
          type="button"
          onClick={() => resetDemoData()}
          className="pressable inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm font-medium text-zinc-700 shadow-sm transition hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
          title="Restore original mock transactions"
        >
          <RotateCcw className="h-4 w-4" aria-hidden />
          Reset data
        </button>

        <button
          type="button"
          onClick={() => setDarkMode(!darkMode)}
          className="pressable inline-flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-700 shadow-sm transition hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
          aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {darkMode ? (
            <Sun className="h-4 w-4 transition-transform duration-300 hover:rotate-12" />
          ) : (
            <Moon className="h-4 w-4 transition-transform duration-300 hover:-rotate-12" />
          )}
        </button>
      </div>
    </header>
  );
}
