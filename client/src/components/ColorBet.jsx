function ColorBet({ selected, setSelected, setOpen, seconds }) {
  const locked = seconds <= 5;
  const colors = [{ label: "Green", className: "from-emerald-400 to-green-600", ring: "ring-emerald-300" }, { label: "Violet", className: "from-fuchsia-500 to-violet-600", ring: "ring-fuchsia-300" }, { label: "Red", className: "from-rose-500 to-red-600", ring: "ring-rose-300" }];
  const choose = (value) => { if (!locked) { setSelected(value); setOpen(true); } };
  return <section className="mt-5 rounded-3xl border border-slate-800 bg-slate-900 p-4"><div className="mb-4 flex items-center justify-between"><h2 className="font-bold">Select color</h2><span className="text-xs text-slate-500">Win up to 4.5×</span></div><div className="grid grid-cols-3 gap-3">{colors.map((color) => <button key={color.label} disabled={locked} onClick={() => choose(color.label)} className={`rounded-2xl bg-gradient-to-br ${color.className} py-4 text-sm font-black text-white shadow-lg transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-40 ${selected === color.label ? `ring-4 ${color.ring}` : ""}`}>{color.label}</button>)}</div></section>;
}
export default ColorBet;
