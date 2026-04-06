import { useState } from "react";
import { useStore } from "../store/useStore";

export default function TransactionForm() {
  const { addTransaction } = useStore();

  const [form,setForm] = useState({
    date:"",
    amount:"",
    category:"",
    type:"expense"
  });

  return (
    <div className="flex gap-2 flex-wrap">

      <input type="date" onChange={e=>setForm({...form,date:e.target.value})}/>
      <input placeholder="amount" onChange={e=>setForm({...form,amount:+e.target.value})}/>
      <input placeholder="category" onChange={e=>setForm({...form,category:e.target.value})}/>

      <select onChange={e=>setForm({...form,type:e.target.value})}>
        <option value="expense">Expense</option>
        <option value="income">Income</option>
      </select>

      <button
        onClick={()=>addTransaction(form)}
        className="bg-green-500 text-white px-4 py-2 rounded btn-animate"
      >
        Add
      </button>

    </div>
  );
}