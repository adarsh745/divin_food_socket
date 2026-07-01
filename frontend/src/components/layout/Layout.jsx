import { useState } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";
import { Outlet } from "react-router-dom";
import { useState } from "react";

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="bg-[#F8F4F1] min-h-screen">

      {/* Sidebar — always visible on lg+, toggled on mobile/tablet */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Header — passes toggle handler for the hamburger button */}
      <Header onMenuClick={() => setSidebarOpen(prev => !prev)} />

      {/* Main content — offset by sidebar width only on large screens */}
      <main className="lg:ml-64 mt-16 min-h-screen p-6">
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