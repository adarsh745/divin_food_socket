import Sidebar from "./Sidebar";
import Header from "./Header";
import { Outlet } from "react-router-dom";
import { useState } from "react";

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="bg-[#F8F4F1] min-h-screen relative overflow-x-hidden">
      {/* Sidebar overlay backdrop for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden transition-opacity duration-300"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />

      <Header toggleSidebar={() => setSidebarOpen(prev => !prev)} />

      <main className="lg:ml-64 mt-16 min-h-screen p-4 sm:p-6 transition-all duration-300">
        <Outlet />
      </main>
    </div>
  );
}