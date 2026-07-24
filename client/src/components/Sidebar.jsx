import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import toast from "react-hot-toast";

export default function Sidebar() {
  const { logout } = useContext(AuthContext);

  const navigate = useNavigate();

  const handleLogout = () => {
  logout();

  toast.success("Logged out successfully!");

  navigate("/login");
};

  return (
    <aside className="w-64 bg-slate-900 text-white min-h-screen p-6">
      <div className="mb-10">
  <h1 className="text-2xl font-bold">
    RecruitFlow
  </h1>

  <p className="text-sm text-gray-400">
    Recruitment CRM
  </p>
</div>

      <nav className="space-y-4">

        <Link
  to="/dashboard"
  className="block p-3 rounded-lg hover:bg-slate-800"
>
  📊 Dashboard
</Link>

<Link
  to="/candidates"
  className="block p-3 rounded-lg hover:bg-slate-800"
>
  👥 Candidates
</Link>

        <button
          onClick={handleLogout}
          className="text-red-400 mt-8"
        >
          Logout
        </button>

      </nav>
    </aside>
  );
}