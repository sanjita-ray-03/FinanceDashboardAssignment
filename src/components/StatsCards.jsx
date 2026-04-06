import { useStore } from "../store/useStore";

export default function StatsCards() {
  const { transactions } = useStore();

  const income = transactions.filter(t=>t.type==="income")
    .reduce((a,b)=>a+b.amount,0);

  const expense = transactions.filter(t=>t.type==="expense")
    .reduce((a,b)=>a+b.amount,0);

  const balance = income - expense;

  return (
    <div className="grid md:grid-cols-3 gap-6">

      <div className="bg-white p-6 rounded-xl shadow card-animate">
        <p>Total Balance</p>
        <h2 className="text-2xl font-bold">₹{balance}</h2>
      </div>

      <div className="bg-green-100 p-6 rounded-xl shadow card-animate">
        <p>Income</p>
        <h2 className="text-2xl font-bold">₹{income}</h2>
      </div>

      <div className="bg-red-100 p-6 rounded-xl shadow card-animate">
        <p>Expenses</p>
        <h2 className="text-2xl font-bold">₹{expense}</h2>
      </div>

    </div>
  );
}