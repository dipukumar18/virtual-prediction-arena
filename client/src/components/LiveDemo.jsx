function LiveDemo() {
  return (
    <section className="bg-slate-900 py-24 px-6">

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">

        {/* Left */}

        <div>

          <h2 className="text-5xl font-bold text-white">
            Live Prediction
            <span className="text-violet-500"> Demo</span>
          </h2>

          <p className="text-slate-400 mt-6 leading-8 text-lg">
            Every prediction round lasts 60 seconds.
            Select Big/Small or choose your lucky number
            and wait for the live result.
          </p>

          <div className="mt-10 flex gap-5">

            <button className="bg-green-600 px-8 py-4 rounded-xl font-bold hover:bg-green-700 duration-300">
              BIG
            </button>

            <button className="bg-red-600 px-8 py-4 rounded-xl font-bold hover:bg-red-700 duration-300">
              SMALL
            </button>

          </div>

        </div>

        {/* Right */}

        <div className="bg-slate-950 rounded-3xl border border-slate-800 p-8 shadow-2xl">

          <div className="flex justify-between">

            <span className="text-slate-400">
              Period
            </span>

            <span className="text-violet-500 font-bold">
              20260705001
            </span>

          </div>

          <div className="mt-10 text-center">

            <p className="text-slate-400">
              Countdown
            </p>

            <h1 className="text-7xl font-bold text-green-400 mt-3">
              00:47
            </h1>

          </div>

          <div className="grid grid-cols-5 gap-3 mt-12">

            {[0,1,2,3,4,5,6,7,8,9].map((n)=>(
              <button
                key={n}
                className="aspect-square rounded-xl bg-slate-800 hover:bg-violet-600 duration-300"
              >
                {n}
              </button>
            ))}

          </div>

          <button className="w-full mt-10 bg-violet-600 py-4 rounded-xl text-lg font-bold hover:bg-violet-700 duration-300">
            Place Prediction
          </button>

        </div>

      </div>

    </section>
  );
}

export default LiveDemo;