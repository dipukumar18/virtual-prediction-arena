import { Outlet } from "react-router-dom";
import AdminSidebar from "../components/AdminSidebar";

function AdminLayout() {
  return (
    <div className="min-h-screen bg-slate-950 text-white flex">

      <AdminSidebar />

      <div className="min-w-0 flex-1 overflow-y-auto p-5 md:p-8">
        <Outlet />
      </div>

    </div>
  );
}

export default AdminLayout;
