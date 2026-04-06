import { create } from "zustand";

export const useStore = create((set) => ({
  role: "viewer",

  transactions: [
    { id: 1, date: "2026-04-01", amount: 5000, category: "Salary", type: "income" },
    { id: 2, date: "2026-04-02", amount: 1200, category: "Food", type: "expense" },
    { id: 3, date: "2026-04-03", amount: 2000, category: "Shopping", type: "expense" },
  ],

  setRole: (role) => set({ role }),

  addTransaction: (t) =>
    set((state) => ({
      transactions: [...state.transactions, { ...t, id: Date.now() }],
    })),

  deleteTransaction: (id) =>
    set((state) => ({
      transactions: state.transactions.filter((t) => t.id !== id),
    })),
}));