const numberStyles = { 0: "from-rose-500 to-violet-600", 1: "from-emerald-400 to-green-600", 2: "from-red-400 to-rose-600", 3: "from-emerald-400 to-green-600", 4: "from-red-400 to-rose-600", 5: "from-emerald-400 to-violet-600", 6: "from-red-400 to-rose-600", 7: "from-emerald-400 to-green-600", 8: "from-red-400 to-rose-600", 9: "from-emerald-400 to-green-600" };
function NumberGrid({ selected, setSelected, setOpen, seconds }) {
  const locked = seconds <= 5;
  const choose = (number) => { if (!locked) { setSelected(number); setOpen(true); } };
  return <section className="mt-5 rounded-3xl border border-slate-800 bg-slate-900 p-4"><div className="mb-4 flex items-center justify-between"><h2 className="font-bold">Select number</h2><span className="text-xs text-slate-500">Win 9×</span></div><div className="grid grid-cols-5 gap-3">{Array.from({ length: 10 }, (_, number) => <button key={number} disabled={locked} onClick={() => choose(number)} className={`aspect-square rounded-2xl bg-gradient-to-br ${numberStyles[number]} text-2xl font-black shadow-md transition hover:-translate-y-0.5 disabled:opacity-40 ${selected === number ? "ring-4 ring-white" : ""}`}>{number}</button>)}</div></section>;
}
export default NumberGrid;
