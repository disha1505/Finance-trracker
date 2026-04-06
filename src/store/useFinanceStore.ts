import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { initialTransactions } from '../data/mockTransactions';
import type { Role, Transaction, TransactionType } from '../types';

export type SortKey = 'date' | 'amount';
export type SortDir = 'asc' | 'desc';
export type FilterType = 'all' | TransactionType;

interface FinanceState {
  transactions: Transaction[];
  role: Role;
  darkMode: boolean;
  filterType: FilterType;
  filterCategory: string;
  search: string;
  sortBy: SortKey;
  sortDir: SortDir;
  setRole: (role: Role) => void;
  setDarkMode: (value: boolean) => void;
  setFilterType: (v: FilterType) => void;
  setFilterCategory: (v: string) => void;
  setSearch: (v: string) => void;
  setSort: (by: SortKey, dir: SortDir) => void;
  addTransaction: (t: Omit<Transaction, 'id'>) => void;
  updateTransaction: (id: string, patch: Partial<Omit<Transaction, 'id'>>) => void;
  deleteTransaction: (id: string) => void;
  resetDemoData: () => void;
}

export const useFinanceStore = create<FinanceState>()(
  persist(
    (set) => ({
      transactions: initialTransactions,
      role: 'viewer',
      darkMode: false,
      filterType: 'all',
      filterCategory: 'all',
      search: '',
      sortBy: 'date',
      sortDir: 'desc',

      setRole: (role) => set({ role }),
      setDarkMode: (darkMode) => set({ darkMode }),
      setFilterType: (filterType) => set({ filterType }),
      setFilterCategory: (filterCategory) => set({ filterCategory }),
      setSearch: (search) => set({ search }),
      setSort: (sortBy, sortDir) => set({ sortBy, sortDir }),

      addTransaction: (t) =>
        set((s) => ({
          transactions: [
            {
              ...t,
              id: crypto.randomUUID(),
            },
            ...s.transactions,
          ],
        })),

      updateTransaction: (id, patch) =>
        set((s) => ({
          transactions: s.transactions.map((x) =>
            x.id === id ? { ...x, ...patch } : x
          ),
        })),

      deleteTransaction: (id) =>
        set((s) => ({
          transactions: s.transactions.filter((x) => x.id !== id),
        })),

      resetDemoData: () => set({ transactions: initialTransactions }),
    }),
    {
      name: 'heinji-finance',
      partialize: (s) => ({
        transactions: s.transactions,
        role: s.role,
        darkMode: s.darkMode,
      }),
    }
  )
);
