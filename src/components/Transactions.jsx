import { useStore } from "../store/useStore";
import { useState } from "react";
import TransactionForm from "./TransactionForm";

export default function Transactions() {
  const { transactions, role, deleteTransaction } = useStore();
  const [search, setSearch] = useState("");

  // 🔍 Filter logic
  const filtered = transactions.filter((t) =>
    t.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100 space-y-5">

      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-3">
        <h2 className="text-xl font-semibold text-gray-800">
          Transactions
        </h2>

        <input
          placeholder="Search category..."
          className="border px-3 py-2 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#d6c3b3] transition"
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* ADMIN FORM */}
      {role === "admin" && (
        <div className="bg-[#f9f5f1] p-4 rounded-xl border">
          <TransactionForm />
        </div>
      )}

      {/* EMPTY STATE */}
      {filtered.length === 0 && (
        <div className="text-center text-gray-400 py-6">
          No transactions found
        </div>
      )}

      {/* TABLE */}
      {filtered.length > 0 && (
        <>
          {/* HEADER */}
          <div className="grid grid-cols-5 text-xs text-gray-500 uppercase border-b pb-2 px-2">
            <span>Date</span>
            <span>Category</span>
            <span className="text-center">Amount</span>
            <span className="text-center">Type</span>
            {role === "admin" && <span className="text-right">Action</span>}
          </div>

          {/* LIST */}
          <div className="space-y-3">
            {filtered.map((t) => (
              <div
                key={t.id}
                className="grid grid-cols-5 items-center gap-4 bg-[#fdfaf6] p-4 rounded-xl shadow-sm hover:shadow-md hover:-translate-y-1 transition duration-300"
              >
                {/* DATE */}
                <span className="text-sm text-gray-600">
                  {t.date}
                </span>

                {/* CATEGORY */}
                <span className="font-medium text-gray-800">
                  {t.category}
                </span>

                {/* AMOUNT */}
                <span
                  className={`text-center font-semibold ${
                    t.type === "income"
                      ? "text-green-600"
                      : "text-red-500"
                  }`}
                >
                  ₹{t.amount}
                </span>

                {/* TYPE */}
                <span className="text-center text-xs uppercase text-gray-500">
                  {t.type}
                </span>

                {/* ACTION */}
                {role === "admin" && (
                  <div className="text-right">
                    <button
                      onClick={() => deleteTransaction(t.id)}
                      className="text-red-500 hover:text-red-700 transition"
                    >
                      Delete
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}