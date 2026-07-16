import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Bell,
  Search,
  ChevronDown,
  Menu,
  Check,
  Wallet,
  ArrowRightLeft,
  AlertTriangle,
  Sparkles,
  Star,
  Gift,
  Building2,
} from "lucide-react";
import NotificationsDropdown from "../NotificationsDropdown";
import api from "../../services/api";

export default function Header({ onMenuClick }) {
  const [showNotifications, setShowNotifications] = useState(false);
  const [notification , setNotification] = useState([]);
  const userStr = localStorage.getItem("auth_user");
  const navigate = useNavigate();
  let username = "Guest";
  let roleName = "";
  try {
    if (userStr) {
      const user = JSON.parse(userStr);
      username = user.username === "admin" ? "Admin User" : user.username === "sponsor" ? "Sponsor User" : user.username;
      roleName = user.role === "admin" ? "Admin" : user.role === "sponsor" ? "Sponsor" : user.role;
    }
  } catch (e) {
    console.error(e);
  }
  const initialLetter = username.charAt(0).toUpperCase();

  //getAll notifications 

  const getAllnotifications=async()=>{
    try {

      const fetchData= await api.get("")
      setNotification(fetchData.data.data);
      

    } catch (error) {
      console.log(error);
      
    }
  }

  useEffect(()=>{
    getAllnotifications();
  },[])



  const Notifications = [
    {
  id: 1,
  transactionId: "TXN768908976",
  category: "Coupons",
  title: "Coupon Purchase Successful",
  description: "You purchased 20 coupons successfully.",
  time: "2 min ago",
  icon: Check,
  iconBg: "bg-green-100 text-green-600 border-green-200",
  actionText: "View Receipt",
  unread: true,
},
    {
      id: 2,
      category: "Coupons",
      title: "Coupons Allocated",
      description: "15 coupons allocated to Food Bank and 5 coupons added to your Sponsor Wallet.",
      time: "10 min ago",
      icon: Wallet,
      iconBg: "bg-blue-100 text-blue-600 border-blue-200",
      actionText: "View My Coupons",
      unread: true,
    },
    {
      id: 3,
      category: "Transfers",
      title: "Coupon Transferred",
      description: "5 coupons were transferred to ABC Facility Center.",
      time: "1 hour ago",
      icon: ArrowRightLeft,
      iconBg: "bg-purple-100 text-purple-600 border-purple-200",
      actionText: "View History",
      unread: true,
    },
    {
      id: 4,
      category: "Coupons",
      title: "Coupon Expiring Soon",
      description: "Coupon FDV25050018 will expire in 7 days.",
      time: "Yesterday",
      icon: AlertTriangle,
      iconBg: "bg-orange-100 text-orange-600 border-orange-200",
      actionText: "Transfer Now",
      unread: true,
    },
    {
      id: 5,
      category: "Rewards",
      title: "Reward Points Credited",
      description: "+25 Reward Points have been credited to your account.",
      time: "2 days ago",
      icon: Sparkles,
      iconBg: "bg-teal-100 text-teal-600 border-teal-200",
      actionText: "View Rewards",
      unread: true,
    },
    {
      id: 6,
      category: "Rewards",
      title: "Reward Coupon Generated",
      description: "105 Reward Points were automatically converted into 1 coupon.",
      time: "2 days ago",
      icon: Star,
      iconBg: "bg-amber-100 text-amber-600 border-amber-200",
      actionText: "View Coupon",
      unread: false,
    },
    {
      id: 7,
      category: "Special Occasion",
      title: "Special Occasion Auto Transfer Completed",
      description: "Your special occasion coupons have been transferred successfully.",
      time: "3 days ago",
      icon: Gift,
      iconBg: "bg-pink-100 text-pink-600 border-pink-200",
      actionText: "View Details",
      unread: false,
    },
    {
      id: 8,
      category: "Facility",
      title: "Coupon Purchase Successful",
      description: "ABC Facility Center is now accepting coupon transfers.",
      time: "3 days ago",
      icon: Building2,
      iconBg: "bg-[#EBF5FB] text-[#2980B9] border-[#AED6F1]",
      actionText: "Transfer Coupon",
      unread: false,
    },
  ];

  const tabs = ["All", "Coupons", "Transfers", "Rewards", "Special Occasion", "Facility"];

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
              {roleName === "Sponsor" ? "S" : "A"}
            </div>

            <div className="hidden sm:block">
              <h1 className="text-[#D15A0A] font-bold text-lg lg:text-xl leading-tight">
                Shubhayatra
              </h1>

              <span className="bg-orange-100 text-[#D15A0A] text-[10px] lg:text-xs px-2 py-0.5 lg:py-1 rounded inline-block">
                {roleName === "Sponsor" ? "Sponsor Portal" : "Admin Portal"}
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

        <div className="flex items-center gap-4 relative">
          <button
            onClick={() => setShowNotifications(prev => !prev)}
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 text-gray-700 hover:bg-gray-100 cursor-pointer"
          >
            <Bell size={22} />
            <span className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-red-600 text-[10px] font-bold text-white border-2 border-white">8</span>
          </button>

          {showNotifications && (
            <>
              <div
                className="fixed inset-0 z-40 bg-black/10 sm:bg-transparent"
                onClick={() => setShowNotifications(false)}
              />
              <NotificationsDropdown
                onClose={() => setShowNotifications(false)}
                notifications={Notifications}
                tabs={tabs}
              />
            </>
          )}

          <div className="flex items-center gap-3 cursor-pointer">
            <div className="w-10 h-10 rounded-full bg-orange-600 text-white flex items-center justify-center font-semibold">
              {initialLetter}
            </div>

            <div className="hidden md:block">
              <h4 className="text-sm font-semibold">{username}</h4>
              <p className="text-xs text-gray-500">{roleName}</p>
            </div>

            <ChevronDown size={18} className="text-gray-500" />
          </div>
        </div>
      </div>
    </header>
  );
}