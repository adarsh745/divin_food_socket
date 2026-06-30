import { useState } from "react";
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

      {/* Sidebar — always visible on lg+, toggled on mobile/tablet */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Header — passes toggle handler for the hamburger button */}
      <Header onMenuClick={() => setSidebarOpen(prev => !prev)} />

      {/* Main content — offset by sidebar width only on large screens */}
      <main className="lg:ml-64 mt-16 min-h-screen p-6">
        <Outlet />
      </main>
    </div>
  );
}