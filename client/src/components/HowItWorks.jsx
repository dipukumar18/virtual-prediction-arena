function HowItWorks() {
  const steps = [
    {
      no: "01",
      title: "Create Account",
      desc: "Register yourself in just a few seconds."
    },
    {
      no: "02",
      title: "Add Balance",
      desc: "Deposit virtual coins into your wallet."
    },
    {
      no: "03",
      title: "Place Prediction",
      desc: "Choose Big/Small or Number and join the round."
    },
    {
      no: "04",
      title: "Win Rewards",
      desc: "If your prediction is correct, rewards are added instantly."
    }
  ];

  return (
    <section className="bg-slate-950 py-24 px-6">

      <div className="max-w-7xl mx-auto">

        <h2 className="text-4xl font-bold text-center text-white">
          How It
          <span className="text-violet-500"> Works</span>
        </h2>

        <p className="text-slate-400 text-center mt-4">
          Just 4 simple steps to start playing.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">

          {steps.map((step) => (

            <div
              key={step.no}
              className="rounded-2xl border border-slate-800 bg-slate-900 p-8 hover:border-violet-500 hover:-translate-y-2 duration-300"
            >

              <div className="w-16 h-16 rounded-full bg-violet-600 flex items-center justify-center text-2xl font-bold">
                {step.no}
              </div>

              <h3 className="mt-6 text-2xl font-bold text-white">
                {step.title}
              </h3>

              <p className="mt-4 text-slate-400 leading-7">
                {step.desc}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default HowItWorks;