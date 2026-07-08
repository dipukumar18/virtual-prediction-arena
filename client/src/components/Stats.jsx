function Stats() {
  const stats = [
    {
      title: "Players",
      value: "5,000+",
      icon: "👥",
    },
    {
      title: "Prize Pool",
      value: "₹25L+",
      icon: "💰",
    },
    {
      title: "Live Round",
      value: "00:47",
      icon: "⏱",
    },
    {
      title: "Uptime",
      value: "99.9%",
      icon: "⚡",
    },
  ];

  return (
    <section className="bg-slate-950 pb-20 px-6">

      <div className="max-w-7xl mx-auto">

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">

          {stats.map((item, index) => (

            <div
              key={index}
              className="rounded-2xl border border-slate-800 bg-slate-900 p-8 text-center hover:border-violet-500 hover:-translate-y-2 duration-300"
            >

              <div className="text-5xl">
                {item.icon}
              </div>

              <h2 className="mt-5 text-4xl font-bold text-violet-500">
                {item.value}
              </h2>

              <p className="mt-2 text-slate-400">
                {item.title}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Stats;