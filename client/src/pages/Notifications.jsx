import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import API from "../services/api";

export default function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const load = useCallback(async () => { const token = localStorage.getItem("token"); const { data } = await API.get("/notifications", { headers: { Authorization: `Bearer ${token}` } }); setNotifications(data.notifications); }, []);
  useEffect(() => { load().catch(() => toast.error("Notifications could not be loaded")); }, [load]);
  const markAll = async () => { try { const token = localStorage.getItem("token"); await API.patch("/notifications/all/read", {}, { headers: { Authorization: `Bearer ${token}` } }); setNotifications((items) => items.map((item) => ({ ...item, isRead: true }))); } catch { toast.error("Could not update notifications"); } };
  return <main className="min-h-screen bg-slate-950 px-5 py-8 text-white"><div className="mx-auto max-w-xl"><div className="flex items-end justify-between gap-4"><div><p className="text-sm font-semibold text-violet-400">ACCOUNT</p><h1 className="mt-1 text-3xl font-black">Notifications</h1></div><button onClick={markAll} className="text-sm font-bold text-violet-400">Mark all read</button></div><section className="mt-7 overflow-hidden rounded-3xl border border-slate-800 bg-slate-900">{notifications.length ? notifications.map((item) => <article key={item._id} className={`p-5 ${item.isRead ? "opacity-65" : "bg-violet-500/5"} border-b border-slate-800 last:border-0`}><div className="flex items-start gap-3"><span className={`mt-1 h-2.5 w-2.5 shrink-0 rounded-full ${item.isRead ? "bg-slate-600" : "bg-violet-400"}`} /><div><h2 className="font-bold">{item.title}</h2><p className="mt-1 text-sm leading-6 text-slate-400">{item.message}</p><time className="mt-3 block text-xs text-slate-500">{new Date(item.createdAt).toLocaleString("en-IN")}</time></div></div></article>) : <p className="p-10 text-center text-slate-500">You have no notifications yet.</p>}</section></div></main>;
}
