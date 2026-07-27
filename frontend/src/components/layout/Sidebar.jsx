import {
  LayoutDashboard,
  Building2,
  ArrowRightLeft,
  Users,
  History,
  MapPin,
  RefreshCcw,
  Map,
  LogOut,
  ChevronRight,
  X,
  ClipboardList,
  Star,
} from "lucide-react";
import { NavLink } from "react-router-dom";

//redux logOut 
import { useSelector, useDispatch } from "react-redux"
import { sponsorLogin, logout } from "../../slice/authSlice";

const sidebarMenus = [
  {
    title: "Admin Dashboard",
    path: "/admin-dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Sponsor Dashboard",
    path: "/sponsor-dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Buy Coupons",
    path: "/buy-coupons",
    icon: ClipboardList,
  },

  {
    title: "My Coupons",
    path: "/my-coupons",
    icon: ClipboardList,
  },
  {
    title: "Coupon Transfer",
    path: "/coupon-transfer",
    icon: ArrowRightLeft,
  },
  {
    title: "Coupon Tracking",
    path: "/coupon-tracking",
    icon: ArrowRightLeft,
  },

  {
    title: "Programme Center",
    path: "/programme-center",
    icon: Building2,
  },
  {
    title: "My Profile",
    path: "/user-profile",
    icon: ClipboardList,
  },
  // {
  //   title: "Coupon Purchased List",
  //   path: "/coupon-purchased-list",
  //   icon: ClipboardList,
  // },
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
    title: "Coupon Purchased Report",
    path: "/coupon-purchased-report",
    icon: ChevronRight,
  },
  {
    title: "Coupon Redeemed Report",
    path: "/coupon-redeemed-report",
    icon: ChevronRight,
  },
  {
    title: "Redeem Coupon",
    path: "/redeem-coupon",
    icon: ChevronRight,
  },
  {
    title: "POS Transaction Report",
    path: "/pos-transaction",
    icon: ChevronRight,
  },
  // {
  //   title: "Sponsor Coupon History",
  //   path: "/sponsor-coupon-history",
  //   icon: History,
  // },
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
    title: "Referral and Reward Points",
    path: "/referral-n-reward-points",
    icon: Star,
  },
  // {
  //   title: "Delete Account",
  //   path: "/delete-account",
  //   icon: ChevronRight,
  // },

];

export default function Sidebar({ isOpen, onClose }) {

  const dispatch = useDispatch()

  function handleLogout() {

    dispatch(logout())
    navigate("/logout")
    onClose()

  }


  const userStr = localStorage.getItem("auth_user");
  let userRole = "";
  try {
    if (userStr && userStr !== "undefined") {
      userRole = JSON.parse(userStr).role;
    }
  } catch (e) {
    console.error(e);
  }

  const filteredMenus = sidebarMenus.filter(menu => {
    if (userRole === "admin") {
      return [
        "/admin-dashboard",
        "/programme-center",
        "/transfer-coupons",
        "/transfer-coupons-list",
        "/sponsor-list",
        "/coupon-purchased-report",
        "/coupon-redeemed-report",
        "/redeem-coupon",
        "/pos-transaction",
        "/facility-center",
        "/facility-transaction",
        "/constituencies"
      ].includes(menu.path);
    } else if (userRole === "sponsor") {
      return [
        "/sponsor-dashboard",
        "/buy-coupons",
        "/my-coupons",
        "/coupon-transfer",
        "/coupon-tracking",
        "/referral-n-reward-points",
        "/user-profile",


      ].includes(menu.path);
    }
    return false;
  });

  const roleName = userRole === "admin" ? "Admin" : userRole === "sponsor" ? "Sponsor" : "";
  const initialLetter = roleName ? roleName.charAt(0) : "";

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 z-50 flex h-screen w-64 flex-col bg-[#6E220B] text-white transition-transform duration-300 ease-in-out
        ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
      >
        {/* Logo */}
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
          <div className="flex items-center gap-4">
            <div className="flex h-10 w-10 items-center justify-center rounded bg-white font-bold text-xl text-[#6E220B]">
              {initialLetter}
            </div>
            <h2 className="text-3xl font-semibold tracking-wide">
              {roleName}
            </h2>
          </div>

          <button
            onClick={onClose}
            className="lg:hidden text-white/70 hover:text-white"
          >
            <X size={24} />
          </button>
        </div>

        {/* Menu */}
        <div className="flex-1 overflow-y-auto py-4 sidebar-scroll">
          {filteredMenus.map(({ title, path, icon: Icon }) => (
            <NavLink
              key={path}
              to={path}
              end={path === "/admin-dashboard" || path === "/sponsor-dashboard"}
              onClick={onClose}
              className={({ isActive }) =>
                `group flex items-center gap-4 px-6 py-3 text-[15px] transition-all duration-200 ${isActive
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

            onClick={() => handleLogout()}
            className={({ isActive }) =>
              `flex items-center gap-4 px-2 py-2 transition ${isActive ? "text-orange-300" : "hover:text-orange-300"
              }`
            }
          >
            <LogOut size={20} />
            <span>Logout</span>
          </NavLink>
        </div>
      </aside>
    </>
  );
}