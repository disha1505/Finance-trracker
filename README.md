# Finance Dashboard

A small, interactive finance dashboard built for a frontend assignment. It uses **mock data** (with optional **local persistence**) so you can explore the UI without a backend.

## Quick start

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

```bash
npm run build   # production build
npm run preview # serve the production build locally
```

## Tech stack

- **React 19** + **TypeScript** + **Vite 6**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Zustand** for state, with **persist** to `localStorage` (transactions, role, dark mode)
- **Recharts** for the balance trend and category breakdown charts
- **lucide-react** for icons

## Features (assignment mapping)

### Dashboard overview

- Summary cards: **total balance**, **total income**, **total expenses** (computed from all stored transactions).
- **Time-based chart**: cumulative **balance by month** (area chart).
- **Categorical chart**: **spending by category** (donut + legend).

### Transactions

- Table columns: **date**, **description**, **category**, **type** (income / expense), **amount**.
- **Search** (description or category), **filter** by type and category, **sort** by date or amount (asc/desc).
- **Export CSV** of the **currently filtered** list.

### Role-based UI (simulated)

- **Viewer**: read-only — no add/edit controls.
- **Admin**: can **add** and **edit** transactions via modal.
- Switch roles with the **Viewer / Admin** toggle in the header (state only; no backend).

### Insights

- **Highest spending category** (by total expenses).
- **This month vs last month** expense comparison (uses the device calendar month).
- **Month-over-month** change callout when both months have expense data.

### State management

Centralized in **Zustand** (`src/store/useFinanceStore.ts`): transactions, role, dark mode, filters, and sort. Filtered/sorted rows are derived in **`useFilteredTransactions`** to keep list logic predictable and reactive.

### UX polish

- **Dark mode** toggle (persisted).
- **Empty states** for charts and filtered tables.
- **Responsive** layout: stacked on small screens, two-column charts on large screens.
- Subtle **fade-in** animation on cards.
- **Reset data** restores the original mock dataset (helps after local experiments).

## Project layout

```
src/
  components/     # UI sections (header, charts, table, modal, insights)
  data/           # Mock transactions + category list
  hooks/          # Derived transaction list
  lib/            # Formatting + analytics helpers
  store/          # Zustand store + persistence
  types.ts
```

## Notes

- Amounts are shown in **INR** (`Intl.NumberFormat`, `en-IN`).
- This is a **demonstration** — not accounting software and not financial advice.
