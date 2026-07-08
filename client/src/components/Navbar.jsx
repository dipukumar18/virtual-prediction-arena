import { Link } from "react-router-dom";

function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/90 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-10">
        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-extrabold tracking-wide text-violet-500"
        >
          Virtual Prediction Arena
        </Link>

        {/* Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          <Link
            to="/"
            className="text-white transition hover:text-violet-400"
          >
            Home
          </Link>

          <Link
            to="/login"
            className="text-white transition hover:text-violet-400"
          >
            Login
          </Link>

          <Link
            to="/register"
            className="rounded-lg bg-violet-600 px-5 py-2 text-white transition hover:bg-violet-700"
          >
            Register
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button className="text-3xl text-white md:hidden">
          ☰
        </button>
      </div>
    </header>
  );
}

export default Navbar;