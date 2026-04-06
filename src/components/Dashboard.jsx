import Sidebar from "./Sidebar";
import StatsCards from "./StatsCards";
import Charts from "./Charts";

export default function Dashboard() {
  return (
    <div className="flex gap-6">

      <Sidebar />

      <div className="flex-1 space-y-6">
        <h1 className="text-2xl font-bold">Dashboard Overview</h1>

        <StatsCards />
        <Charts />
      </div>
    </div>
  );
}