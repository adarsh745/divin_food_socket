// app/page.tsx
"use client";

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronDown, Eye, EyeOff, Mail, Lock, Smartphone } from "lucide-react";

const loginRoles = [
    "Admin",
    "Sponsor",
];


export default function LoginPage() {
    const navigate = useNavigate();
    const [role, setRole] = useState(loginRoles[0]);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        setError("");
        
        const usernameInput = email.trim().toLowerCase();
        const passwordInput = password;

        if (role === "Admin") {
            if (usernameInput === "admin" && passwordInput === "admin123") {
                const user = { username: "admin", role: "admin" };
                localStorage.setItem("auth_user", JSON.stringify(user));
                navigate("/admin-dashboard");
            } else {
                setError("Invalid Credentials");
            }
        } else if (role === "Sponsor") {
            if (usernameInput === "sponsor" && passwordInput === "sponsor123") {
                const user = { username: "sponsor", role: "sponsor" };
                localStorage.setItem("auth_user", JSON.stringify(user));
                navigate("/sponsor-dashboard");
            } else {
                setError("Invalid Credentials");
            }
        } else {
            setError("Invalid Credentials");
        }
    };

    const handleSendOtp = () => {
        // TODO: trigger OTP flow for the given email/admin ID
        console.log("Send OTP to", email);
    };

    const handleOtpLogin = () => {
        // TODO: navigate to OTP login page or open OTP modal
        console.log("Login with OTP");
    };

    return (
        <div className="min-h-screen bg-[#FFE1CC] flex items-center justify-center px-4">
            <div className="w-full max-w-md">
                {/* Card */}
                <div className="bg-white rounded-3xl shadow-md px-8 py-10">
                    {/* Avatar icon */}
                    <div className="w-14 h-14 rounded-full bg-[#FFE1CC] flex items-center justify-center mx-auto mb-6">
                        <span className="text-3xl text-[#D55A0A]">👤</span>
                    </div>

                    {/* Heading */}
                    <h1 className="text-2xl font-semibold text-center text-[#D25913]">
                        Welcome Back!
                    </h1>
                    <p className="text-center text-sm text-gray-500 mt-1">
                        Sign in to access your admin dashboard
                    </p>

                    {error && (
                        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-2 rounded-lg text-sm text-center mt-3 animate-pulse">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                        {/* Login as */}
                        <div>
                            <label className="block text-sm font-medium text-[#D55A0A] mb-1">
                                Login as
                            </label>
                            <div className="relative font-sans">
                                <select
                                    value={role}
                                    onChange={(e) => setRole(e.target.value)}
                                    className="w-full appearance-none rounded-xl border border-gray-200 py-3 pl-3 pr-10 text-sm text-black bg-white focus:outline-none focus:ring-2 focus:ring-[#D55A0A]/70 focus:border-[#D55A0A]/70"
                                >
                                    {loginRoles.map((r) => (
                                        <option key={r} className="text-black bg-white">{r}</option>
                                    ))}
                                </select>
                                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                            </div>
                            
                            {/* Demo Credentials */}
                            <div className="mt-2.5 p-3.5 bg-orange-50/80 border border-orange-200/50 rounded-xl text-[12px] text-orange-900 font-sans shadow-sm">
                                <span className="font-bold block text-orange-950 mb-1 text-[13px]">Demo Credentials</span>
                                <div className="flex flex-col gap-0.5">
                                    <div>Username: <code className="bg-orange-100/60 px-1.5 py-0.5 rounded font-mono font-bold text-orange-950">{role === "Admin" ? "admin" : "sponsor"}</code></div>
                                    <div>Password: <code className="bg-orange-100/60 px-1.5 py-0.5 rounded font-mono font-bold text-orange-950">{role === "Admin" ? "admin123" : "sponsor123"}</code></div>
                                </div>
                            </div>
                        </div>

                        {/* Email / Admin ID */}
                        <div>
                            <div className="flex justify-between items-center mb-1">
                                <label className="block text-sm font-medium text-[#D55A0A]">
                                    Email /Admin ID
                                </label>
                            </div>
                            <div className="relative flex items-stretch">
                                <div className="relative flex-1">
                                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                                        <Mail className="h-4 w-4" />
                                    </span>
                                    <input
                                        type="text"
                                        placeholder="Enter your email or Admin ID"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="w-full rounded-l-xl border border-r-0 border-gray-200 py-3 pl-9 pr-3 text-sm text-black placeholder-gray-400 bg-white focus:outline-none focus:ring-2 focus:ring-[#D55A0A]/70 focus:border-[#D55A0A]/70"
                                    />
                                </div>
                                <button
                                    type="button"
                                    onClick={handleSendOtp}
                                    className="px-4 text-xs font-medium text-[#D55A0A] border border-gray-200 rounded-r-xl hover:bg-[#FFF1E7] transition-colors"
                                >
                                    Send OTP
                                </button>
                            </div>
                        </div>

                        {/* Password */}
                        <div>
                            <label className="block text-sm font-medium text-[#D55A0A] mb-1">
                                Password
                            </label>
                            <div className="relative">
                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                                    <Lock className="h-4 w-4" />
                                </span>
                                <input
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Enter your password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full rounded-xl border border-gray-200 py-3 pl-9 pr-10 text-sm text-black placeholder-gray-400 bg-white focus:outline-none focus:ring-2 focus:ring-[#D55A0A]/70 focus:border-[#D55A0A]/70"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword((s) => !s)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                                >
                                    {showPassword ? (
                                        <EyeOff className="h-4 w-4" />
                                    ) : (
                                        <Eye className="h-4 w-4" />
                                    )}
                                </button>
                            </div>
                        </div>

                        {/* Remember + Forgot */}
                        <div className="flex items-center justify-between text-xs">
                            <label className="flex items-center gap-2 text-gray-600 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={rememberMe}
                                    onChange={(e) => setRememberMe(e.target.checked)}
                                    className="h-3.5 w-3.5 rounded border-gray-300 text-[#D55A0A] focus:ring-[#D55A0A]"
                                />
                                <span>Remember Me</span>
                            </label>
                            <button
                                type="button"
                                className="text-[#D55A0A] font-medium hover:underline"
                            >
                                Forgot Password?
                            </button>
                        </div>

                        {/* Login button */}
                        <button
                            type="submit"
                            className="mt-2 w-full bg-[#D55A0A] text-white py-3 rounded-xl text-sm font-semibold hover:bg-[#B84A07] transition-colors"
                        >
                            Login
                        </button>

                        {/* Divider */}
                        <div className="flex items-center gap-3 text-xs text-gray-400">
                            <div className="h-px flex-1 bg-gray-200" />
                            <span>OR</span>
                            <div className="h-px flex-1 bg-gray-200" />
                        </div>

                        {/* Login with OTP */}
                        <button
                            type="button"
                            onClick={handleOtpLogin}
                            className="w-full border border-[#D55A0A] text-[#D55A0A] py-3 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 hover:bg-[#FFF1E7] transition-colors"
                        >
                            <Smartphone className="h-4 w-4" />
                            <span>Login with OTP</span>
                        </button>

                        {/* Sign Up Redirect */}
                        <div className="text-center text-sm text-gray-500 mt-4">
                            Don't have an account?{" "}
                            <button
                                type="button"
                                onClick={() => navigate("/signup")}
                                className="text-[#D55A0A] font-bold hover:underline bg-transparent border-none p-0 cursor-pointer"
                            >
                                Sign Up
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}