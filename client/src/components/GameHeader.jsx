import AnimatedCurrency from "./AnimatedCurrency";

function GameHeader({ period, minute, second, wallet }) {
  return (
    <section className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 p-4 shadow-xl shadow-slate-950/30">
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-2xl bg-slate-800/80 p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Period</p>
          <p className="mt-2 break-all text-base font-black tracking-wider text-violet-400">{period || "Loading..."}</p>
        </div>
        <div className="rounded-2xl border border-emerald-500/30 bg-slate-950 p-4 text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Time remaining</p>
          <p className="mt-2 font-mono text-4xl font-black tracking-tight text-emerald-400">{minute}:{second}</p>
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 px-5 py-4">
        <div><p className="text-xs font-semibold uppercase tracking-wider text-violet-100">Wallet balance</p><p className="mt-1 text-2xl font-black text-white"><AnimatedCurrency value={wallet} /></p></div>
        <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-white">1 minute</span>
      </div>
    </section>
  );
}

export default GameHeader;
