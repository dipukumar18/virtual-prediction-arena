import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { getPreferences, updatePreferences } from "../services/userService";

const defaults = { notificationsEnabled: true, resultAlerts: true, transactionAlerts: true };

export default function Settings() {
  const [settings, setSettings] = useState(defaults);
  const [saving, setSaving] = useState(false);
  useEffect(() => { getPreferences().then((data) => setSettings({ ...defaults, ...data })).catch(() => toast.error("Settings could not be loaded")); }, []);
  const toggle = async (key) => {
    const next = { ...settings, [key]: !settings[key] };
    setSettings(next); setSaving(true);
    try { const response = await updatePreferences(next); setSettings({ ...defaults, ...response.preferences }); toast.success("Settings saved"); }
    catch { setSettings(settings); toast.error("Settings could not be saved"); }
    finally { setSaving(false); }
  };
  const rows = [["notificationsEnabled", "Push notifications", "Receive important account and game updates."], ["resultAlerts", "Result alerts", "Get notified when your bets are settled."], ["transactionAlerts", "Transaction alerts", "Get notified when wallet requests change status."]];
  return <main className="min-h-screen bg-slate-950 px-5 py-8 text-white"><div className="mx-auto max-w-xl"><p className="text-sm font-semibold text-violet-400">ACCOUNT</p><h1 className="mt-1 text-3xl font-black">Settings</h1><p className="mt-2 text-slate-400">Control the alerts delivered to this account.</p><section className="mt-7 overflow-hidden rounded-3xl border border-slate-800 bg-slate-900">{rows.map(([key, title, description], index) => <div key={key} className={`flex items-center gap-4 p-5 ${index ? "border-t border-slate-800" : ""}`}><div className="min-w-0 flex-1"><h2 className="font-bold">{title}</h2><p className="mt-1 text-sm text-slate-400">{description}</p></div><button disabled={saving} onClick={() => toggle(key)} aria-pressed={settings[key]} className={`relative h-7 w-12 rounded-full transition ${settings[key] ? "bg-violet-600" : "bg-slate-700"}`}><span className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition ${settings[key] ? "left-6" : "left-1"}`} /></button></div>)}</section></div></main>;
}
