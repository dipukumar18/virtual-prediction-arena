import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="relative overflow-hidden bg-slate-950 text-white">

      {/* Background Glow */}

      <div className="absolute -top-32 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-violet-600/20 blur-3xl"></div>

      <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-fuchsia-600/10 blur-3xl"></div>

      <div className="mx-auto flex min-h-[90vh] max-w-7xl flex-col items-center justify-center px-6 text-center">

        <span className="rounded-full border border-violet-500/30 bg-violet-500/10 px-5 py-2 text-sm text-violet-300">
          🚀 India's Modern Prediction Platform
        </span>

        <h1 className="mt-8 text-5xl font-extrabold leading-tight md:text-7xl lg:text-8xl">

          Predict.

          <br />

          <span className="text-violet-500">
            Play.
          </span>

          <br />

          Win.

        </h1>

        <p className="mt-8 max-w-3xl text-lg text-slate-400 md:text-xl">

          Experience real-time prediction rounds with wallet,
          leaderboard, secure authentication and premium gaming UI.

        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-5">

          <Link
            to="/register"
            className="rounded-xl bg-violet-600 px-8 py-4 text-lg font-semibold hover:bg-violet-700 duration-300"
          >
            Register Now
          </Link>

          <Link
            to="/login"
            className="rounded-xl border border-violet-500 px-8 py-4 text-lg font-semibold hover:bg-violet-600 duration-300"
          >
            Login
          </Link>

        </div>

      </div>

    </section>
  );
}

export default Hero;