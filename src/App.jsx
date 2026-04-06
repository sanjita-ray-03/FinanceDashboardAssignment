import Dashboard from "./components/Dashboard";
import Transactions from "./components/Transactions";
import Insights from "./components/Insights";

export default function App() {
  return (
    <div className="min-h-screen bg-[#F5F0E6] p-6 space-y-10 fade-in">
      <Dashboard />
      <Insights />
      <Transactions />
    </div>
  );
}