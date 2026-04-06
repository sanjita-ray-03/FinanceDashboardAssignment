import { useStore } from "../store/useStore";

export default function Insights() {
  const { transactions } = useStore();

  const expense = transactions.filter(t=>t.type==="expense");

  const max = expense.reduce((a,b)=>
    a.amount>b.amount?a:b, expense[0]||{}
  );

  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <h2 className="font-bold mb-3">Insights</h2>

      {max && (
        <p>Highest Spending: {max.category} (₹{max.amount})</p>
      )}
    </div>
  );
}