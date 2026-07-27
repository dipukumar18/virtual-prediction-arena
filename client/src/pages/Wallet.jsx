import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import API from "../services/api";
import socket, { connectSocket } from "../services/socket";
import AnimatedCurrency from "../components/AnimatedCurrency";

const authConfig = () => ({ headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } });
const amountClass = (type) => ["bet", "withdraw", "loss"].includes(type) ? "text-red-400" : "text-emerald-400";

function Wallet() {
  const [wallet, setWallet] = useState({ wallet: 0, totalWin: 0, totalLoss: 0, totalBet: 0 });
  const [transactions, setTransactions] = useState([]);
  const [banks, setBanks] = useState([]);
  const [selectedBankId, setSelectedBankId] = useState("");
  const [action, setAction] = useState(null);
  const [amount, setAmount] = useState(100);
  const [submitting, setSubmitting] = useState(false);

  const loadWallet = useCallback(async () => {
    const [walletResponse, historyResponse, bankResponse] = await Promise.all([
      API.get("/wallet", authConfig()), API.get("/wallet/history", authConfig()), API.get("/bank/accounts", authConfig()),
    ]);
    setWallet(walletResponse.data);
    setTransactions(historyResponse.data.transactions || []);
    const savedBanks = bankResponse.data.banks || [];
    setBanks(savedBanks);
    setSelectedBankId((current) => current || savedBanks[0]?._id || "");
  }, []);

  useEffect(() => {
    loadWallet().catch(() => toast.error("Wallet could not be loaded"));
    connectSocket();
    const onWalletUpdated = (data) => { setWallet((current) => ({ ...current, ...data })); loadWallet().catch(() => {}); };
    socket.on("walletUpdated", onWalletUpdated);
    return () => socket.off("walletUpdated", onWalletUpdated);
  }, [loadWallet]);

  const openRequest = (type) => { setAmount(type === "withdraw" ? 150 : 100); setAction(type); };
  const submitRequest = async (event) => {
    event.preventDefault();
    const numericAmount = Number(amount);
    if (!Number.isFinite(numericAmount) || numericAmount <= 0) return toast.error("Enter a valid amount");
    if (action === "withdraw" && numericAmount < 150) return toast.error("Minimum withdrawal is Rs. 150");
    if (action === "withdraw" && !selectedBankId) return toast.error("Add and select a bank account first");
    setSubmitting(true);
    try {
      const response = await API.post(`/wallet/${action}`, { amount: numericAmount, ...(action === "withdraw" ? { bankId: selectedBankId } : {}) }, authConfig());
      toast.success(response.data.message); setAction(null); loadWallet();
    } catch (error) { toast.error(error.response?.data?.message || "Request could not be submitted"); }
    finally { setSubmitting(false); }
  };

  return <main className="min-h-screen bg-slate-950 px-5 py-8 text-white"><div className="mx-auto max-w-5xl">
    <h1 className="text-3xl font-bold">Wallet</h1><p className="mt-1 text-slate-400">Live balance, withdrawals, and transaction activity.</p>
    <section className="mt-7 rounded-3xl border border-violet-500/40 bg-gradient-to-br from-violet-700 to-slate-900 p-7"><p className="text-violet-200">Available balance</p><h2 className="mt-2 text-5xl font-black"><AnimatedCurrency value={wallet.wallet} /></h2></section>
    <section className="mt-5 grid gap-4 sm:grid-cols-2"><button onClick={() => openRequest("deposit")} className="rounded-2xl bg-green-500 py-4 text-lg font-bold text-slate-950">Recharge wallet</button><button onClick={() => openRequest("withdraw")} className="rounded-2xl bg-red-500 py-4 text-lg font-bold">Withdraw funds</button></section>
    <p className="mt-3 text-center text-sm text-slate-500">Minimum withdrawal: Rs. 150. Manage accounts in <Link to="/bank" className="text-violet-400 underline">Bank / UPI</Link>.</p>
    <section className="mt-6 grid gap-4 sm:grid-cols-2">{[["Total bet", wallet.totalBet, "text-yellow-300"], ["Total winning", wallet.totalWin, "text-green-400"]].map(([label, value, color]) => <div key={label} className="rounded-2xl border border-slate-800 bg-slate-900 p-5"><p className="text-sm text-slate-400">{label}</p><p className={`mt-2 text-2xl font-bold ${color}`}><AnimatedCurrency value={value} /></p></div>)}</section>
    {action && <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"><form onSubmit={submitRequest} className="w-full max-w-md rounded-3xl border border-slate-700 bg-slate-900 p-6"><div className="flex items-center justify-between"><h2 className="text-2xl font-bold capitalize">{action} request</h2><button type="button" onClick={() => setAction(null)} className="text-sm text-slate-400">Close</button></div><p className="mt-2 text-sm text-slate-400">{action === "deposit" ? "Submit your recharge amount for review." : "Minimum Rs. 150. Funds are reserved while the request is reviewed."}</p><label className="mt-6 block text-sm text-slate-400">Amount<input autoFocus type="number" min={action === "withdraw" ? "150" : "1"} value={amount} onChange={(event) => setAmount(event.target.value)} className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-800 p-4 text-xl text-white outline-none focus:border-violet-500" /></label>{action === "withdraw" && <><div className="mt-3 grid grid-cols-3 gap-2">{[150, 300, 500].map((value) => <button type="button" key={value} onClick={() => setAmount(value)} className="rounded-lg bg-slate-800 py-2 text-sm font-bold">Rs. {value}</button>)}</div><div className="mt-5 flex items-center justify-between"><span className="text-sm text-slate-400">Send money to</span><Link to="/bank" onClick={() => setAction(null)} className="text-sm font-bold text-violet-400">+ Add bank</Link></div>{banks.length ? <select value={selectedBankId} onChange={(event) => setSelectedBankId(event.target.value)} className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-800 p-3 text-white">{banks.map((bank) => <option key={bank._id} value={bank._id}>{bank.accountLabel || bank.bankName} - **** {String(bank.accountNumber).slice(-4)}{bank.isDefault ? " (Default)" : ""}</option>)}</select> : <p className="mt-2 rounded-xl bg-amber-500/10 p-3 text-sm text-amber-200">No saved bank. Add one before withdrawing.</p>}</>}<button disabled={submitting || (action === "withdraw" && !banks.length)} className="mt-6 w-full rounded-xl bg-violet-600 py-4 font-bold disabled:opacity-50">{submitting ? "Submitting..." : `Submit ${action} request`}</button></form></div>}
    <section className="mt-8 rounded-3xl border border-slate-800 bg-slate-900 p-6"><h2 className="text-2xl font-bold">Transaction history</h2><div className="mt-5 overflow-x-auto"><table className="w-full min-w-[620px]"><thead className="border-b border-slate-700 text-left text-sm text-slate-400"><tr><th className="pb-3">Activity</th><th className="pb-3">Description</th><th className="pb-3">Date</th><th className="pb-3 text-right">Amount</th></tr></thead><tbody>{transactions.length ? transactions.map((item) => <tr key={item._id} className="border-b border-slate-800"><td className="py-4 font-semibold capitalize">{item.type}</td><td className="py-4 text-slate-400">{item.description || "-"}</td><td className="py-4 text-slate-400">{new Date(item.createdAt).toLocaleString("en-IN")}</td><td className={`py-4 text-right font-bold ${amountClass(item.type)}`}>{["bet", "withdraw", "loss"].includes(item.type) ? "-" : "+"}Rs. {Number(item.amount).toLocaleString("en-IN")}</td></tr>) : <tr><td colSpan="4" className="py-10 text-center text-slate-500">No transactions yet.</td></tr>}</tbody></table></div></section>
  </div></main>;
}

export default Wallet;
