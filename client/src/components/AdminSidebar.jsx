import { NavLink, useNavigate } from "react-router-dom";

const menu = [{ name: "Control center", path: "/admin" }, { name: "Users", path: "/admin/users" }, { name: "Recharge requests", path: "/admin/deposits" }, { name: "Withdraw requests", path: "/admin/withdraws" }];

function AdminSidebar() {
  const navigate = useNavigate();
  const logout = () => { localStorage.removeItem("token"); localStorage.removeItem("user"); navigate("/login", { replace: true }); };
  return <aside className="flex w-64 shrink-0 flex-col border-r border-slate-800 bg-slate-900 p-5 md:p-6"><div className="mb-9"><p className="text-xs font-bold uppercase tracking-[0.2em] text-violet-400">Virtual Prediction</p><h1 className="mt-2 text-xl font-black text-white">Wingo Admin</h1></div><nav className="space-y-2">{menu.map((item) => <NavLink key={item.path} end={item.path === "/admin"} to={item.path} className={({ isActive }) => `block rounded-xl px-4 py-3 font-semibold transition ${isActive ? "bg-violet-600 text-white shadow-lg shadow-violet-950" : "text-slate-400 hover:bg-slate-800 hover:text-white"}`}>{item.name}</NavLink>)}</nav><button onClick={logout} className="mt-auto rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-left font-bold text-red-300">Logout</button></aside>;
}
export default AdminSidebar;
