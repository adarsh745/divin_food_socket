// app/page.tsx
"use client";

import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronDown, Eye, EyeOff, Mail, Lock, Smartphone, Globe, Clock, CheckSquare } from "lucide-react";

//redux 
import { useSelector, useDispatch } from "react-redux"
import { sponsorLogin } from "../slice/authSlice";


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

export default function LoginPage() {
    const navigate = useNavigate();
    const [role, setRole] = useState(loginRoles[0]);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);
    const [error, setError] = useState("");


    const dispatch = useDispatch();
    const { user, accessToken, isAuthenticated, loading, error: authError, mobile_number } = useSelector((state) => state.auth);
    console.log("acces token from login:", accessToken)

    console.log("from login ...", user);
    // console.log("from login page email: ", email)
    // console.log("from login page mobile number : ", mobile_number)
    // console.log("from login page role : ", role)

    const handleSubmit = (e) => {
        e.preventDefault();
        setError("");

        if (!email || !password) {
            setError("Email and password are required");
            return;
        }

        dispatch(sponsorLogin({ email, password }))
            .unwrap()
            .then((data) => {
                // Successful login! The slice already set auth_user, user and token.
                const userRole = data.user?.role;
                console.log("role is in login pageis :.....", userRole)
                if (userRole === "admin") {
                    navigate("/admin-dashboard");
                } else if (userRole === "sponsor") {
                    navigate("/sponsor-dashboard");
                } else {
                    // Fallback redirect if role doesn't match admin/sponsor
                    navigate("/");
                }
            })
            .catch((err) => {
                setError(err || "Login Failed");
            });
    };

    const [loginMethod, setLoginMethod] = useState("password"); // "password" or "otp"
    const [mobileNumber, setMobileNumber] = useState("");
    const [countryCode, setCountryCode] = useState("+91");
    const [otp, setOtp] = useState(["", "", "", "", "", ""]);
    const [timer, setTimer] = useState(30);
    const [otpSent, setOtpSent] = useState(false);
    const [otpSending, setOtpSending] = useState(false);

    const otpRefs = useRef([]);

    useEffect(() => {
        let interval = null;
        if (otpSent && timer > 0) {
            interval = setInterval(() => {
                setTimer((prev) => prev - 1);
            }, 1000);
        } else if (timer === 0) {
            clearInterval(interval);
        }
        return () => clearInterval(interval);
    }, [otpSent, timer]);

    const handleSendOtpClick = (e) => {
        if (e) e.preventDefault();
        setError("");
        if (!mobileNumber || mobileNumber.length < 10) {
            setError("Please enter a valid 10-digit mobile number");
            return;
        }
        setOtpSending(true);
        // Simulate sending OTP
        setTimeout(() => {
            setOtpSending(false);
            setOtpSent(true);
            setTimer(30);
            console.log(`OTP Sent to ${countryCode} ${mobileNumber}`);
        }, 800);
    };

    const handleResendOtp = () => {
        setError("");
        setOtp(["", "", "", "", "", ""]);
        setTimer(30);
        setOtpSent(true);
        console.log("Resending OTP...");
        setTimeout(() => {
            if (otpRefs.current[0]) {
                otpRefs.current[0].focus();
            }
        }, 50);
    };

    const handleOtpChange = (index, value) => {
        // Extract only the last character to handle fast typing/replacements
        const lastChar = value.slice(-1);
        if (lastChar && isNaN(lastChar)) return;

        const newOtp = [...otp];
        newOtp[index] = lastChar;
        setOtp(newOtp);

        // Move to next field if a value is entered
        if (lastChar !== "" && index < 5) {
            otpRefs.current[index + 1].focus();
        }
    };

    const handleOtpKeyDown = (index, e) => {
        if (e.key === "Backspace" && otp[index] === "" && index > 0) {
            otpRefs.current[index - 1].focus();
        }
    };

    const handleOtpSubmit = (e) => {
        e.preventDefault();
        setError("");
        const enteredOtp = otp.join("");
        if (enteredOtp.length < 6) {
            setError("Please enter the full 6-digit OTP code");
            return;
        }

        // Mock OTP validation
        const mockUser = {
            id: 101,
            email: "sponsor@divinefood.com",
            full_name: "Sponsor User",
            mobile_number: mobileNumber,
            role: "sponsor",
            is_active: true
        };

        localStorage.setItem("auth_user", JSON.stringify(mockUser));
        localStorage.setItem("user", JSON.stringify(mockUser));
        localStorage.setItem("token", "mock-jwt-token-from-otp");

        navigate("/sponsor-dashboard");
    };

    const formatTimer = (secs) => {
        const m = Math.floor(secs / 60).toString().padStart(2, "0");
        const s = (secs % 60).toString().padStart(2, "0");
        return `${m}:${s}`;
    };

    return (
        <div className="min-h-screen bg-[#FFE1CC] flex items-center justify-center px-4 pt-20 pb-20">
            <div className="w-full max-w-1xl lg:max-w-3xl xl:max-w-4xl">
                {/* Card */}
                <div className="bg-white rounded-[28px] shadow-md px-4 py-4 md:px-6 md:py-6 lg:px-8 lg:py-4">
                    {/*Language Selector*/}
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

                    {/* Conditional Header Icon */}
                    {loginMethod === "password" ? (
                        <div className="w-14 h-14 md:w-14 md:h-14 lg:h-16 lg:w-16 rounded-full bg-[#FFE1CC] flex items-center justify-center mx-auto mb-1">
                            <span className="text-3xl text-[#D55A0A]">👤</span>
                        </div>
                    ) : (
                        <div className="w-16 h-16 rounded-full bg-[#FFF0E6] flex items-center justify-center mx-auto mb-2 border border-orange-100 shadow-sm">
                            <Smartphone className="w-7 h-7 text-[#D55A0A]" />
                        </div>
                    )}

                    {/* Conditional Heading */}
                    {loginMethod === "password" ? (
                        <>
                            <h1 className="text-3xl md:text-4xl lg:text-4xl font-bold text-center text-[#D25913]">
                                Welcome Back!
                            </h1>
                            <p className="text-center text-lg text-gray-500 mt-1">
                                Sign in to access your admin dashboard
                            </p>
                        </>
                    ) : (
                        <>
                            <div className="text-[#D55A0A] text-lg font-bold text-center uppercase tracking-wider mb-0.5">
                                Login with OTP
                            </div>
                            <h1 className="text-3xl md:text-4xl font-extrabold text-center text-[#4A2015] leading-tight">
                                Welcome Back!
                            </h1>
                            <p className="text-center text-sm text-gray-500 mt-2 max-w-md mx-auto leading-relaxed">
                                Enter your registered mobile number to receive a secure verification code.
                            </p>
                        </>
                    )}

                    {error && (
                        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-2 rounded-lg text-sm text-center mt-3 animate-pulse max-w-4xl mx-auto">
                            {error}
                        </div>
                    )}

                    {loginMethod === "password" ? (
                        <form onSubmit={handleSubmit} className="mt-4 md:mt-5 space-y-4 md:space-y-4 max-w-4xl mx-auto">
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
                                <div className="flex justify-between items-center mb-1">
                                    <label className="block text-sm font-medium text-[#D55A0A]">
                                        Mobile Number/Email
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
                                        onClick={handleSendOtpClick}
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
                                disabled={loading}
                                className="mt-2 h-12 w-56 md:w-154 bg-[#D55A0A] text-white text-lg md:text-xl font-semibold rounded-xl flex items-center justify-center hover:bg-[#B84A07] transition-colors mx-auto disabled:opacity-50"
                            >
                                {loading ? "Logging in..." : "Login"}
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
                                onClick={() => setLoginMethod("otp")}
                                className="mt-2 h-12 w-56 md:w-154 border border-[#D55A0A] text-[#D55A0A] text-lg md:text-xl font-semibold rounded-xl flex items-center justify-center gap-2 hover:bg-[#FFF1E7] transition-colors mx-auto"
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
                    ) : (
                        <form onSubmit={handleOtpSubmit} className="mt-6 space-y-5 max-w-4xl mx-auto">
                            {/* Mobile Number Field */}
                            <div>
                                <label className="block text-sm font-semibold text-[#D55A0A] mb-2 text-left">
                                    Registered Mobile Number
                                </label>
                                <div className="flex gap-3 items-stretch">
                                    {/* Country Code Dropdown */}
                                    <div className="relative flex items-center gap-1.5 border border-gray-200 rounded-xl px-3 bg-white text-sm font-semibold text-gray-700 shadow-sm">
                                        <span>{countryCode}</span>
                                        <ChevronDown className="h-4 w-4 text-gray-400" />
                                        <select
                                            value={countryCode}
                                            onChange={(e) => setCountryCode(e.target.value)}
                                            className="absolute inset-0 opacity-0 cursor-pointer w-full"
                                        >
                                            <option value="+91">+91</option>
                                            <option value="+1">+1</option>
                                            <option value="+44">+44</option>
                                        </select>
                                    </div>

                                    {/* Input Field */}
                                    <input
                                        type="tel"
                                        maxLength={10}
                                        placeholder="Enter Mobile Number"
                                        value={mobileNumber}
                                        onChange={(e) => setMobileNumber(e.target.value.replace(/\D/g, ""))}
                                        className="flex-1 rounded-xl border border-gray-200 py-3 px-4 text-sm text-black placeholder-gray-400 bg-white focus:outline-none focus:ring-2 focus:ring-[#D55A0A]/70 focus:border-[#D55A0A]/70 shadow-sm"
                                    />

                                    {/* Send OTP Button */}
                                    <button
                                        type="button"
                                        onClick={handleSendOtpClick}
                                        disabled={otpSending}
                                        className="bg-[#D55A0A] hover:bg-[#B84A07] text-white px-5 sm:px-8 font-semibold rounded-xl transition-colors shadow-sm text-sm whitespace-nowrap disabled:opacity-50"
                                    >
                                        {otpSending ? "Sending..." : "Send OTP"}
                                    </button>
                                </div>

                                {/* We will never share checkmark */}
                                <div className="flex items-center gap-2 mt-3 text-xs text-gray-500 text-left">
                                    <span className="flex h-4 w-4 items-center justify-center rounded border border-[#D55A0A] bg-[#FFF0E6] text-[#D55A0A] font-bold text-[10px]">
                                        ✓
                                    </span>
                                    <span>We will never share your number with anyone.</span>
                                </div>
                            </div>

                            {/* OTP Section (Visible after clicking Send OTP) */}
                            {otpSent && (
                                <div className="pt-2 animate-fadeIn">
                                    {/* Divider and Subtext */}
                                    <div className="flex items-center gap-3 text-xs text-gray-400 my-4">
                                        <div className="h-px flex-1 bg-gray-200" />
                                        <span className="text-gray-500 font-medium">
                                            Enter the 6-digit OTP sent to
                                        </span>
                                        <div className="h-px flex-1 bg-gray-200" />
                                    </div>
                                    <div className="text-center font-bold text-[#D55A0A] text-sm tracking-wide -mt-2">
                                        {countryCode} XXXXXXX{mobileNumber.slice(-3) || "321"}
                                    </div>

                                    {/* OTP Squares */}
                                    <div className="flex justify-center gap-2 sm:gap-3 max-w-sm mx-auto mt-5">
                                        {otp.map((digit, index) => (
                                            <input
                                                key={index}
                                                ref={(el) => (otpRefs.current[index] = el)}
                                                type="text"
                                                maxLength={1}
                                                value={digit}
                                                onChange={(e) => handleOtpChange(index, e.target.value)}
                                                onKeyDown={(e) => handleOtpKeyDown(index, e)}
                                                className="w-10 h-10 sm:w-12 sm:h-12 text-center text-lg font-bold border border-gray-200 rounded-xl focus:border-[#D55A0A] focus:ring-2 focus:ring-[#D55A0A]/20 focus:outline-none bg-white shadow-sm"
                                            />
                                        ))}
                                    </div>

                                    {/* Resend Timer & Link */}
                                    <div className="flex flex-col items-center justify-center mt-5 text-sm text-gray-500">
                                        <div className="flex items-center gap-1.5 font-medium">
                                            <Clock className="h-4 w-4 text-[#D55A0A]" />
                                            <span>Resend OTP in <strong className="text-[#D55A0A]">{formatTimer(timer)}</strong></span>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={handleResendOtp}
                                            disabled={timer > 0}
                                            className="text-[#D55A0A] text-xs font-semibold underline decoration-dashed underline-offset-4 bg-transparent border-none cursor-pointer mt-2 disabled:opacity-40 disabled:cursor-not-allowed"
                                        >
                                            Resend OTP
                                        </button>
                                    </div>

                                    {/* Login Submit Button */}
                                    <button
                                        type="submit"
                                        className="mt-6 h-12 w-full bg-[#D55A0A] hover:bg-[#B84A07] text-white text-md font-semibold rounded-xl flex items-center justify-center gap-2 transition-colors shadow-sm"
                                    >
                                        <Lock className="h-4 w-4" />
                                        <span>Login</span>
                                    </button>
                                </div>
                            )}

                            {/* OR Separator */}
                            <div className="flex items-center gap-3 text-xs text-gray-400 py-2">
                                <div className="h-px flex-1 bg-gray-200" />
                                <span>OR</span>
                                <div className="h-px flex-1 bg-gray-200" />
                            </div>

                            {/* Back to Password Link */}
                            <div className="text-center">
                                <button
                                    type="button"
                                    onClick={() => setLoginMethod("password")}
                                    className="text-[#D55A0A] font-bold text-sm hover:underline bg-transparent border-none p-0 cursor-pointer"
                                >
                                    Back to Password Login
                                </button>
                            </div>

                            {/* Don't have an account bottom box */}
                            <div className="bg-[#FFF9F6] border border-orange-100 rounded-2xl p-4 flex items-center gap-4 mt-6 shadow-sm">
                                <div className="w-12 h-12 rounded-full bg-white border border-gray-200 flex items-center justify-center shadow-xs">
                                    <span className="text-xl text-gray-500">👤</span>
                                </div>
                                <div className="flex-1 text-left font-sans">
                                    <p className="text-xs sm:text-sm text-gray-500 font-medium">Don't have an account?</p>
                                    <button
                                        type="button"
                                        onClick={() => navigate("/signup")}
                                        className="text-[#D55A0A] font-bold text-xs sm:text-sm hover:underline"
                                    >
                                        Register Now &gt;
                                    </button>
                                </div>
                            </div>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
}