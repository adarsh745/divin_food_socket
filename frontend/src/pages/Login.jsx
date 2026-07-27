// app/page.tsx
"use client";

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronDown, Eye, EyeOff, Mail, Lock, Smartphone } from "lucide-react";
import { Globe } from "lucide-react";
import api from "../services/api";
import { connectSocket } from "../socket/socket";

const loginRoles = [
    "Admin",
    "Sponsor",
    "Program Center Admin",
    "Facility Center Admin",
];

const credentials = {
    Admin: {
        username: "admin",
        password: "admin123",
        dashboard: "/admin-dashboard",
        role: "admin",
    },
    Sponsor: {
        username: "sponsor",
        password: "sponsor123",
        dashboard: "/sponsor-dashboard",
        role: "sponsor",
    },
    "Program Center Admin": {
        username: "programadmin",
        password: "program123",
        dashboard: "/program-center-dashboard",
        role: "program_admin",
    },
    "Facility Center Admin": {
        username: "facilityadmin",
        password: "facility123",
        dashboard: "/facility-center-dashboard",
        role: "facility_admin",
    },
};

const mapRole = (backendRole) => {
    if (!backendRole) return "";
    const roleUpper = backendRole.toUpperCase();
    if (roleUpper === "SUPER_ADMIN" || roleUpper === "ADMIN") {
        return "admin";
    }
    if (roleUpper === "SPONSOR") {
        return "sponsor";
    }
    if (roleUpper === "PROGRAMME_MANAGER" || roleUpper === "PROGRAM_ADMIN") {
        return "admin";
    }
    if (roleUpper === "FACILITY_MANAGER" || roleUpper === "FACILITY_ADMIN") {
        return "admin";
    }
    return backendRole.toLowerCase();
};

