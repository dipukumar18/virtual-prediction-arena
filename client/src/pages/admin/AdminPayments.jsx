import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import API from "../../services/api";

function AdminPayments({ type }) {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const config = { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } };
  const label = type === "deposit" ? "Recharge" : "Withdrawal";

  const load = useCallback(async () => {
    setLoading(true);
    try { const response = await API.get(`/admin/payments?type=${type}&status=pending`, config); setRequests(response.data.transactions); }
    catch (error) { toast.error(error.response?.data?.message || "Unable to load requests"); }
    finally { setLoading(false); }
  }, [type]);

  useEffect(() => { load(); }, [load]);
  const update = async (id, status) => {
    try { const response = await API.patch(`/admin/payments/${id}`, { status }, config); toast.success(response.data.message); load(); }
    catch (error) { toast.error(error.response?.data?.message || "Action failed"); }
  };

  return <div className="mx-auto max-w-6xl"><div className="flex items-end justify-between gap-4"><div><p className="text-sm font-semibold uppercase tracking-widest text-violet-400">Payments</p><h1 className="mt-1 text-4xl font-bold">Pending {label} requests</h1><p className="mt-2 text-slate-400">Approve only after validating the payment details.</p></div><button onClick={load} className="rounded-xl border border-slate-700 px-4 py-2 font-semibold hover:bg-slate-800">Refresh</button></div>
    <section className="mt-8 overflow-hidden rounded-3xl border border-slate-800 bg-slate-900"><div className="overflow-x-auto"><table className="w-full min-w-[760px]"><thead className="bg-slate-800/70 text-left text-sm text-slate-400"><tr><th className="px-6 py-4">User</th><th className="px-6 py-4">Mobile</th><th className="px-6 py-4">Amount</th><th className="px-6 py-4">Requested</th><th className="px-6 py-4 text-right">Action</th></tr></thead><tbody>{loading ? <tr><td colSpan="5" className="px-6 py-12 text-center text-slate-500">Loading requests...</td></tr> : requests.length ? requests.map((request) => <tr key={request._id} className="border-t border-slate-800"><td className="px-6 py-5 font-semibold">{request.user?.fullName || "Deleted user"}</td><td className="px-6 py-5 text-slate-400">{request.user?.mobile || "—"}</td><td className="px-6 py-5 text-lg font-bold text-yellow-300">₹{Number(request.amount).toLocaleString("en-IN")}</td><td className="px-6 py-5 text-slate-400">{new Date(request.createdAt).toLocaleString("en-IN")}</td><td className="px-6 py-5"><div className="flex justify-end gap-3"><button onClick={() => update(request._id, "rejected")} className="rounded-lg bg-red-500/20 px-3 py-2 text-sm font-bold text-red-300 hover:bg-red-500/30">Reject</button><button onClick={() => update(request._id, "approved")} className="rounded-lg bg-green-500 px-3 py-2 text-sm font-bold text-slate-950 hover:bg-green-400">Approve</button></div></td></tr>) : <tr><td colSpan="5" className="px-6 py-12 text-center text-slate-500">No pending {label.toLowerCase()} requests.</td></tr>}</tbody></table></div></section>
  </div>;
}
export default AdminPayments;
