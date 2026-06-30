import { useState } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";
import { Outlet } from "react-router-dom";

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="bg-[#F8F4F1] min-h-screen">

      <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />

      <Header setSidebarOpen={setSidebarOpen} />

      <main className="lg:ml-64 mt-16 min-h-screen p-4 md:p-6 transition-all duration-300">
        <Outlet />
      </main>

      {/* Overlay for mobile sidebar */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
}