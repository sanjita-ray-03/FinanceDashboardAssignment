import {
  LineChart, Line, XAxis, YAxis, Tooltip,
  PieChart, Pie, Cell, ResponsiveContainer
} from "recharts";
import { useStore } from "../store/useStore";

export default function Charts() {
  const { transactions } = useStore();

  const expenseData = transactions.filter(t=>t.type==="expense");

  const map = {};
  expenseData.forEach(t=>{
    map[t.category] = (map[t.category] || 0) + t.amount;
  });

  const pieData = Object.keys(map).map(k=>({
    name:k,
    value:map[k]
  }));

  return (
    <div className="grid md:grid-cols-2 gap-6">

      <div className="bg-white p-4 rounded-xl shadow card-animate">
        <h3>Balance Trend</h3>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={transactions}>
            <XAxis dataKey="date"/>
            <YAxis/>
            <Tooltip/>
            <Line dataKey="amount" stroke="#6B4F4F"/>
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-white p-4 rounded-xl shadow card-animate">
        <h3>Spending Breakdown</h3>
        <ResponsiveContainer width="100%" height={250}>
          <PieChart>
            <Pie data={pieData} dataKey="value">
              {pieData.map((_,i)=>(
                <Cell key={i} fill={["#6B4F4F","#A47551","#D6C3B3"][i%3]}/>
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>

    </div>
  );
}