import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  X,
  Check,
  Wallet,
  ArrowRightLeft,
  AlertTriangle,
  Sparkles,
  Star,
  Gift,
  Building2,
  List,
  Trash2,
} from "lucide-react";

export default function NotificationsDropdown({ onClose, notifications, tabs }) {
  const [activeTab, setActiveTab] = useState("All");
  const navigate = useNavigate();

  const filteredNotifications = activeTab === "All"
    ? notifications
    : notifications.filter(n => n.category === activeTab);

  const unreadCount = notifications.filter(n => n.unread).length;

  const handleClearAll = () => {
    setNotifications([]);
  };

 const handleAction = (notification) => {
  if (
    notification.title === "Coupon Purchase Successful" ||
    notification.actionText === "View Receipt"
  ) {
    navigate(`/receipt/${notification.transactionId || notification.id}`);
    onClose();
    return;
  }

  alert(`Triggered: ${notification.actionText}`);
};

  return (
    <>
      <div className="notifications-backdrop" onClick={onClose} />
      <div className="notifications-container absolute right-0 top-14 z-50 w-full max-w-[380px] sm:w-[380px] bg-white border border-gray-200 rounded-xl shadow-[0_10px_30px_rgba(0,0,0,0.1)] flex flex-col overflow-hidden text-left">
        {/* Header */}
        <div className="flex items-center justify-between p-3 border-b border-gray-100">
          <div className="flex items-center gap-1.5">
            <h3 className="text-base font-bold text-[#691E0B] m-0">Notifications</h3>
            {unreadCount > 0 && (
              <span className="bg-orange-50 text-orange-600 border border-orange-100 text-[10px] font-bold px-2 py-0.5 rounded-full">
                {unreadCount} Unread
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 cursor-pointer border-none bg-transparent p-1 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <X size={15} />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-1.5 p-2 overflow-x-auto whitespace-nowrap border-b border-gray-100 scrollbar-none">
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-2 py-1 rounded-md text-[11px] font-bold cursor-pointer transition-all border ${activeTab === tab
                ? "bg-[#D35219] text-white border-[#D35219]"
                : "bg-white text-gray-600 border-gray-200 hover:bg-gray-50"
                }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* List */}
        <div className="notifications-list max-h-[300px] overflow-y-auto divide-y divide-gray-100 scrollbar-thin">
          {filteredNotifications.length > 0 ? (
            filteredNotifications.map(n => {
              const Icon = n.icon;
              return (
                <div
                  key={n.id}
                  className={`p-2.5 flex gap-2.5 items-start hover:bg-gray-50/50 transition-colors ${n.unread ? "bg-orange-50/20" : ""
                    }`}
                >
                  {/* Icon Container */}
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 border ${n.iconBg}`}>
                    <Icon size={13} />
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <h4 className="text-[12.5px] font-bold text-[#4A2E2B] m-0 leading-tight">
                      {n.title}
                    </h4>
                    <p className="text-[11px] text-[#555] mt-0.5 mb-0 leading-snug font-medium break-words whitespace-normal">
                      {n.description}
                    </p>
                  </div>

                  {/* Right Side: Time & Action */}
                  <div className="flex flex-col items-end justify-between self-stretch shrink-0 gap-2">
                    <span className="text-[9px] text-gray-400 font-semibold whitespace-nowrap">
                      {n.time}
                    </span>
                    <button
                      onClick={() => handleAction(n)}
                      className="text-[10px] font-bold text-orange-600 border border-orange-200 hover:bg-orange-50/80 rounded-md px-2 py-0.5 cursor-pointer transition-all bg-white"
                    >
                      {n.actionText}
                    </button>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="p-6 text-center text-xs text-gray-500 font-medium">
              No notifications in this category.
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-2.5 bg-gray-50/50 border-t border-gray-100">
          <button
            onClick={() => alert("Redirect to History")}
            className="flex items-center gap-1 text-[11px] font-bold text-[#691E0B] hover:text-[#D35219] bg-transparent border-none cursor-pointer transition-colors p-1 rounded-md hover:bg-gray-100"
          >
            <List size={12} />
            <span>View All History</span>
          </button>
          <button
            onClick={handleClearAll}
            className="flex items-center gap-1 text-[11px] font-bold text-red-600 hover:text-red-800 bg-transparent border-none cursor-pointer transition-colors p-1 rounded-md hover:bg-gray-100"
          >
            <Trash2 size={12} />
            <span>Clear Notifications</span>
          </button>
        </div>
      </div>
</>
  );
}
