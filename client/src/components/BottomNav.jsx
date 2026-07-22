import { Link, useLocation } from "react-router-dom";

function BottomNav() {

  const location = useLocation();

  const menus = [

    {
      name: "Home",
      path: "/",
      icon: "🏠",
    },

    {
      name: "Game",
      path: "/game",
      icon: "🎮",
    },

    {
      name: "Wallet",
      path: "/wallet",
      icon: "💰",
    },

    {
      name: "Profile",
      path: "/profile",
      icon: "👤",
    },

  ];

  return (

    <div className="fixed bottom-0 left-0 right-0 bg-slate-900 border-t border-slate-700 h-20 z-50">

      <div className="max-w-5xl mx-auto h-full flex justify-around items-center">

        {menus.map((menu) => (

          <Link
            key={menu.path}
            to={menu.path}
            className={`flex flex-col items-center transition

            ${
              location.pathname === menu.path

                ? "text-violet-500"

                : "text-slate-400"

            }`}
          >

            <span className="text-2xl">

              {menu.icon}

            </span>

            <span className="text-sm font-semibold">

              {menu.name}

            </span>

          </Link>

        ))}

      </div>

    </div>

  );

}

export default BottomNav;