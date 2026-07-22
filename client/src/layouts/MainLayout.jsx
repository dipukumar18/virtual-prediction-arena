import { Outlet, useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";
import BottomNav from "../components/BottomNav";

function MainLayout() {

  const location = useLocation();

  const token = localStorage.getItem("token");

  const hideBottomNav =
    !token ||
    location.pathname === "/login" ||
    location.pathname === "/register";

  return (
    <>
      <Navbar />

      <main className="pb-24">
        <Outlet />
      </main>

      {!hideBottomNav && <BottomNav />}

    </>
  );
}

export default MainLayout;