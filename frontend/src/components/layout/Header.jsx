import {
  Bell,
  Search,
  ChevronDown,
  Menu,
} from "lucide-react";

export default function Header({ onMenuClick }) {
  return (
    <header className="fixed top-0 left-0 right-0 h-16 bg-white border-b border-gray-200 shadow-sm z-50 lg:left-64">
      <div className="flex h-full items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4">
          <button
            onClick={onMenuClick}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 text-gray-600 transition hover:bg-gray-100 lg:hidden"
            aria-label="Open menu"
          >
            <Menu size={20} />
          </button>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#6A210B] text-white flex items-center justify-center font-bold">
              S
            </div>

            <div className="hidden sm:block">
              <h1 className="text-[#D15A0A] font-bold text-lg">Shubhayatra</h1>
              <span className="bg-orange-100 text-[#D15A0A] text-[10px] px-2 py-1 rounded">
                Admin Portal
              </span>
            </div>
          </div>
        </div>

        <div className="relative hidden lg:block flex-1 max-w-xl mx-6">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            type="text"
            placeholder="Search dashboard..."
            className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-11 pr-4 text-sm outline-none focus:border-orange-400 focus:bg-white"
          />
        </div>

        <div className="flex items-center gap-4">
          <button className="relative inline-flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 text-gray-700 hover:bg-gray-100">
            <Bell size={22} />
            <span className="absolute -top-1 -right-1 h-2 w-2 rounded-full bg-orange-500"></span>
          </button>

          <div className="flex items-center gap-3 cursor-pointer">
            <div className="w-10 h-10 rounded-full bg-orange-600 text-white flex items-center justify-center font-semibold">
              A
            </div>

            <div className="hidden md:block">
              <h4 className="text-sm font-semibold">Admin User</h4>
              <p className="text-xs text-gray-500">Super Admin</p>
            </div>

            <ChevronDown size={18} className="text-gray-500" />
          </div>
        </div>
      </div>
    </header>
  );
}