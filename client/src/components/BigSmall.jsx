function BigSmall({ selected, setSelected, setOpen, seconds }) {
  const locked = seconds <= 5;
  const choose = (value) => { if (!locked) { setSelected(value); setOpen(true); } };
  return <section className="mt-5"><div className="grid grid-cols-2 gap-3"><button disabled={locked} onClick={() => choose("Big")} className={`rounded-2xl bg-gradient-to-br from-emerald-400 to-green-600 py-5 text-xl font-black shadow-lg shadow-green-950/30 transition disabled:opacity-40 ${selected === "Big" ? "ring-4 ring-emerald-200" : "hover:-translate-y-0.5"}`}>BIG</button><button disabled={locked} onClick={() => choose("Small")} className={`rounded-2xl bg-gradient-to-br from-rose-500 to-red-600 py-5 text-xl font-black shadow-lg shadow-red-950/30 transition disabled:opacity-40 ${selected === "Small" ? "ring-4 ring-rose-200" : "hover:-translate-y-0.5"}`}>SMALL</button></div>{locked && <p className="mt-3 rounded-xl bg-red-500/15 px-4 py-3 text-center text-sm font-bold text-red-300">Betting is locked for this period</p>}</section>;
}
export default BigSmall;
