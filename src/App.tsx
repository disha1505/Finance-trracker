import { useEffect } from 'react';
import { useFinanceStore } from './store/useFinanceStore';
import { Header } from './components/Header';
import { SummaryCards } from './components/SummaryCards';
import { BalanceTrendChart } from './components/BalanceTrendChart';
import { SpendingBreakdownChart } from './components/SpendingBreakdownChart';
import { Insights } from './components/Insights';
import { TransactionsSection } from './components/TransactionsSection';

export default function App() {
  const darkMode = useFinanceStore((s) => s.darkMode);
  const role = useFinanceStore((s) => s.role);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  return (
    <div className="relative min-h-dvh overflow-x-clip bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50">
      <div
        aria-hidden
        className="animate-float-slow animate-pulse-glow pointer-events-none absolute -left-20 top-14 h-52 w-52 rounded-full bg-[#a4c4c7]/40 blur-3xl dark:bg-[#84acdd]/20"
      />
      <div
        aria-hidden
        className="animate-float-slow pointer-events-none absolute -right-20 top-52 h-60 w-60 rounded-full bg-[#7d9ab9]/30 blur-3xl dark:bg-[#0a2f5a]/20"
        style={{ animationDelay: '1.2s' }}
      />
      <Header />

      <main className="relative mx-auto max-w-7xl space-y-10 px-4 py-8 sm:px-6 lg:px-8">
        <div
          className="hover-lift rounded-2xl border border-[#84acdd]/50 bg-[#a4c4c7]/20 px-4 py-3 text-sm text-[#0a2f5a] dark:border-[#7d9ab9]/50 dark:bg-[#0a2f5a]/30 dark:text-[#84acdd]"
          role="status"
        >
          <span className="font-semibold">
            {role === 'admin' ? 'Admin mode' : 'Viewer mode'}
          </span>
          {' — '}
          {role === 'admin'
            ? 'You can add and edit transactions. Switch to Viewer to see a read-only experience.'
            : 'You can explore data and export CSV. Switch to Admin to manage transactions.'}
        </div>

        <SummaryCards />

        <div className="grid gap-6 lg:grid-cols-2">
          <BalanceTrendChart />
          <SpendingBreakdownChart />
        </div>

        <Insights />

        <TransactionsSection />
      </main>

      <footer className="border-t border-zinc-200/80 py-8 text-center text-xs text-zinc-500 dark:border-zinc-800 dark:text-zinc-500">
        Mock data for demonstration — not financial advice.
      </footer>
    </div>
  );
}
