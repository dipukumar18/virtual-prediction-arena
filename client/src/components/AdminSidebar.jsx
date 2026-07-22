import { NavLink } from "react-router-dom";

function AdminSidebar() {

  const menu = [

    {
      name: "Dashboard",
      path: "/admin",
    },

    {
      name: "Users",
      path: "/admin/users",
    },

    {
      name: "Deposits",
      path: "/admin/deposits",
    },

    {
      name: "Withdraws",
      path: "/admin/withdraws",
    },

    {
      name: "Game",
      path: "/admin/game",
    },

    {
      name: "Settings",
      path: "/admin/settings",
    },

  ];

  return (

    <div className="w-72 bg-slate-900 border-r border-slate-800 p-6">

      <h1 className="text-2xl font-bold text-violet-500 mb-10">

        Admin Panel

      </h1>

      <div className="space-y-3">

        {menu.map((item) => (

          <NavLink

            key={item.path}

            to={item.path}

            className={({ isActive }) =>

              `block rounded-xl px-5 py-4 duration-300 cursor-pointer ${
                isActive
                  ? "bg-violet-600"
                  : "hover:bg-slate-800"
              }`

            }

          >

            {item.name}

          </NavLink>

        ))}

      </div>

    </div>

  );

}

export default AdminSidebar;