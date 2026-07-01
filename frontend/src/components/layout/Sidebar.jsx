import {
  LayoutDashboard,
  Building2,
  ArrowRightLeft,
  Users,
  ShoppingCart,
  History,
  MapPin,
  RefreshCcw,
  Map,
  Database,
  Printer,
  Trash2,
  LogOut,
  ChevronRight,
} from "lucide-react";
import { NavLink } from "react-router-dom";

const sidebarMenus = [
  {
    title: "Sponsor Dashboard",
    path: "/sponsor-dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Programme Center",
    path: "/programme-center",
    icon: Building2,
  },
  {
    title: "Transfer Coupons",
    path: "/transfer-coupons",
    icon: ArrowRightLeft,
  },
  {
    title: "Transfer Coupons List",
    path: "/transfer-coupons-list",
    icon: ArrowRightLeft,
  },
  {
    title: "Sponsor List",
    path: "/sponsor-list",
    icon: Users,
  },
  {
    title: "Sponsor Purchase",
    path: "/sponsor-purchase",
    icon: ShoppingCart,
  },
  {
    title: "Coupon Purchased",
    path: "/coupon-purchased",
    icon: ChevronRight,
  },
  {
    title: "Coupon Redeemed",
    path: "/coupon-redeemed-report",
    icon: ChevronRight,
  },
  {
    title: "Shubhayatra Redemptions",
    path: "/redemptions",
    icon: ChevronRight,
  },
  {
    title: "POS Transaction Report",
    path: "/pos-transaction",
    icon: ChevronRight,
  },
  {
    title: "Sponsor Coupon History",
    path: "/history",
    icon: History,
  },
  {
    title: "Facility Center",
    path: "/facility-center",
    icon: MapPin,
  },
  {
    title: "Facility Transaction",
    path: "/facility-transaction",
    icon: RefreshCcw,
  },
  {
    title: "Constituencies",
    path: "/constituencies",
    icon: Map,
  },
  {
    title: "Temporary Data",
    path: "/temporary-data",
    icon: Database,
  },
  {
    title: "Print Pass",
    path: "/print-pass",
    icon: Printer,
  },
  {
    title: "Delete Account",
    path: "/delete-account",
    icon: Trash2,
  },
];

export default function Sidebar({ isOpen, setIsOpen }) {
  return (
    <aside className={`fixed left-0 top-0 flex h-screen w-64 flex-col bg-[#6E220B] text-white z-50 transition-transform duration-300 transform lg:translate-x-0 ${
      isOpen ? "translate-x-0" : "-translate-x-full"
    }`}>

      {/* Logo */}
      <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
        <div className="flex items-center gap-4">
          <div className="flex h-10 w-10 items-center justify-center rounded bg-white font-bold text-xl text-[#6E220B]">
            A
          </div>
          <h2 className="text-3xl font-semibold tracking-wide">
            Admin
          </h2>
        </div>
        {/* Close Button on Mobile */}
        <button
          onClick={() => setIsOpen(false)}
          className="lg:hidden text-white hover:text-orange-300 cursor-pointer"
          aria-label="Close menu"
        >
          <span className="text-2xl">&times;</span>
        </button>
      </div>

      {/* Menu */}
      <div
        className="flex-1 overflow-y-auto py-4 sidebar-scroll"
      >
        {sidebarMenus.map(({ title, path, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            onClick={() => setIsOpen(false)}
            className={({ isActive }) =>
              `group flex items-center gap-4 px-6 py-3 text-[15px] transition-all duration-200
              ${
                isActive
                  ? "border-l-4 border-orange-400 bg-white/10 font-semibold"
                  : "border-l-4 border-transparent hover:bg-white/5"
              }`
            }
          >
            <Icon
              size={20}
              className="text-white/90 group-hover:text-orange-300"
            />

            <span>{title}</span>
          </NavLink>
        ))}
      </div>

      {/* Logout */}
      <div className="border-t border-white/10 p-4">
        <NavLink
          to="/logout"
          onClick={() => setIsOpen(false)}
          className={({ isActive }) =>
            `flex w-full items-center gap-4 px-2 py-2 transition cursor-pointer ${
              isActive ? "text-orange-300" : "hover:text-orange-300"
            }`
          }
        >
          <LogOut size={20} />
          Logout
        </NavLink>
      </div>
    </aside>
  );
}