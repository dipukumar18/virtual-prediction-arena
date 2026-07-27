function WinnerPopup({ winner, onClose }) {
  if (!winner) return null;
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm">
      <div className="w-full max-w-sm animate-[pulse_1s_ease-in-out_2] rounded-3xl border border-yellow-400/60 bg-gradient-to-b from-violet-800 to-slate-900 p-8 text-center shadow-2xl shadow-violet-950">
        <p className="text-5xl">🎉</p><p className="mt-5 text-sm font-bold uppercase tracking-[0.25em] text-yellow-300">Winning reward</p>
        <h2 className="mt-3 text-5xl font-black text-white">₹{Number(winner.amount).toLocaleString("en-IN")}</h2>
        <p className="mt-3 text-slate-300">Round {winner.period} settled successfully.</p>
        <button onClick={onClose} className="mt-7 w-full rounded-xl bg-yellow-400 py-3 font-bold text-slate-950 transition hover:bg-yellow-300">Collect reward</button>
      </div>
    </div>
  );
}
export default WinnerPopup;
