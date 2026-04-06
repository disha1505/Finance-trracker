import { useEffect, useState, type FormEvent } from 'react';
import { X } from 'lucide-react';
import { useFinanceStore } from '../store/useFinanceStore';
import { CATEGORIES } from '../data/mockTransactions';
import type { Transaction, TransactionType } from '../types';

interface Props {
  open: boolean;
  onClose: () => void;
  editing: Transaction | null;
}

type FormState = {
  date: string;
  amount: string;
  category: string;
  type: TransactionType;
  description: string;
};

const emptyForm = (): FormState => ({
  date: new Date().toISOString().slice(0, 10),
  amount: '',
  category: CATEGORIES[0],
  type: 'expense',
  description: '',
});

export function TransactionModal({ open, onClose, editing }: Props) {
  const addTransaction = useFinanceStore((s) => s.addTransaction);
  const updateTransaction = useFinanceStore((s) => s.updateTransaction);

  const [form, setForm] = useState<FormState>(emptyForm);

  useEffect(() => {
    if (editing) {
      setForm({
        date: editing.date,
        amount: String(editing.amount),
        category: editing.category,
        type: editing.type,
        description: editing.description,
      });
    } else {
      setForm(emptyForm());
    }
  }, [editing, open]);

  if (!open) return null;

  function submit(e: FormEvent) {
    e.preventDefault();
    const amount = parseFloat(form.amount);
    if (Number.isNaN(amount) || amount <= 0) return;

    if (editing) {
      updateTransaction(editing.id, {
        date: form.date,
        amount,
        category: form.category,
        type: form.type,
        description: form.description.trim() || '—',
      });
    } else {
      addTransaction({
        date: form.date,
        amount,
        category: form.category,
        type: form.type,
        description: form.description.trim() || '—',
      });
    }
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-zinc-950/40 p-4 backdrop-blur-sm sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <button
        type="button"
        className="absolute inset-0 cursor-default"
        aria-label="Close"
        onClick={onClose}
      />
      <div className="relative w-full max-w-md animate-fade-in rounded-2xl border border-zinc-200 bg-white p-6 shadow-xl dark:border-zinc-700 dark:bg-zinc-900">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="modal-title" className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
              {editing ? 'Edit transaction' : 'New transaction'}
            </h2>
            <p className="mt-1 text-sm text-zinc-500">
              {editing ? 'Update details below.' : 'Add an income or expense entry.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-800 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
            aria-label="Close dialog"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={submit} className="mt-6 space-y-4">
          <label className="block">
            <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Date</span>
            <input
              type="date"
              required
              value={form.date}
              onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
              className="mt-1 w-full rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm dark:border-zinc-600 dark:bg-zinc-950"
            />
          </label>

          <label className="block">
            <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Amount</span>
            <input
              type="number"
              inputMode="decimal"
              min="0"
              step="0.01"
              required
              value={form.amount}
              onChange={(e) => setForm((f) => ({ ...f, amount: e.target.value }))}
              className="mt-1 w-full rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm tabular-nums dark:border-zinc-600 dark:bg-zinc-950"
              placeholder="0.00"
            />
          </label>

          <fieldset>
            <legend className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Type</legend>
            <div className="mt-2 flex gap-2">
              {(['income', 'expense'] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setForm((f) => ({ ...f, type: t }))}
                  className={`flex-1 rounded-xl border px-3 py-2 text-sm font-medium capitalize transition ${
                    form.type === t
                      ? 'border-[#4f6f91] bg-[#a4c4c7]/35 text-[#0a2f5a] dark:border-[#84acdd] dark:bg-[#0a2f5a]/35 dark:text-[#84acdd]'
                      : 'border-zinc-200 bg-zinc-50 text-zinc-600 hover:border-zinc-300 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-400'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </fieldset>

          <label className="block">
            <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Category</span>
            <select
              value={form.category}
              onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
              className="mt-1 w-full rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm dark:border-zinc-600 dark:bg-zinc-950"
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Description</span>
            <input
              type="text"
              value={form.description}
              onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
              className="mt-1 w-full rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm dark:border-zinc-600 dark:bg-zinc-950"
              placeholder="What was this for?"
            />
          </label>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-zinc-200 px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-600 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-[#0a2f5a] px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-[#08284c]"
            >
              {editing ? 'Save changes' : 'Add transaction'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
