import { useStore } from "../store/useStore";

export default function Sidebar() {
  const { role, setRole } = useStore();

  return (
    <div className="w-64 bg-[#6B4F4F] text-white p-6 rounded-xl">

      <h2 className="text-xl mb-6">Finance</h2>

      <select
        value={role}
        onChange={(e)=>setRole(e.target.value)}
        className="text-black p-2 rounded w-full"
      >
        <option value="viewer">Viewer</option>
        <option value="admin">Admin</option>
      </select>

    </div>
  );
}