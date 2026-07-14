import { useState } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";
import { Outlet, useLocation } from "react-router-dom";

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const hideLayout = location.pathname === "/logout";

  return (
    <div className="bg-[#F8F4F1] min-h-screen">

      {/* Sidebar — always visible on lg+, toggled on mobile/tablet */}
      
      {/* Header — passes toggle handler for the hamburger button */}
      {!hideLayout && (
  <Sidebar
    isOpen={sidebarOpen}
    onClose={() => setSidebarOpen(false)}
  />
)}

{!hideLayout && (
  <Header
    onMenuClick={() => setSidebarOpen(prev => !prev)}
  />
)}

      {/* Main content — offset by sidebar width only on large screens */}
      <main
  className={
    hideLayout
      ? "min-h-screen"
      : "lg:ml-64 mt-16 min-h-screen p-6"
  }
>
        <Outlet />
      </main>

      {/* Overlay for mobile sidebar */}
      {/* Overlay for mobile sidebar */}
{!hideLayout && sidebarOpen && (
  <div
    className="fixed inset-0 bg-black/50 z-40 lg:hidden"
    onClick={() => setSidebarOpen(false)}
  />
)}
    </div>
  );
}