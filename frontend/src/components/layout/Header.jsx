import {
  Bell,
  Search,
  ChevronDown,
  Menu,
} from "lucide-react";

export default function Header({ toggleSidebar }) {
  return (
    <header className="fixed top-0 left-0 lg:left-64 right-0 h-16 bg-white border-b border-gray-200 shadow-sm z-30 transition-all duration-300">

      <div className="flex items-center justify-between h-full px-4 sm:px-8">

        {/* Left */}

        <div className="flex items-center gap-4 sm:gap-6">

          {/* Hamburger Menu on Mobile */}
          <button
            onClick={toggleSidebar}
            className="lg:hidden text-gray-700 hover:text-[#D15A0A] p-1 rounded-md hover:bg-gray-100 cursor-pointer"
            aria-label="Toggle sidebar"
          >
            <Menu size={24} />
          </button>

          {/* Logo */}

          <div className="flex items-center gap-3">

            <div className="w-10 h-10 rounded-full bg-[#6A210B] text-white flex items-center justify-center font-bold">
              S
            </div>

            <div>
              <h1 className="text-[#D15A0A] font-bold text-xl">
                Shubhayatra
              </h1>

              <span className="bg-orange-100 text-[#D15A0A] text-xs px-2 py-1 rounded">
                Admin Portal
              </span>
            </div>

          </div>

          {/* Search */}

          <div className="relative hidden lg:block">

            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              placeholder="Search dashboard..."
              className="w-[420px] rounded-xl border border-gray-200 bg-gray-50 py-3 pl-11 pr-4 text-sm outline-none focus:border-orange-400 focus:bg-white"
            />

          </div>

        </div>

        {/* Right */}

        <div className="flex items-center gap-6">

          {/* Notification */}

          <button className="relative">

            <Bell
              size={22}
              className="text-gray-700"
            />

            <span className="absolute -top-1 -right-1 h-2 w-2 rounded-full bg-orange-500"></span>

          </button>

          {/* User */}

          <div className="flex items-center gap-3 cursor-pointer">

            <div className="w-10 h-10 rounded-full bg-orange-600 text-white flex items-center justify-center font-semibold">
              A
            </div>

            <div className="hidden md:block">

              <h4 className="text-sm font-semibold">
                Admin User
              </h4>

              <p className="text-xs text-gray-500">
                Super Admin
              </p>

            </div>

            <ChevronDown
              size={18}
              className="text-gray-500"
            />

          </div>

        </div>

      </div>

    </header>
  );
}