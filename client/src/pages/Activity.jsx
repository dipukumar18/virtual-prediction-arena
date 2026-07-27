import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { getActivity } from "../services/userService";

export default function Activity() {
  const [activity, setActivity] = useState(null);
  useEffect(() => { getActivity().then(setActivity).catch(() => toast.error("Activity could not be loaded")); }, []);
  return <main className="min-h-screen bg-slate-950 px-5 py-8 text-white"><div className="mx-auto max-w-xl"><p className="text-sm font-semibold text-violet-400">ACCOUNT</p><h1 className="mt-1 text-3xl font-black">Activity timeline</h1><p className="mt-2 text-slate-400">Your latest bets and wallet events in one place.</p><section className="mt-7 rounded-3xl border border-slate-800 bg-slate-900 p-5">{activity === null ? <p className="py-8 text-center text-slate-400">Loading activity...</p> : activity.length ? <div className="space-y-5">{activity.map((item) => <article key={item.id} className="flex gap-4"><span className={`mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${item.category === "bet" ? "bg-amber-400/15 text-amber-300" : "bg-emerald-400/15 text-emerald-300"}`}>{item.category === "bet" ? "B" : "₹"}</span><div className="min-w-0 flex-1"><div className="flex gap-3"><div className="min-w-0 flex-1"><h2 className="truncate font-bold">{item.title}</h2><p className="mt-1 text-sm text-slate-400">{item.detail}</p></div><strong className={item.amount >= 0 ? "text-emerald-400" : "text-red-400"}>{item.amount >= 0 ? "+" : "-"}₹{Math.abs(item.amount || 0).toLocaleString("en-IN")}</strong></div><time className="mt-2 block text-xs text-slate-500">{new Date(item.createdAt).toLocaleString("en-IN")}</time></div></article>)}</div> : <p className="py-8 text-center text-slate-500">No activity yet.</p>}</section></div></main>;
}
