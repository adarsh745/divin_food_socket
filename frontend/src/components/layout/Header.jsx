import {
  Bell,
  Search,
  ChevronDown,
  Menu,
} from "lucide-react";

export default function Header({ onMenuClick }) {
  return (
    <header className="fixed top-0 left-0 lg:left-64 right-0 h-16 bg-white border-b border-gray-200 shadow-sm z-30 transition-all duration-300">

      <div className="flex items-center justify-between h-full px-4 lg:px-8">

        {/* Left */}

        <div className="flex items-center gap-4 lg:gap-6">
          
          {/* Hamburger Menu - Mobile/Tablet Only */}
          <button 
            onClick={onMenuClick}
            className="lg:hidden p-2 -ml-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <Menu size={24} />
          </button>

          {/* Logo */}

          <div className="flex items-center gap-2 lg:gap-3">

            <div className="w-8 h-8 lg:w-10 lg:h-10 rounded-full bg-[#6A210B] text-white flex items-center justify-center font-bold text-sm lg:text-base">
              S
            </div>

            <div className="hidden sm:block">
              <h1 className="text-[#D15A0A] font-bold text-lg lg:text-xl leading-tight">
                Shubhayatra
              </h1>

              <span className="bg-orange-100 text-[#D15A0A] text-[10px] lg:text-xs px-2 py-0.5 lg:py-1 rounded inline-block">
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
              className="w-48 lg:w-64 xl:w-[420px] rounded-xl border border-gray-200 bg-gray-50 py-3 pl-11 pr-4 text-sm outline-none focus:border-orange-400 focus:bg-white transition-all"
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