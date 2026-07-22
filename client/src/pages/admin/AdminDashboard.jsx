function AdminDashboard() {
  return (

    <div>

      <h1 className="text-4xl font-bold">
        Dashboard
      </h1>

      <p className="text-slate-400 mt-2">
        Welcome Admin 👋
      </p>

      <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-6 mt-10">

        <div className="bg-slate-900 rounded-2xl p-6">
          <p className="text-slate-400">Total Users</p>
          <h2 className="text-4xl font-bold mt-3">
            0
          </h2>
        </div>

        <div className="bg-slate-900 rounded-2xl p-6">
          <p className="text-slate-400">
            Running Round
          </p>
          <h2 className="text-4xl font-bold mt-3">
            --
          </h2>
        </div>

        <div className="bg-slate-900 rounded-2xl p-6">
          <p className="text-slate-400">
            Today's Bets
          </p>
          <h2 className="text-4xl font-bold mt-3">
            ₹0
          </h2>
        </div>

        <div className="bg-slate-900 rounded-2xl p-6">
          <p className="text-slate-400">
            Profit
          </p>
          <h2 className="text-4xl font-bold mt-3 text-green-400">
            ₹0
          </h2>
        </div>

      </div>

    </div>

  );
}

export default AdminDashboard;