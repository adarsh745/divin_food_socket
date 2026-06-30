import { useState } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";
import { Outlet } from "react-router-dom";

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="bg-[#F8F4F1] min-h-screen">

      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <Header onMenuClick={() => setSidebarOpen((open) => !open)} />

      <main className="lg:ml-64 mt-16 min-h-screen p-4 sm:p-6">
        <Outlet />
      </main>

    </div>
  );
}