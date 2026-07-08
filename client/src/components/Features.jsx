function Features() {
  const features = [
    {
      icon: "⚡",
      title: "Live Prediction",
      desc: "Real-time prediction rounds with instant result updates."
    },
    {
      icon: "🔒",
      title: "Secure Wallet",
      desc: "Deposit, withdraw and manage your wallet securely."
    },
    {
      icon: "🏆",
      title: "Leaderboard",
      desc: "Compete with top players and climb the rankings."
    },
    {
      icon: "📜",
      title: "Bet History",
      desc: "Track every prediction and transaction easily."
    },
    {
      icon: "🎯",
      title: "Fast Result",
      desc: "Automatic round result with countdown timer."
    },
    {
      icon: "💎",
      title: "Premium UI",
      desc: "Modern responsive interface built with React & Tailwind."
    }
  ];

  return (
    <section className="bg-slate-950 py-20 px-6">

      <div className="max-w-7xl mx-auto">

        <h2 className="text-4xl font-bold text-center text-white">
          Why Choose
          <span className="text-violet-500"> Us?</span>
        </h2>

        <p className="mt-4 text-center text-slate-400 max-w-2xl mx-auto">
          Everything you need for a modern prediction platform.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">

          {features.map((item, index) => (

            <div
              key={index}
              className="rounded-2xl border border-slate-800 bg-slate-900 p-8 hover:border-violet-500 hover:scale-105 duration-300"
            >

              <div className="text-5xl">
                {item.icon}
              </div>

              <h3 className="mt-6 text-2xl font-bold text-white">
                {item.title}
              </h3>

              <p className="mt-4 text-slate-400 leading-7">
                {item.desc}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Features;