export default function LoginPage() {
    const navigate = useNavigate();
    const [loginMethod, setLoginMethod] = useState("password"); // "password" | "otp"
    const [role, setRole] = useState(loginRoles[0]);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);
    const [error, setError] = useState("");

    // OTP login state
    const [mobileNumber, setMobileNumber] = useState("");
    const [otp, setOtp] = useState("");
    const [otpSent, setOtpSent] = useState(false);
    const [otpCountdown, setOtpCountdown] = useState(0);
    const [sendingOtp, setSendingOtp] = useState(false);
    const [successMessage, setSuccessMessage] = useState("");
    const [loggingInOtp, setLoggingInOtp] = useState(false);

    // Resend OTP Countdown Effect
    useEffect(() => {
        let timer;
        if (otpCountdown > 0) {
            timer = setTimeout(() => setOtpCountdown(otpCountdown - 1), 1000);
        }
        return () => clearTimeout(timer);
    }, [otpCountdown]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSuccessMessage("");

        const trimmedEmail = email.trim();

        // 1. If the input does not look like an email, handle strictly locally
        if (!trimmedEmail.includes("@")) {
            const user = credentials[role];
            if (
                trimmedEmail.toLowerCase() === user.username &&
                password === user.password
            ) {
                localStorage.setItem(
                    "auth_user",
                    JSON.stringify({
                        username: user.username,
                        role: user.role,
                    })
                );
                navigate(user.dashboard);
            } else {
                setError("Invalid Credentials");
            }
            return;
        }

        // 2. Otherwise, attempt backend login via API
        try {
            const response = await api.post("/auth/login", {
                email: trimmedEmail,
                password: password,
            });

            const data = response.data;
            const mappedRole = mapRole(data.user.role);

            // Store token and user details in localStorage
            localStorage.setItem("token", data.token || data.access_token);
            localStorage.setItem(
                "auth_user",
                JSON.stringify({
                    username: data.user.email,
                    role: mappedRole,
                    ...data.user,
                    role: mappedRole,
                })
            );

            // socket connection building
            console.log("user id for socket:", data.user.id);
            connectSocket(data.user.id);

            // Determine redirection path based on user's role returned by the backend
            let dashboard = "/";
            if (mappedRole === "admin") {
                dashboard = "/admin-dashboard";
            } else if (mappedRole === "sponsor") {
                dashboard = "/sponsor-dashboard";
            }

            navigate(dashboard);
        } catch (err) {
            console.error("Login failed:", err);
            if (err.response && err.response.data && err.response.data.detail) {
                setError(err.response.data.detail);
            } else {
                setError("Login failed. Please check your credentials and try again.");
            }
        }
    };

    const handleSendLoginOtp = async () => {
        setError("");
        setSuccessMessage("");

        if (!mobileNumber.trim()) {
            setError("Mobile number is required");
            return;
        }

        if (mobileNumber.length !== 10) {
            setError("Mobile number must be exactly 10 digits");
            return;
        }

        const mobileRegex = /^[6-9]\d{9}$/;
        if (!mobileRegex.test(mobileNumber)) {
            setError("Please enter a valid 10-digit mobile number");
            return;
        }

        setSendingOtp(true);
        try {
            const response = await api.post("/auth/send-otp-login", {
                mobile_number: mobileNumber.trim(),
            });
            console.log("otpp", response.data)
            setOtpSent(true);
            setOtpCountdown(60);
            setSuccessMessage(response.data.message || "OTP sent successfully!");
        } catch (err) {
            console.error("Failed to send OTP:", err);
            if (err.response && err.response.data && err.response.data.detail) {
                setError(err.response.data.detail);
            } else {
                setError("Failed to send OTP. Please make sure the mobile number is registered.");
            }
        } finally {
            setSendingOtp(false);
        }
    };

    const handleOtpSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSuccessMessage("");

        if (!mobileNumber.trim()) {
            setError("Mobile number is required");
            return;
        }
        if (!otp.trim()) {
            setError("OTP is required");
            return;
        }

        setLoggingInOtp(true);
        try {
            const response = await api.post("/auth/login-with-otp", {
                mobile_number: mobileNumber.trim(),
                otp: otp.trim(),
            });
            console.log("otp is :", response.data)

            const data = response.data;
            const mappedRole = mapRole(data.user.role);

            // Store token and user details in localStorage
            localStorage.setItem("token", data.token || data.access_token);
            localStorage.setItem(
                "auth_user",
                JSON.stringify({
                    username: data.user.email,
                    role: mappedRole,
                    ...data.user,
                    role: mappedRole,
                })
            );

            // Connect socket
            console.log("user id for socket:", data.user.id);
            connectSocket(data.user.id);

            // Determine redirection path based on user's role
            let dashboard = "/";
            if (mappedRole === "admin") {
                dashboard = "/admin-dashboard";
            } else if (mappedRole === "sponsor") {
                dashboard = "/sponsor-dashboard";
            }

            navigate(dashboard);
        } catch (err) {
            console.error("OTP Login failed:", err);
            if (err.response && err.response.data && err.response.data.detail) {
                setError(err.response.data.detail);
            } else {
                setError("Invalid OTP or login failed. Please try again.");
            }
        } finally {
            setLoggingInOtp(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#FFE1CC] flex items-center justify-center px-4 pt-20 pb-20 font-sans">
            <div className="w-full max-w-1xl lg:max-w-3xl xl:max-w-4xl">
                {/* Card */}
                <div className="bg-white rounded-[28px] shadow-md px-4 py-6 md:px-6 md:py-8 lg:px-8">
                    {/* Language Selector */}
                    <div className="flex justify-end mb-4">
                        <div className="relative w-32 sm:w-36 md:w-40">
                            <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 md:w-5 md:h-5 text-[#D55A0A]" />

                            <select
                                className="w-full appearance-none border border-orange-200 rounded-lg md:rounded-xl font-semibold
                       pl-9 md:pl-10 pr-8 md:pr-10
                       py-1.5 md:py-2
                       text-xs sm:text-sm md:text-base
                       text-[#D55A0A] bg-white focus:outline-none"
                            >
                                <option>English</option>
                                <option>తెలుగు</option>
                                <option>हिन्दी</option>
                            </select>

                            <ChevronDown className="absolute right-2 md:right-3 top-1/2 -translate-y-1/2 w-3 h-3 md:w-4 md:h-4 text-[#D55A0A] pointer-events-none" />
                        </div>
                    </div>

                    {/* Avatar icon */}
                    <div className="w-14 h-14 md:w-14 md:h-14 lg:h-16 lg:w-16 rounded-full bg-[#FFE1CC] flex items-center justify-center mx-auto mb-1">
                        <span className="text-3xl text-[#D55A0A]">👤</span>
                    </div>

                    {/* Heading */}
                    <h1 className="text-3xl md:text-4xl lg:text-4xl font-bold text-center text-[#D25913]">
                        Welcome Back!
                    </h1>
                    <p className="text-center text-lg text-gray-500 mt-1">
                        Sign in to access your admin dashboard
                    </p>

                    {error && (
                        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-2 rounded-lg text-sm text-center mt-3 animate-pulse">
                            {error}
                        </div>
                    )}

                    {successMessage && (
                        <div className="bg-emerald-100 border border-emerald-400 text-emerald-700 px-4 py-2 rounded-lg text-sm text-center mt-3">
                            {successMessage}
                        </div>
                    )}

                    {/* Tabs control */}
                    <div className="flex border-b border-orange-100 mt-6 max-w-md mx-auto">
                        <button
                            type="button"
                            onClick={() => {
                                setLoginMethod("password");
                                setError("");
                                setSuccessMessage("");
                            }}
                            className={`flex-1 pb-2 text-center font-bold text-sm transition-all duration-200 border-b-2 ${loginMethod === "password"
                                ? "border-[#D55A0A] text-[#D55A0A]"
                                : "border-transparent text-gray-400 hover:text-gray-500"
                                }`}
                        >
                            Password
                        </button>
                        <button
                            type="button"
                            onClick={() => {
                                setLoginMethod("otp");
                                setError("");
                                setSuccessMessage("");
                            }}
                            className={`flex-1 pb-2 text-center font-bold text-sm transition-all duration-200 border-b-2 ${loginMethod === "otp"
                                ? "border-[#D55A0A] text-[#D55A0A]"
                                : "border-transparent text-gray-400 hover:text-gray-500"
                                }`}
                        >
                            OTP Login
                        </button>
                    </div>

                    {loginMethod === "password" ? (
                        <form onSubmit={handleSubmit} className="mt-5 space-y-4 max-w-4xl mx-auto">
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
                                        <div>Username: <code className="bg-orange-100/60 px-1.5 py-0.5 rounded font-mono font-bold text-orange-950">{credentials[role].username}</code></div>
                                        <div>Password: <code className="bg-orange-100/60 px-1.5 py-0.5 rounded font-mono font-bold text-orange-950">{credentials[role].password}</code></div>
                                    </div>
                                </div>
                            </div>

                            {/* Email / Admin ID */}
                            <div>
                                <label className="block text-sm font-medium text-[#D55A0A] mb-1">
                                    Email / Admin ID
                                </label>
                                <div className="relative">
                                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                                        <Mail className="h-4 w-4" />
                                    </span>
                                    <input
                                        type="text"
                                        placeholder="Enter your email or Admin ID"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="w-full rounded-xl border border-gray-200 py-3 pl-9 pr-3 text-sm text-black placeholder-gray-400 bg-white focus:outline-none focus:ring-2 focus:ring-[#D55A0A]/70 focus:border-[#D55A0A]/70"
                                        required
                                    />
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
                                        required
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
                                className="mt-2 h-12 w-56 md:w-154 bg-[#D55A0A] text-white text-lg md:text-xl font-semibold rounded-xl flex items-center justify-center hover:bg-[#B84A07] transition-colors mx-auto"
                            >
                                Login
                            </button>

                            {/* Divider */}
                            <div className="flex items-center gap-3 text-xs text-gray-400">
                                <div className="h-px flex-1 bg-gray-200" />
                                <span>OR</span>
                                <div className="h-px flex-1 bg-gray-200" />
                            </div>

                            {/* Login with OTP toggle */}
                            <button
                                type="button"
                                onClick={() => setLoginMethod("otp")}
                                className="mt-2 h-12 w-56 md:w-154 border border-[#D55A0A] text-[#D55A0A] text-lg md:text-xl font-semibold rounded-xl flex items-center justify-center gap-2 hover:bg-[#FFF1E7] transition-colors mx-auto"
                            >
                                <Smartphone className="h-4 w-4" />
                                <span>Login with OTP</span>
                            </button>
                        </form>
                    ) : (
                        <form onSubmit={handleOtpSubmit} className="mt-5 space-y-4 max-w-4xl mx-auto">
                            {/* Mobile Number */}
                            <div>
                                <label className="block text-sm font-medium text-[#D55A0A] mb-1">
                                    Mobile Number
                                </label>
                                <div className="relative flex items-stretch">
                                    <div className="relative flex-1">
                                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                                            <Smartphone className="h-4 w-4" />
                                        </span>
                                        <input
                                            type="tel"
                                            maxLength="10"
                                            placeholder="Enter your 10-digit mobile number"
                                            value={mobileNumber}
                                            onChange={(e) => {
                                                const val = e.target.value.replace(/\D/g, "");
                                                setMobileNumber(val.slice(0, 10));
                                            }}
                                            className="w-full rounded-l-xl border border-r-0 border-gray-200 py-3 pl-9 pr-3 text-sm text-black placeholder-gray-400 bg-white focus:outline-none focus:ring-2 focus:ring-[#D55A0A]/70 focus:border-[#D55A0A]/70"
                                            required
                                        />
                                    </div>
                                    <button
                                        type="button"
                                        disabled={sendingOtp || otpCountdown > 0 || mobileNumber.length !== 10}
                                        onClick={handleSendLoginOtp}
                                        className="px-4 text-xs font-bold text-[#D55A0A] border border-gray-200 rounded-r-xl hover:bg-[#FFF1E7] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        {sendingOtp
                                            ? "Sending..."
                                            : otpCountdown > 0
                                                ? `Resend in ${otpCountdown}s`
                                                : "Send OTP"}
                                    </button>
                                </div>
                            </div>

                            {/* OTP Field (Conditionally shown when OTP is sent) */}
                            {otpSent && (
                                <div className="animate-fade-in">
                                    <label className="block text-sm font-medium text-[#D55A0A] mb-1">
                                        Enter OTP
                                    </label>
                                    <div className="relative">
                                        <input
                                            type="text"
                                            maxLength="6"
                                            placeholder="Enter 6-digit OTP"
                                            value={otp}
                                            onChange={(e) => {
                                                const val = e.target.value.replace(/\D/g, "");
                                                setOtp(val.slice(0, 6));
                                            }}
                                            className="w-full rounded-xl border border-gray-200 py-3 px-4 text-sm text-black placeholder-gray-400 bg-white focus:outline-none focus:ring-2 focus:ring-[#D55A0A]/70 focus:border-[#D55A0A]/70"
                                            required
                                        />
                                    </div>
                                </div>
                            )}

                            {/* Submit OTP Login */}
                            <button
                                type="submit"
                                disabled={loggingInOtp || !otpSent || otp.length !== 6}
                                className="mt-2 h-12 w-56 md:w-154 bg-[#D55A0A] text-white text-lg md:text-xl font-semibold rounded-xl flex items-center justify-center hover:bg-[#B84A07] transition-colors mx-auto disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {loggingInOtp ? "Verifying..." : "Verify & Login"}
                            </button>

                            {/* Divider */}
                            <div className="flex items-center gap-3 text-xs text-gray-400">
                                <div className="h-px flex-1 bg-gray-200" />
                                <span>OR</span>
                                <div className="h-px flex-1 bg-gray-200" />
                            </div>

                            {/* Toggle back to password */}
                            <button
                                type="button"
                                onClick={() => setLoginMethod("password")}
                                className="mt-2 h-12 w-56 md:w-154 border border-[#D55A0A] text-[#D55A0A] text-lg md:text-xl font-semibold rounded-xl flex items-center justify-center gap-2 hover:bg-[#FFF1E7] transition-colors mx-auto"
                            >
                                <Lock className="h-4 w-4" />
                                <span>Login with Password</span>
                            </button>
                        </form>
                    )}

                    {/* Sign Up Redirect */}
                    <div className="text-center text-sm text-gray-500 mt-6 font-sans">
                        Don't have an account?{" "}
                        <button
                            type="button"
                            onClick={() => navigate("/signup")}
                            className="text-[#D55A0A] font-bold hover:underline bg-transparent border-none p-0 cursor-pointer"
                        >
                            Sign Up
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}