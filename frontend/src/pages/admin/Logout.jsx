import React, { useEffect } from "react";
import { LogIn, Check } from "lucide-react";
import { useNavigate } from "react-router-dom";

// ---- Design tokens (from brief) ----
const COLORS = {
  primary: "#D35219", // headings, active states, primary buttons
  light: "#F6944B", // hover / secondary accents
  bg: "#F8F3F0", // page background
};

function LogoutCard({ onLoginAgain }) {
  return (
    <div
      className="bg-white rounded-2xl shadow-xl px-10 py-12 max-w-md w-full text-center"
      style={{ fontFamily: "Inter, system-ui, sans-serif" }}
    >
      {/* Success icon */}
      <div className="w-20 h-20 rounded-full border-2 border-green-500 flex items-center justify-center mx-auto mb-6">
        <Check size={38} strokeWidth={2.5} className="text-green-500" />
      </div>

      {/* Heading — Sub Heading scale (25px / 1.563rem) */}
      <h1 className="text-[1.563rem] font-semibold text-gray-900 mb-3">
        Logout Successful
      </h1>

      {/* Body copy — 16px / 1rem */}
      <p className="text-[1rem] leading-relaxed text-gray-500 mb-8">
        You have been successfully logged out of the system.
        <br />
        Thank you for using our application.
      </p>

      <button
        type="button"
        onClick={onLoginAgain}
        className="inline-flex items-center gap-2 rounded-lg px-6 py-3 text-white font-medium text-[1rem] transition-colors cursor-pointer"
        style={{ backgroundColor: COLORS.primary }}
        onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = COLORS.light)}
        onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = COLORS.primary)}
      >
        <LogIn size={18} strokeWidth={2} />
        Login Again
      </button>
    </div>
  );
}

export default function LogoutSuccess() {
  const navigate = useNavigate();

  useEffect(() => {
    localStorage.removeItem("auth_user");
  }, []);

  return (
    <div
      className="w-full h-screen flex items-center justify-center px-6 overflow-y-hidden"
      style={{ backgroundColor: COLORS.bg }}
    >
      <LogoutCard onLoginAgain={() => navigate("/login", { replace: true })} />
    </div>
  );
}