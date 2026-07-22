import { Link, useNavigate } from "react-router-dom";

function Navbar() {

  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  const logout = () => {

    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");

    window.location.reload();

  };

  return (

    <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/90 backdrop-blur-md">

      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-10">

        <Link
          to="/"
          className="text-2xl font-extrabold tracking-wide text-violet-500"
        >
          Virtual Prediction Arena
        </Link>

        <nav className="hidden items-center gap-8 md:flex">

          <Link
            to="/"
            className="text-white hover:text-violet-400"
          >
            Home
          </Link>

          {token ? (
            <>

              <Link
                to="/game"
                className="text-white hover:text-violet-400"
              >
                Game
              </Link>

              <Link
                to="/wallet"
                className="text-white hover:text-violet-400"
              >
                Wallet
              </Link>

              <Link
                to="/profile"
                className="text-white hover:text-violet-400"
              >
                Profile
              </Link>

              <button
                onClick={logout}
                className="rounded-lg bg-red-600 px-5 py-2 text-white hover:bg-red-700 cursor-pointer"
              >
                Logout
              </button>

            </>
          ) : (
            <>

              <Link
                to="/login"
                className="text-white hover:text-violet-400"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="rounded-lg bg-violet-600 px-5 py-2 text-white hover:bg-violet-700"
              >
                Register
              </Link>

            </>
          )}

        </nav>

      </div>

    </header>

  );

}

export default Navbar;