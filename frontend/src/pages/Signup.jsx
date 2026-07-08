import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { User, Smartphone, Map, Building, ChevronDown, Globe, ArrowRight, ArrowLeft, Mail, Lock, Clock } from "lucide-react";

export default function Signup({ onLoginClick }) {
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [form, setForm] = useState({
        fullName: "",
        mobile: "",
        city: "",
        state: "",
        district: "",
        centre: "",
        coupons: "",
        referral: "",
        email: "",
        password: ""
    });
    const [focused, setFocused] = useState("");
    const [hoverBtn, setHoverBtn] = useState("");
    const [otp, setOtp] = useState(["", "", "", ""]);
    const [timeLeft, setTimeLeft] = useState(30);
    const [generatedOtp, setGeneratedOtp] = useState("");

    // Reset scroll to top on page open/mount and step changes
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [step]);

    // Generate random 4-digit OTP when entering step 3
    useEffect(() => {
        if (step === 3) {
            const code = Math.floor(1000 + Math.random() * 9000).toString();
            setGeneratedOtp(code);
        }
    }, [step]);

    useEffect(() => {
        if (step === 3 && timeLeft > 0) {
            const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
            return () => clearTimeout(timer);
        }
    }, [timeLeft, step]);

    const formatTime = (secs) => {
        const m = Math.floor(secs / 60).toString().padStart(2, "0");
        const s = (secs % 60).toString().padStart(2, "0");
        return `${m}:${s}`;
    };

    const getMaskedMobile = () => {
        const m = form.mobile.trim();
        if (m.length >= 3) {
            return `+91 XXXXXXX${m.slice(-3)}`;
        }
        return `+91 XXXXXXX321`;
    };

    // Calculate the total amount based on the number of coupons
    const amount = form.coupons ? (Number(form.coupons) * 105).toFixed(2) : "0.00";

    const handle = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleNext = () => {
        if (step === 1) {
            if (!form.fullName.trim() || !form.mobile.trim()) {
                alert("Please fill out Full Name and Mobile Number to proceed.");
                return;
            }
            const mobileRegex = /^[6-9]\d{9}$/;
            if (!mobileRegex.test(form.mobile.trim())) {
                alert("Please enter a valid 10-digit mobile number starting with 6, 7, 8, or 9.");
                return;
            }
        }
        if (step === 2) {
            if (!form.email.trim()) {
                alert("Please enter Email Address to proceed.");
                return;
            }
            if (!form.password.trim()) {
                alert("Please enter Password to proceed.");
                return;
            }
            if (!form.centre.trim()) {
                alert("Please select a Programme Center to proceed.");
                return;
            }
            if (!form.coupons.trim()) {
                alert("Please enter Number of coupons to proceed.");
                return;
            }
        }
        if (step === 3) {
            const enteredOtp = otp.join("");
            if (enteredOtp !== generatedOtp) {
                alert("Incorrect OTP. Please enter the correct demo OTP: " + generatedOtp);
                return;
            }
            alert("Registration successful!");
            if (onLoginClick) onLoginClick();
            else navigate("/login");
            return;
        }
        if (step < 3) setStep(step + 1);
    };

    const titles = ["Personal Information", "Account Details", "OTP Verification"];
    const subtitles = [
        "Please Enter your basic details to get started",
        "Setup up your account credentials to complete registration",
        "Verify your mobile number"
    ];

    const StepBubble = ({ num, label }) => {
        const isCompletedOrActive = step >= num;
        return (
            <div className="flex flex-col items-center z-[2]">
                <div className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm mb-2 transition-all duration-300 ${isCompletedOrActive ? 'bg-[#D1501A] text-white' : 'bg-[#FCDCCB] text-[#541B08]'
                    }`}>
                    {num}
                </div>
                <div className={`text-[10px] sm:text-xs text-center font-bold transition-all duration-300 max-w-[80px] sm:max-w-none leading-tight mt-1 ${isCompletedOrActive ? 'text-[#D1501A]' : 'text-[#8C8C8C]'
                    }`}>
                    {label}
                </div>
            </div>
        );
    };

    const handleOtpChange = (val, index) => {
        if (isNaN(Number(val))) return;
        const newOtp = [...otp];
        newOtp[index] = val.slice(-1);
        setOtp(newOtp);
        if (val && index < 3) {
            const nextInput = document.getElementById(`otp-${index + 1}`);
            if (nextInput) nextInput.focus();
        }
    };

    const handleOtpKeyDown = (e, index) => {
        if (e.key === "Backspace" && !otp[index] && index > 0) {
            const prevInput = document.getElementById(`otp-${index - 1}`);
            if (prevInput) {
                prevInput.focus();
            }
        }
    };

    // Lists for State, District, and City selectors
    const states = ["Delhi", "Maharashtra", "Karnataka", "Tamil Nadu", "Uttar Pradesh"];
    const districts = ["Central Delhi", "Mumbai Suburban", "Bengaluru Urban", "Chennai", "Gautam Buddha Nagar"];
    const cities = ["New Delhi", "Mumbai", "Bengaluru", "Chennai", "Noida"];

    // Tailwind helper classes for styles mapping
    const labelClass = "block text-[#D1501A] text-xs font-semibold text-left mb-1.5";
    const inputClass = (name) => `w-full h-11 py-0 pr-4 pl-10 rounded-lg border outline-none text-sm font-normal bg-white box-border text-[#541B08] transition-all duration-200 ${focused === name ? 'border-[#D1501A] ring-1 ring-[#D1501A]' : 'border-[#D9D9D9]'
        }`;
    const inputNoIconClass = (name) => `w-full h-11 py-0 px-4 rounded-lg border outline-none text-sm font-normal bg-white box-border text-[#541B08] transition-all duration-200 ${focused === name ? 'border-[#D1501A] ring-1 ring-[#D1501A]' : 'border-[#D9D9D9]'
        }`;

    return (
        <div className="bg-[#FDF0E9] min-h-screen w-full flex flex-col items-center pt-3 pb-5 px-4 box-border font-['Outfit','Inter',sans-serif] relative">

            {/* Language Selector: self-end on mobile to prevent overlapping, absolute on desktop */}
            <div className="self-end sm:absolute sm:right-5 sm:top-4 z-10 mb-2 sm:mb-0">
                <div className="flex items-center gap-1.5 bg-white py-1.5 px-3 rounded-lg border border-[#E5E7EB] cursor-pointer text-[13px] font-semibold text-[#1F2937]">
                    <Globe size={14} className="text-[#4B5563]" />
                    <span>English</span>
                    <ChevronDown size={12} className="text-[#4B5563]" />
                </div>
            </div>

            {/* Header Titles (Centered) */}
            <div className="text-center mb-4">
                <h1 className="text-[#541B08] text-[26px] font-bold m-0 mb-1">Sponsor Registration</h1>
                <p className="text-[#8C8C8C] text-sm m-0">Create your sponsor account in just a few minutes</p>
            </div>

            {/* Step Progress Bar */}
            <div className="flex items-start sm:items-center justify-between mb-5 w-full max-w-[600px] relative px-2.5 box-border">
                {/* Connecting Line for Mobile View (Absolute behind the circles) */}
                <div className="absolute top-[18px] left-[40px] right-[40px] h-[1px] bg-[#E0A387] z-[1] sm:hidden" />

                <StepBubble num={1} label="Personal Information" />
                {/* Connecting line between Step 1 and Step 2 (Laptop View) */}
                <div className="hidden sm:block flex-1 h-[1px] bg-[#E0A387] mx-5 -translate-y-3.5" />
                <StepBubble num={2} label="Account Details" />
                {/* Connecting line between Step 2 and Step 3 (Laptop View) */}
                <div className="hidden sm:block flex-1 h-[1px] bg-[#E0A387] mx-5 -translate-y-3.5" />
                <StepBubble num={3} label="OTP Verification" />
            </div>

            {/* Card Container */}
            <div className="bg-white w-full max-w-[600px] rounded-xl py-5 sm:py-6 px-4 sm:px-8 box-border shadow-[0_6px_20px_rgba(0,0,0,0.03)] text-left border border-[#F3E8E2]">

                {/* Form Title & Subtitle */}
                <h2 className="text-[#541B08] text-[22px] font-bold m-0 mb-1">{titles[step - 1]}</h2>
                <p className="text-[#8C8C8C] text-sm m-0 mb-5 font-normal">{subtitles[step - 1]}</p>

                {/* Form Fields */}
                <div className="flex flex-col gap-3.5">
                    {step === 1 && (
                        <>
                            {/* Full Name */}
                            <div>
                                <label className={labelClass}>Full Name <span className="text-[#D1501A]">*</span></label>
                                <div className="relative">
                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8C8C8C] flex items-center pointer-events-none">
                                        <User size={16} />
                                    </span>
                                    <input
                                        type="text" name="fullName" placeholder="Enter your full name"
                                        className={inputClass("fullName")} value={form.fullName} onChange={handle}
                                        onFocus={() => setFocused("fullName")} onBlur={() => setFocused("")} required
                                    />
                                </div>
                            </div>

                            {/* Mobile Number */}
                            <div>
                                <label className={labelClass}>Mobile Number <span className="text-[#D1501A]">*</span></label>
                                <div className="relative">
                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8C8C8C] flex items-center pointer-events-none">
                                        <Smartphone size={16} />
                                    </span>
                                    <input
                                        type="tel" name="mobile" placeholder="Enter your mobile number" maxLength="10" pattern="[6-9][0-9]{9}"
                                        className={inputClass("mobile")} value={form.mobile} onChange={handle}
                                        onFocus={() => setFocused("mobile")} onBlur={() => setFocused("")} required
                                    />
                                </div>
                            </div>

                            {/* State */}
                            <div>
                                <label className={labelClass}>State</label>
                                <div className="relative">
                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8C8C8C] flex items-center pointer-events-none">
                                        <Map size={16} />
                                    </span>
                                    <select
                                        name="state" className={`${inputClass("state")} appearance-none cursor-pointer ${form.state ? 'text-[#541B08]' : 'text-[#8C8C8C]'}`}
                                        value={form.state} onChange={handle}
                                        onFocus={() => setFocused("state")} onBlur={() => setFocused("")}
                                    >
                                        <option value="" disabled>Select your state</option>
                                        {states.map(s => <option key={s} value={s}>{s}</option>)}
                                    </select>
                                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8C8C8C] flex items-center pointer-events-none">
                                        <ChevronDown size={16} />
                                    </span>
                                </div>
                            </div>

                            {/* District */}
                            <div>
                                <label className={labelClass}>District</label>
                                <div className="relative">
                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8C8C8C] flex items-center pointer-events-none">
                                        <Building size={16} />
                                    </span>
                                    <select
                                        name="district" className={`${inputClass("district")} appearance-none cursor-pointer ${form.district ? 'text-[#541B08]' : 'text-[#8C8C8C]'}`}
                                        value={form.district} onChange={handle}
                                        onFocus={() => setFocused("district")} onBlur={() => setFocused("")}
                                    >
                                        <option value="" disabled>Select your district</option>
                                        {districts.map(d => <option key={d} value={d}>{d}</option>)}
                                    </select>
                                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8C8C8C] flex items-center pointer-events-none">
                                        <ChevronDown size={16} />
                                    </span>
                                </div>
                            </div>

                            {/* City */}
                            <div>
                                <label className={labelClass}>City</label>
                                <div className="relative">
                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8C8C8C] flex items-center pointer-events-none">
                                        <Building size={16} />
                                    </span>
                                    <select
                                        name="city" className={`${inputClass("city")} appearance-none cursor-pointer ${form.city ? 'text-[#541B08]' : 'text-[#8C8C8C]'}`}
                                        value={form.city} onChange={handle}
                                        onFocus={() => setFocused("city")} onBlur={() => setFocused("")}
                                    >
                                        <option value="" disabled>Select your city</option>
                                        {cities.map(c => <option key={c} value={c}>{c}</option>)}
                                    </select>
                                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8C8C8C] flex items-center pointer-events-none">
                                        <ChevronDown size={16} />
                                    </span>
                                </div>
                            </div>
                        </>
                    )}

                    {step === 2 && (
                        <>
                            {/* Email Address */}
                            <div>
                                <label className={labelClass}>Email Address <span className="text-[#D1501A]">*</span></label>
                                <div className="relative">
                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8C8C8C] flex items-center pointer-events-none">
                                        <Mail size={16} />
                                    </span>
                                    <input
                                        type="email" name="email" placeholder="Enter your email address"
                                        className={inputClass("email")} value={form.email} onChange={handle}
                                        onFocus={() => setFocused("email")} onBlur={() => setFocused("")} required
                                    />
                                </div>
                            </div>

                            {/* Password */}
                            <div>
                                <label className={labelClass}>Password <span className="text-[#D1501A]">*</span></label>
                                <div className="relative">
                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8C8C8C] flex items-center pointer-events-none">
                                        <Lock size={16} />
                                    </span>
                                    <input
                                        type="password" name="password" placeholder="Enter your password"
                                        className={inputClass("password")} value={form.password} onChange={handle}
                                        onFocus={() => setFocused("password")} onBlur={() => setFocused("")} required
                                    />
                                </div>
                            </div>

                            {/* Select Programme Center */}
                            <div>
                                <label className={labelClass}>Select Programme Center <span className="text-[#D1501A]">*</span></label>
                                <div className="relative">
                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8C8C8C] flex items-center pointer-events-none">
                                        <Map size={16} />
                                    </span>
                                    <select
                                        name="centre" className={`${inputClass("centre")} appearance-none cursor-pointer ${form.centre ? 'text-[#541B08]' : 'text-[#8C8C8C]'}`}
                                        value={form.centre} onChange={handle}
                                        onFocus={() => setFocused("centre")} onBlur={() => setFocused("")} required
                                    >
                                        <option value="" disabled>Select programme center</option>
                                        <option value="Center A">Center A</option>
                                        <option value="Center B">Center B</option>
                                        <option value="Center C">Center C</option>
                                    </select>
                                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8C8C8C] flex items-center pointer-events-none">
                                        <ChevronDown size={16} />
                                    </span>
                                </div>
                            </div>

                            {/* Number of coupons */}
                            <div>
                                <label className={labelClass}>Number of coupons ( 1 coupon = ₹ 105 ) <span className="text-[#D1501A]">*</span></label>
                                <input
                                    type="text" name="coupons" placeholder="Enter Number of coupons"
                                    className={inputNoIconClass("coupons")} value={form.coupons} onChange={handle}
                                    onFocus={() => setFocused("coupons")} onBlur={() => setFocused("")} required
                                />
                            </div>

                            {/* Total Amount */}
                            <div>
                                <label className={labelClass}>Total Amount</label>
                                <input
                                    type="text" readOnly placeholder="0.00"
                                    className={`${inputNoIconClass("amount")} bg-[#FAFAFA] text-[#333]`} value={amount}
                                />
                            </div>

                            {/* Referral Code (Optional) */}
                            <div>
                                <label className={labelClass}>Referral Code (Optional)</label>
                                <div className="relative">
                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8C8C8C] flex items-center pointer-events-none">
                                        <Building size={16} />
                                    </span>
                                    <input
                                        type="text" name="referral" placeholder="Enter referral code (if any)"
                                        className={inputClass("referral")} value={form.referral} onChange={handle}
                                        onFocus={() => setFocused("referral")} onBlur={() => setFocused("")}
                                    />
                                </div>
                            </div>

                            {/* Warning Note */}
                            <div className="text-[13px] leading-normal mt-1">
                                <span className="text-[#D1501A] font-bold">Note : </span>
                                <span className="text-[#8C8C8C]">Once a programme center is selected and registration is completed, it cannot be changed.</span>
                            </div>
                        </>
                    )}

                    {step === 3 && (
                        <>
                            <div className="text-center mb-2">
                                <p className="text-[#541B08] text-[15px] m-0 mb-4 leading-normal">
                                    We've sent a 4-digit verification code to your registered mobile number.
                                </p>
                            </div>

                            {/* Masked Mobile Badge */}
                            <div className="flex items-center gap-3 bg-[#FDF2EC] py-3 px-4 rounded-lg border border-[#FCDCCB] mb-6">
                                <div className="w-8 h-8 rounded-md bg-white flex items-center justify-center border border-[#E6C9BC]">
                                    <Smartphone size={16} className="text-[#D1501A]" />
                                </div>
                                <span className="text-[#541B08] text-sm font-semibold">
                                    OTP sent to {getMaskedMobile()} (Demo OTP: <strong className="text-[#D1501A]">{generatedOtp}</strong>)
                                </span>
                            </div>

                            {/* OTP Inputs */}
                            <div>
                                <label className="block text-black text-base font-bold text-left mb-1.5">Enter 4-digit OTP</label>
                                <div className="flex gap-3 justify-between mt-3">
                                    {otp.map((digit, idx) => (
                                        <input
                                            key={idx}
                                            id={`otp-${idx}`}
                                            type="text"
                                            inputMode="numeric"
                                            maxLength="1"
                                            value={digit}
                                            onChange={(e) => handleOtpChange(e.target.value, idx)}
                                            onKeyDown={(e) => handleOtpKeyDown(e, idx)}
                                            className={`w-[clamp(40px,10vw,54px)] h-[clamp(40px,10vw,54px)] rounded-lg text-center text-lg font-bold text-[#541B08] outline-none bg-white box-border border ${focused === `otp-${idx}` ? 'border-[1.5px] border-[#D1501A]' : 'border-[#D9D9D9]'
                                                }`}
                                            onFocus={() => setFocused(`otp-${idx}`)}
                                            onBlur={() => setFocused("")}
                                        />
                                    ))}
                                </div>
                            </div>

                            {/* Timer Block */}
                            <div className="flex items-center justify-center gap-1.5 mt-6 text-[#D1501A] text-sm font-bold">
                                <Clock size={16} />
                                {timeLeft > 0 ? (
                                    <span>Resend OTP in {formatTime(timeLeft)}</span>
                                ) : (
                                    <button
                                        type="button"
                                        onClick={() => {
                                            const code = Math.floor(1000 + Math.random() * 9000).toString();
                                            setGeneratedOtp(code);
                                            setTimeLeft(30);
                                        }}
                                        className="bg-transparent border-none text-[#D1501A] font-bold p-0 cursor-pointer"
                                    >
                                        Resend OTP
                                    </button>
                                )}
                            </div>
                        </>
                    )}
                </div>

                {/* Footer Buttons */}
                <div className={`flex gap-4 mt-6 ${step === 1 ? 'justify-stretch' : 'justify-between'}`}>
                    {step > 1 && (
                        <button
                            onClick={() => setStep(step - 1)}
                            onMouseEnter={() => setHoverBtn("back")}
                            onMouseLeave={() => setHoverBtn("")}
                            className={`border border-[#D1501A] text-[#D1501A] py-2.5 px-6 rounded-lg text-sm font-bold cursor-pointer flex items-center gap-2 transition-all duration-200 ${hoverBtn === "back" ? "bg-[#FFF3EE]" : "bg-white"
                                }`}
                        >
                            <ArrowLeft size={14} />
                            Back
                        </button>
                    )}
                    <button
                        onClick={handleNext}
                        onMouseEnter={() => setHoverBtn("next")}
                        onMouseLeave={() => setHoverBtn("")}
                        className={`text-white border-none py-2.5 px-6 rounded-lg text-sm font-bold cursor-pointer flex items-center justify-center gap-2 transition-all duration-200 shadow-[0_4px_12px_rgba(209,80,26,0.2)] ${hoverBtn === "next" ? "bg-[#BE4513]" : "bg-[#D1501A]"
                            } ${step === 1 ? "flex-1" : "flex-initial"}`}
                    >
                        {step < 3 ? "Save & Continue" : "Verify & Register"}
                        <ArrowRight size={16} />
                    </button>
                </div>
            </div>

            {/* Bottom Footer Login Link */}
            <div className="mt-6 text-center">
                <span className="text-[#7D7D7D] text-sm font-medium">
                    Already have an account?{" "}
                    <button
                        type="button"
                        onClick={() => {
                            if (onLoginClick) onLoginClick();
                            else navigate("/login");
                        }}
                        className="text-[#D1501A] font-bold bg-transparent border-none p-0 cursor-pointer"
                    >
                        Login
                    </button>
                </span>
            </div>
        </div>
    );
}