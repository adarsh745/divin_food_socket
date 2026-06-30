import Sidebar from "./Sidebar";
import Header from "./Header";
import { Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <div className="bg-[#F8F4F1]">

      <Sidebar />

      <Header />

      <main className="ml-64 mt-16 min-h-screen p-6">
        <Outlet />
      </main>

    </div>
  );
}