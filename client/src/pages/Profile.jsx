import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { getProfile, updateProfile } from "../services/userService";
import { getBankDetails } from "../services/bankService";
import { disconnectSocket } from "../services/socket";
import AnimatedCurrency from "../components/AnimatedCurrency";

function MenuRow({ to, icon, title, subtitle, accent = "text-violet-300" }) {
  return <Link to={to} className="flex items-center gap-4 px-5 py-4 transition hover:bg-white/[0.035]"><span className={`flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-800 text-xl ${accent}`}>{icon}</span><span className="min-w-0 flex-1"><span className="block font-bold text-white">{title}</span><span className="mt-0.5 block truncate text-sm text-slate-500">{subtitle}</span></span><span className="text-xl text-slate-500">›</span></Link>;
}

function Profile() {
  const [user, setUser] = useState(null);
  const [bank, setBank] = useState(null);
  const [editing, setEditing] = useState(false);
  const [fullName, setFullName] = useState("");
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    Promise.all([getProfile(), getBankDetails()]).then(([profile, bankResponse]) => {
      setUser(profile);
      setFullName(profile.fullName);
      setBank(bankResponse.bank);
    }).catch(() => navigate("/login", { replace: true }));
  }, [navigate]);

  const copyReferral = async () => {
    try { await navigator.clipboard.writeText(user.referralCode); toast.success("Referral code copied"); }
    catch { toast.error("Could not copy referral code"); }
  };

  const saveProfile = async (event) => {
    event.preventDefault();
    setSaving(true);
    try {
      const response = await updateProfile({ fullName });
      setUser(response.user);
      setFullName(response.user.fullName);
      localStorage.setItem("user", JSON.stringify(response.user));
      setEditing(false);
      toast.success(response.message || "Profile updated");
    } catch (error) { toast.error(error.response?.data?.message || "Profile update failed"); }
    finally { setSaving(false); }
  };

  const logout = () => {
    disconnectSocket();
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    toast.success("Logged out successfully");
    navigate("/login", { replace: true });
  };

  if (!user) return <div className="flex min-h-screen items-center justify-center bg-slate-950 text-white"><span className="h-8 w-8 animate-spin rounded-full border-4 border-violet-500 border-t-transparent" /></div>;

  const initials = user.fullName.split(" ").map((word) => word[0]).slice(0, 2).join("").toUpperCase();
  const bankSummary = bank ? `${bank.bankName || "Bank account"} •••• ${String(bank.accountNumber || "").slice(-4)}` : "Add bank or UPI for withdrawals";

  return <main className="min-h-screen bg-slate-950 pb-28 text-white"><div className="mx-auto max-w-xl">
    <section className="relative overflow-hidden bg-gradient-to-br from-violet-700 via-violet-800 to-indigo-950 px-5 pb-16 pt-8"><div className="absolute -right-20 -top-24 h-60 w-60 rounded-full bg-fuchsia-400/20 blur-2xl" /><div className="absolute -bottom-24 left-8 h-48 w-48 rounded-full bg-indigo-300/15 blur-2xl" />
      <div className="relative flex items-center justify-between"><div><p className="text-sm font-medium text-violet-200">My account</p><h1 className="mt-1 text-3xl font-black tracking-tight">Profile</h1></div><button onClick={() => setEditing(!editing)} className="rounded-xl bg-white/15 px-4 py-2 text-sm font-bold backdrop-blur hover:bg-white/25">Edit profile</button></div>
      <div className="relative mt-8 flex items-center gap-4"><div className="flex h-20 w-20 items-center justify-center rounded-3xl border border-white/30 bg-white/15 text-2xl font-black shadow-lg backdrop-blur">{initials}</div><div className="min-w-0"><h2 className="truncate text-2xl font-black">{user.fullName}</h2><p className="mt-1 text-violet-100">+91 {user.mobile}</p><span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-emerald-400/20 px-3 py-1 text-xs font-bold text-emerald-100"><span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />Verified account</span></div></div>
      {editing && <form onSubmit={saveProfile} className="relative mt-6 rounded-2xl border border-white/15 bg-slate-950/25 p-4 backdrop-blur"><label className="text-xs font-bold uppercase tracking-wider text-violet-100">Full name<input value={fullName} onChange={(event) => setFullName(event.target.value)} maxLength="80" className="mt-2 w-full rounded-xl border border-white/20 bg-slate-950/30 p-3 text-white outline-none placeholder:text-slate-400 focus:border-white" /></label><div className="mt-3 flex gap-3"><button disabled={saving} className="rounded-xl bg-white px-4 py-2 font-bold text-violet-800 disabled:opacity-50">{saving ? "Saving..." : "Save"}</button><button type="button" onClick={() => { setFullName(user.fullName); setEditing(false); }} className="rounded-xl bg-white/15 px-4 py-2 font-bold">Cancel</button></div></form>}
    </section>

    <div className="relative -mt-8 px-4"><section className="rounded-3xl border border-slate-700/70 bg-slate-900 p-5 shadow-2xl shadow-black/25"><div className="flex items-center justify-between"><div><p className="text-sm text-slate-400">Available balance</p><h2 className="mt-1 text-3xl font-black text-emerald-400"><AnimatedCurrency value={user.wallet} /></h2></div><Link to="/wallet" className="rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-bold shadow-lg shadow-violet-950 hover:bg-violet-500">Wallet</Link></div><div className="mt-5 grid grid-cols-3 divide-x divide-slate-800 rounded-2xl bg-slate-950/60 py-3 text-center"><div><p className="text-xs text-slate-500">Bet</p><p className="mt-1 font-bold text-white">₹{Number(user.totalBet || 0).toLocaleString("en-IN")}</p></div><div><p className="text-xs text-slate-500">Win</p><p className="mt-1 font-bold text-emerald-400">₹{Number(user.totalWin || 0).toLocaleString("en-IN")}</p></div><div><p className="text-xs text-slate-500">Loss</p><p className="mt-1 font-bold text-red-400">₹{Number(user.totalLoss || 0).toLocaleString("en-IN")}</p></div></div></section>

      <section className="mt-5 overflow-hidden rounded-3xl border border-violet-500/25 bg-gradient-to-r from-violet-950 to-slate-900 p-5"><div className="flex items-center justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-widest text-violet-300">Invite & earn</p><p className="mt-2 text-sm text-slate-300">Share your referral code with friends.</p><p className="mt-3 font-mono text-xl font-black tracking-wider text-white">{user.referralCode || "—"}</p></div><button onClick={copyReferral} className="shrink-0 rounded-xl bg-violet-500 px-4 py-3 text-sm font-bold hover:bg-violet-400">Copy code</button></div></section>

      <section className="mt-5 overflow-hidden rounded-3xl border border-slate-800 bg-slate-900"><div className="border-b border-slate-800 px-5 py-4"><h3 className="font-black">Account & payments</h3></div><MenuRow to="/wallet" icon="₹" title="Recharge & withdraw" subtitle="Wallet balance, requests and transaction history" accent="text-emerald-300" /><div className="mx-5 border-t border-slate-800" /><MenuRow to="/bank" icon="⌁" title="Bank & UPI account" subtitle={bankSummary} accent={bank ? "text-emerald-300" : "text-amber-300"} /></section>

      <section className="mt-5 overflow-hidden rounded-3xl border border-slate-800 bg-slate-900"><div className="border-b border-slate-800 px-5 py-4"><h3 className="font-black">Preferences & activity</h3></div><MenuRow to="/activity" icon="A" title="Activity timeline" subtitle="Review your latest bets and wallet events" accent="text-sky-300" /><div className="mx-5 border-t border-slate-800" /><MenuRow to="/notifications" icon="N" title="Notifications" subtitle="Account, transaction and result updates" accent="text-amber-300" /><div className="mx-5 border-t border-slate-800" /><MenuRow to="/settings" icon="S" title="Settings" subtitle="Manage result and transaction alerts" accent="text-violet-300" /></section>

      <section className="mt-5 overflow-hidden rounded-3xl border border-slate-800 bg-slate-900"><div className="border-b border-slate-800 px-5 py-4"><h3 className="font-black">Support</h3></div><div className="flex items-center gap-4 px-5 py-4"><span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-800 text-xl text-sky-300">?</span><span className="flex-1"><span className="block font-bold">Help & support</span><span className="mt-0.5 block text-sm text-slate-500">For account and payment assistance</span></span></div></section>

      <button onClick={logout} className="mt-6 w-full rounded-2xl border border-red-500/40 bg-red-500/10 py-4 font-bold text-red-300 transition hover:bg-red-500/20">Logout securely</button><p className="py-5 text-center text-xs text-slate-600">Virtual Prediction Arena • Account ID {String(user._id).slice(-8)}</p>
    </div>
  </div></main>;
}

export default Profile;
