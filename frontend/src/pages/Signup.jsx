import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { User, Smartphone, Map, Building, ChevronDown, Globe, ArrowRight, ArrowLeft, Mail, Check, AlertTriangle, Loader2 } from "lucide-react";
import api from "../services/api";
import { createPurchase, verifyPayment, retryPayment, getPendingPurchase } from "../services/paymentService";

// Helper to extract a human-readable string message from Axios / API errors
const extractErrorMessage = (error) => {
    if (!error) return "An unknown error occurred.";

    if (error.code === "ERR_NETWORK" || error.message?.toLowerCase().includes("network error")) {
        return "Network connection failed. Please ensure the backend server is running and CORS is configured properly.";
    }

    if (error.response) {
        const data = error.response.data;
        if (data) {
            if (data.detail !== undefined && data.detail !== null) {
                if (typeof data.detail === "string") {
                    return data.detail;
                }
                if (Array.isArray(data.detail)) {
                    return data.detail
                        .map((err) => {
                            const field = err.loc && err.loc.length > 0 ? err.loc[err.loc.length - 1] : "";
                            const msg = err.msg || "Invalid value";
                            return field ? `${field}: ${msg}` : msg;
                        })
                        .join(", ");
                }
                if (typeof data.detail === "object") {
                    return data.detail.message || data.detail.msg || JSON.stringify(data.detail);
                }
            }
            if (typeof data.message === "string") return data.message;
            if (typeof data.error === "string") return data.error;
        }
    }

    return error.message || "An unexpected error occurred.";
};

export default function Signup({ onLoginClick }) {
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [form, setForm] = useState({
        fullName: "",
        mobile: "",
        city: "",
        state: "",
        district: "",
        program_center_id: "",
        coupons: "5",
        referral: "",
        email: "",
        gothram: "",
        source: "ONLINE",
        agreed: false,
    });

    const [focused, setFocused] = useState("");
    const [hoverBtn, setHoverBtn] = useState("");
    const [errors, setErrors] = useState({});

    // UI checkbox toggle states
    const [hasSpecialOccasion, setHasSpecialOccasion] = useState(false);
    const [hasReferral, setHasReferral] = useState(false);

    // Mobile verification states (mock OTP for testing)
    const [mobileVerified, setMobileVerified] = useState(false);
    const [verifyingMobile, setVerifyingMobile] = useState(false);
    const [generatedOtp, setGeneratedOtp] = useState("");
    const [otpInput, setOtpInput] = useState("");
    const [showOtpField, setShowOtpField] = useState(false);

    // Referral verification states
    const [referralVerified, setReferralVerified] = useState(false);
    const [verifyingReferral, setVerifyingReferral] = useState(false);

    // Program Centers from database
    const [programCenters, setProgramCenters] = useState([]);

    // Payment / Purchase flow states
    const [sponsorId, setSponsorId] = useState(() => localStorage.getItem("pending_sponsor_id") || "");
    const [sponsorCode, setSponsorCode] = useState(() => localStorage.getItem("pending_sponsor_code") || "");
    const [purchaseId, setPurchaseId] = useState(() => localStorage.getItem("pending_purchase_id") || "");
    const [isProcessing, setIsProcessing] = useState(false); // Global request/loading indicator
    const [paymentSuccess, setPaymentSuccess] = useState(false);
    const [paymentDetails, setPaymentDetails] = useState(null);
    const [countdown, setCountdown] = useState(6);

    // Fetch Program Centers on Mount
    useEffect(() => {
        const fetchProgramCenters = async () => {
            try {
                const response = await api.get("/program-centers");
                setProgramCenters(response.data);
            } catch (err) {
                console.error("Failed to fetch program centers", err);
            }
        };
        fetchProgramCenters();
    }, []);

    // Recover pending purchase state on mount (page refresh recovery)
    useEffect(() => {
        const recoverPendingPurchase = async () => {
            const savedSponsorId = localStorage.getItem("pending_sponsor_id");
            if (savedSponsorId) {
                try {
                    setIsProcessing(true);
                    const purchase = await getPendingPurchase(savedSponsorId);
                    if (purchase) {
                        setSponsorId(savedSponsorId);
                        setSponsorCode(localStorage.getItem("pending_sponsor_code") || "");
                        setPurchaseId(purchase.id);
                        localStorage.setItem("pending_purchase_id", purchase.id);

                        const savedForm = localStorage.getItem("pending_signup_form");
                        if (savedForm) {
                            setForm(JSON.parse(savedForm));
                            const parsed = JSON.parse(savedForm);
                            if (parsed.referral) {
                                setReferralVerified(true);
                                setHasReferral(true);
                            }
                            if (parsed.occasion) {
                                setHasSpecialOccasion(true);
                            }
                        }
                        setMobileVerified(true);
                        setStep(3); // Jump straight to Step 3 Review & Payment
                    }
                } catch (err) {
                    console.log("No pending purchase found for recovered sponsor:", err);
                    // Clear stale recovery keys if none exist or already completed
                    localStorage.removeItem("pending_sponsor_id");
                    localStorage.removeItem("pending_sponsor_code");
                    localStorage.removeItem("pending_purchase_id");
                    localStorage.removeItem("pending_signup_form");
                    setSponsorId("");
                    setSponsorCode("");
                    setPurchaseId("");
                } finally {
                    setIsProcessing(false);
                }
            }
        };
        recoverPendingPurchase();
    }, []);

    // Countdown and redirect to login on payment success
    useEffect(() => {
        let interval;
        if (paymentSuccess && countdown > 0) {
            interval = setInterval(() => {
                setCountdown((prev) => prev - 1);
            }, 1000);
        } else if (paymentSuccess && countdown === 0) {
            if (onLoginClick) {
                onLoginClick();
            } else {
                navigate("/login");
            }
        }
        return () => {
            if (interval) clearInterval(interval);
        };
    }, [paymentSuccess, countdown, navigate, onLoginClick]);

    // Handle Input Changes
    const handle = (e) => {
        let { name, value, type, checked } = e.target;

        if (type === "checkbox") {
            setForm(prev => ({ ...prev, [name]: checked }));
            if (errors[name]) {
                setErrors(prev => ({ ...prev, [name]: "" }));
            }
            return;
        }

        if (name === "mobile") {
            value = value.replace(/\D/g, "").slice(0, 10);
            setMobileVerified(false);
            setGeneratedOtp("");
            setOtpInput("");
            setShowOtpField(false);
        }

        if (name === "referral") {
            setReferralVerified(false);
        }

        if (name === "coupons") {
            value = value.replace(/\D/g, "");
        }

        setForm(prev => ({ ...prev, [name]: value }));

        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: "" }));
        }
    };

    // Verify Mobile OTP (mock flow)
    const handleVerifyMobile = () => {
        if (!form.mobile.trim()) {
            setErrors(prev => ({ ...prev, mobile: "Mobile Number is required" }));
            return;
        }
        if (form.mobile.length !== 10) {
            setErrors(prev => ({ ...prev, mobile: "Mobile Number must be exactly 10 digits" }));
            return;
        }
        const mobileRegex = /^[6-9]\d{9}$/;
        if (!mobileRegex.test(form.mobile)) {
            setErrors(prev => ({ ...prev, mobile: "Please enter a valid mobile number starting with 6-9" }));
            return;
        }

        setVerifyingMobile(true);
        setTimeout(() => {
            setVerifyingMobile(false);
            const otpCode = Math.floor(1000 + Math.random() * 9000).toString();
            setGeneratedOtp(otpCode);
            setShowOtpField(true);
            setOtpInput("");
            setErrors(prev => ({ ...prev, mobile: "", otp: "" }));
        }, 800);
    };

    const handleConfirmOtp = () => {
        if (otpInput === generatedOtp) {
            setMobileVerified(true);
            setShowOtpField(false);
            setErrors(prev => ({ ...prev, otp: "" }));
        } else {
            setErrors(prev => ({ ...prev, otp: "Invalid OTP. Please check the code displayed." }));
        }
    };

    // Verify Referral Code (backend validation)
    const handleVerifyReferral = async () => {
        if (!form.referral.trim()) {
            setErrors(prev => ({ ...prev, referral: "Referral code is required" }));
            return;
        }
        setVerifyingReferral(true);
        try {
            await api.get(`/auth/verify-referral/${form.referral.trim()}`);
            setReferralVerified(true);
            setErrors(prev => ({ ...prev, referral: "" }));
        } catch (err) {
            console.error("Referral verification failed:", err);
            const msg = extractErrorMessage(err);
            setErrors(prev => ({ ...prev, referral: msg }));
            setReferralVerified(false);
        } finally {
            setVerifyingReferral(false);
        }
    };

    // Calculate Payable Amount
    const amount = form.coupons ? (Number(form.coupons) * 105).toFixed(2) : "0.00";
    const selectedCenter = programCenters.find(c => c.id === form.program_center_id);
    const centerName = selectedCenter ? selectedCenter.center_name : "";

    // Form Wizard Stepper Next Handler
    const handleNext = async () => {
        if (step === 1) {
            const tempErrors = {};
            if (!form.fullName.trim()) tempErrors.fullName = "Full Name is required";
            if (!form.state) tempErrors.state = "State is required";
            if (!form.district) tempErrors.district = "District is required";
            if (!form.city) tempErrors.city = "City is required";

            if (!form.mobile.trim()) {
                tempErrors.mobile = "Mobile Number is required";
            } else if (form.mobile.length !== 10) {
                tempErrors.mobile = "Mobile Number must be exactly 10 digits";
            } else if (!mobileVerified) {
                tempErrors.mobile = "Please verify your mobile number first";
            }

            if (form.email.trim()) {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(form.email)) {
                    tempErrors.email = "Please enter a valid email address";
                }
            }

            if (Object.keys(tempErrors).length > 0) {
                setErrors(tempErrors);
                return;
            }
            setStep(2);
        } else if (step === 2) {
            const tempErrors = {};
            if (!form.program_center_id) tempErrors.program_center_id = "Programme Center is required";
            if (!form.coupons.trim() || Number(form.coupons) <= 0) {
                tempErrors.coupons = "Quantity must be greater than zero";
            }
            if (form.source === "REFERRAL" && !referralVerified) {
                tempErrors.referral = "Please verify the referral code first";
            }
            if (!form.agreed) {
                tempErrors.agreed = "You must agree to the terms & conditions to proceed";
            }

            if (Object.keys(tempErrors).length > 0) {
                setErrors(tempErrors);
                return;
            }
            setStep(3);
        } else if (step === 3) {
            handlePayment();
        }
    };

    // Payment Integration Handler
    const handlePayment = async () => {
        setErrors({});
        setIsProcessing(true);

        let currentSponsorId = sponsorId;
        let currentSponsorCode = sponsorCode;
        let currentPurchaseId = purchaseId;

        try {
            // 1. Sponsor Registration (Create User & Sponsor) - Skip if already registered
            if (!currentSponsorId) {
                const payload = {
                    name: form.fullName.trim(),
                    phone_name: form.mobile.trim(),
                    mail: form.email.trim() || null,
                    gothram: form.gothram.trim() || null,
                    address_state: selectedCenter ? selectedCenter.state : null,
                    address_district: selectedCenter ? selectedCenter.district : null,
                    address_city: form.city || (selectedCenter ? selectedCenter.city : null),
                    source: form.source,
                    sponsor_status: "PENDING",
                    program_center: selectedCenter ? selectedCenter.id : null,
                    referral_code: form.referral.trim() || null
                };

                const regResponse = await api.post("/sponsor_authentication/register", payload);
                console.log("Registration success:", regResponse.data);

                // Auto-login has been removed as per business requirements.
                // The user will be redirected to the login page after successful registration and payment.

                currentSponsorId = regResponse.data.id;
                currentSponsorCode = regResponse.data.sponsor_code;

                setSponsorId(currentSponsorId);
                setSponsorCode(currentSponsorCode);
                localStorage.setItem("pending_sponsor_id", currentSponsorId);
                localStorage.setItem("pending_sponsor_code", currentSponsorCode);
                localStorage.setItem("pending_signup_form", JSON.stringify(form));
            }

            // 2. Initiate Sponsor Purchase or Retry order - Prevent duplicates
            let purchase;
            if (currentPurchaseId) {
                console.log("Reusing existing purchase:", currentPurchaseId);
                purchase = await retryPayment(currentPurchaseId);
            } else {
                console.log("Creating new purchase for sponsor:", currentSponsorId);
                purchase = await createPurchase(currentSponsorId, amount, Number(form.coupons), "RAZORPAY");
                currentPurchaseId = purchase.id;
                setPurchaseId(currentPurchaseId);
                localStorage.setItem("pending_purchase_id", currentPurchaseId);
            }

            console.log("Backend Purchase Order details:", purchase);

            // 3. Open Razorpay Checkout modal
            const options = {
                key: import.meta.env.VITE_RAZORPAY_KEY_ID,
                amount: Math.round(Number(purchase.amount) * 100), // convert to paise, using backend returned amount
                currency: "INR",
                order_id: purchase.order_id, // backend-generated Razorpay order ID
                name: "Divine Food",
                description: `Sponsorship of ${purchase.quantity} Coupons`,

                handler: async function (response) {
                    setIsProcessing(true);
                    try {
                        // 4. Send Payment details to Backend for verification
                        const verifyRes = await verifyPayment({
                            purchase_id: currentPurchaseId,
                            razorpay_order_id: response.razorpay_order_id,
                            razorpay_payment_id: response.razorpay_payment_id,
                            razorpay_signature: response.razorpay_signature,
                        });

                        console.log("Verification Success Response:", verifyRes);

                        // Clear pending items from localStorage on success
                        localStorage.removeItem("pending_sponsor_id");
                        localStorage.removeItem("pending_sponsor_code");
                        localStorage.removeItem("pending_purchase_id");
                        localStorage.removeItem("pending_signup_form");

                        // Populate details for receipt modal
                        setPaymentDetails({
                            paymentId: response.razorpay_payment_id,
                            orderId: response.razorpay_order_id,
                            amount: purchase.amount,
                            coupons: purchase.quantity,
                            center: centerName,
                            sponsorCode: currentSponsorCode,
                            date: new Date().toLocaleString("en-IN", {
                                dateStyle: "medium",
                                timeStyle: "short",
                            }),
                        });

                        setPaymentSuccess(true);
                    } catch (err) {
                        console.error("Payment Verification Failed:", err);
                        const msg = extractErrorMessage(err);
                        setErrors({ submit: `Verification failed: ${msg}` });
                    } finally {
                        setIsProcessing(false);
                    }
                },

                prefill: {
                    name: form.fullName,
                    email: form.email,
                    contact: form.mobile,
                },
                theme: {
                    color: "#D1501A",
                },
                modal: {
                    ondismiss: function () {
                        setIsProcessing(false);
                    }
                }
            };

            const rzp = new window.Razorpay(options);
            rzp.on("payment.failed", function (response) {
                console.error("Razorpay Payment failed:", response.error);
                setErrors({ submit: `Payment failed: ${response.error?.description || "Gateway error"}` });
                setIsProcessing(false);
            });
            rzp.open();

        } catch (error) {
            console.error("Purchase or registration error:", error);
            const msg = extractErrorMessage(error);
            setErrors({ submit: msg });
            setIsProcessing(false);
        }
    };

    const labelClass = "block text-[#D1501A] text-xs font-semibold text-left mb-1.5";
    const inputClass = (name) => `w-full h-11 py-0 pr-4 pl-10 rounded-lg border outline-none text-sm font-normal bg-white box-border text-[#541B08] transition-all duration-200 ${focused === name ? 'border-[#D1501A] ring-1 ring-[#D1501A]' : 'border-[#D9D9D9]'}`;
    const inputNoIconClass = (name) => `w-full h-11 py-0 px-4 rounded-lg border outline-none text-sm font-normal bg-white box-border text-[#541B08] transition-all duration-200 ${focused === name ? 'border-[#D1501A] ring-1 ring-[#D1501A]' : 'border-[#D9D9D9]'}`;

    const SummaryRow = ({ label, value }) => {
        if (!value) return null;
        return (
            <div className="flex justify-between py-1.5 border-b border-[#F3E8E2] last:border-0 text-xs sm:text-sm">
                <span className="text-[#8C8C8C] font-semibold">{label}</span>
                <span className="text-[#541B08] font-bold text-right">{value}</span>
            </div>
        );
    };

    // States list for select selectors
    const states = ["Delhi", "Maharashtra", "Karnataka", "Tamil Nadu", "Uttar Pradesh"];
    const districts = ["Central Delhi", "Mumbai Suburban", "Bengaluru Urban", "Chennai", "Gautam Buddha Nagar"];
    const cities = ["New Delhi", "Mumbai", "Bengaluru", "Chennai", "Noida", "Bangalore"];
    const titles = ["Personal Information", "Purchase Details", "Review & Payment"];
    const subtitles = [
        "Please Enter your basic details to get started",
        "Provide the required purchase details to continue with your sponsor registration.",
        "Review your registration details before payment"
    ];

    const StepBubble = ({ num, label }) => {
        const isCompletedOrActive = step >= num;
        return (
            <div className="flex flex-col items-center z-[2]">
                <div className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm mb-2 transition-all duration-300 ${isCompletedOrActive ? 'bg-[#D1501A] text-white' : 'bg-[#FCDCCB] text-[#541B08]'}`}>
                    {num}
                </div>
                <div className={`text-[10px] sm:text-xs text-center font-bold transition-all duration-300 max-w-[80px] sm:max-w-none leading-tight mt-1 ${isCompletedOrActive ? 'text-[#D1501A]' : 'text-[#8C8C8C]'}`}>
                    {label}
                </div>
            </div>
        );
    };

    return (
        <div className="bg-[#FDF0E9] min-h-screen w-full flex flex-col items-center pt-3 pb-5 px-4 box-border font-['Outfit','Inter',sans-serif] relative">

            {/* Loading Indicator */}
            {isProcessing && (
                <div className="fixed inset-0 bg-black/40 backdrop-blur-[2px] z-[999] flex flex-col items-center justify-center gap-3">
                    <Loader2 className="w-12 h-12 text-[#D1501A] animate-spin stroke-[2.5]" />
                    <span className="text-white font-bold text-sm bg-black/60 px-4 py-2 rounded-full">Processing Request...</span>
                </div>
            )}

            {/* Language Selector */}
            <div className="self-end sm:absolute sm:right-5 sm:top-4 z-10 mb-2 sm:mb-0">
                <div className="flex items-center gap-1.5 bg-white py-1.5 px-3 rounded-lg border border-[#E5E7EB] cursor-pointer text-[13px] font-semibold text-[#1F2937]">
                    <Globe size={14} className="text-[#4B5563]" />
                    <span>English</span>
                    <ChevronDown size={12} className="text-[#4B5563]" />
                </div>
            </div>

            {/* Header */}
            <div className="text-center mb-4">
                <h1 className="text-[#541B08] text-[26px] font-bold m-0 mb-1">Sponsor Registration</h1>
                <p className="text-[#8C8C8C] text-sm m-0">Create your sponsor account in just a few minutes</p>
            </div>

            {/* Step Progress Bar */}
            <div className="flex items-start sm:items-center justify-between mb-5 w-full max-w-[600px] relative px-2.5 box-border">
                <div className="absolute top-[18px] left-[40px] right-[40px] h-[1px] bg-[#E0A387] z-[1] sm:hidden" />
                <StepBubble num={1} label="Personal Information" />
                <div className="hidden sm:block flex-1 h-[1px] bg-[#E0A387] mx-5 -translate-y-3.5" />
                <StepBubble num={2} label="Purchase Details" />
                <div className="hidden sm:block flex-1 h-[1px] bg-[#E0A387] mx-5 -translate-y-3.5" />
                <StepBubble num={3} label="Payment" />
            </div>

            {/* Card Container */}
            <div className="bg-white w-full max-w-[600px] rounded-xl py-5 sm:py-6 px-4 sm:px-8 box-border shadow-[0_6px_20px_rgba(0,0,0,0.03)] text-left border border-[#F3E8E2]">

                {paymentSuccess ? (
                    <div className="flex flex-col items-center justify-center py-6 text-center animate-fade-in">
                        <div className="w-[84px] h-[84px] rounded-full border-2 border-emerald-500 flex items-center justify-center mb-6">
                            <Check size={42} className="text-emerald-500 stroke-[2.5]" />
                        </div>
                        <h2 className="text-[#541B08] text-2xl font-bold mb-2">Redirecting...</h2>
                        <p className="text-[#8C8C8C] text-sm mb-1 font-normal">Your payment has been verified successfully.</p>
                        <p className="text-[#D1501A] text-sm font-bold animate-pulse">Please wait a moment.</p>
                    </div>
                ) : (
                    <>
                        <h2 className="text-[#541B08] text-[22px] font-bold m-0 mb-1">{titles[step - 1]}</h2>
                        <p className="text-[#8C8C8C] text-sm m-0 mb-5 font-normal">{subtitles[step - 1]}</p>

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
                                        {errors.fullName && <p className="text-red-500 text-xs mt-1 font-semibold text-left">{errors.fullName}</p>}
                                    </div>

                                    {/* Mobile Number */}
                                    <div>
                                        <label className={labelClass}>
                                            Mobile Number <span className="text-[#D1501A]">*</span>
                                            {generatedOtp && (
                                                <span className="text-gray-500 font-semibold ml-2 select-all bg-gray-100 border border-gray-200 px-1.5 py-0.5 rounded text-[10px] sm:text-xs">
                                                    OTP: {generatedOtp}
                                                </span>
                                            )}
                                        </label>
                                        <div className="relative">
                                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8C8C8C] flex items-center pointer-events-none">
                                                <Smartphone size={16} />
                                            </span>
                                            <input
                                                type="tel" name="mobile" placeholder="Enter your mobile number" maxLength="10"
                                                className={inputClass("mobile")} value={form.mobile} onChange={handle}
                                                onFocus={() => setFocused("mobile")} onBlur={() => setFocused("")} required
                                                style={{ paddingRight: "85px" }}
                                            />
                                            {mobileVerified ? (
                                                <span className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1 text-emerald-600 text-xs font-bold bg-emerald-50 px-2.5 py-1.5 rounded-lg border border-emerald-200">
                                                    <Check size={12} />
                                                    Verified
                                                </span>
                                            ) : (
                                                <button
                                                    type="button"
                                                    disabled={verifyingMobile || !/^[6-9]\d{9}$/.test(form.mobile)}
                                                    onClick={handleVerifyMobile}
                                                    className="absolute right-2 top-1/2 -translate-y-1/2 text-[11px] font-bold text-white bg-[#D1501A] hover:bg-[#BE4513] border-none py-1.5 px-3 rounded-lg transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
                                                >
                                                    {verifyingMobile ? "..." : "Verify"}
                                                </button>
                                            )}
                                        </div>
                                        {errors.mobile && <p className="text-red-500 text-xs mt-1 font-semibold text-left">{errors.mobile}</p>}
                                    </div>

                                    {/* OTP Input */}
                                    {showOtpField && !mobileVerified && (
                                        <div className="animate-fade-in mt-1 p-3.5 bg-orange-50/50 border border-orange-100 rounded-xl">
                                            <label className={labelClass}>Enter OTP <span className="text-[#D1501A]">*</span></label>
                                            <div className="relative">
                                                <input
                                                    type="text" placeholder="Enter 4-digit OTP" maxLength="4"
                                                    className={inputNoIconClass("otp")} value={otpInput}
                                                    onChange={(e) => setOtpInput(e.target.value.replace(/\D/g, ""))}
                                                    style={{ paddingRight: "85px" }}
                                                />
                                                <button
                                                    type="button" onClick={handleConfirmOtp}
                                                    className="absolute right-2 top-1/2 -translate-y-1/2 text-[11px] font-bold text-white bg-[#D1501A] hover:bg-[#BE4513] border-none py-1.5 px-3 rounded-lg transition-all duration-200 cursor-pointer shadow-sm"
                                                >
                                                    Submit
                                                </button>
                                            </div>
                                            {errors.otp && <p className="text-red-500 text-xs mt-1 font-semibold text-left">{errors.otp}</p>}
                                        </div>
                                    )}

                                    {/* Email */}
                                    <div>
                                        <label className={labelClass}>Email Address <span className="text-[#8C8C8C] font-normal">(Optional)</span></label>
                                        <div className="relative">
                                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8C8C8C] flex items-center pointer-events-none">
                                                <Mail size={16} />
                                            </span>
                                            <input
                                                type="email" name="email" placeholder="Enter your email address"
                                                className={inputClass("email")} value={form.email} onChange={handle}
                                                onFocus={() => setFocused("email")} onBlur={() => setFocused("")}
                                            />
                                        </div>
                                        {errors.email && <p className="text-red-500 text-xs mt-1 font-semibold text-left">{errors.email}</p>}
                                    </div>

                                    {/* Gothram */}
                                    <div>
                                        <label className={labelClass}>Gothram <span className="text-[#8C8C8C] font-normal">(Optional)</span></label>
                                        <div className="relative">
                                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8C8C8C] flex items-center pointer-events-none">
                                                <User size={16} />
                                            </span>
                                            <input
                                                type="text" name="gothram" placeholder="Enter your gothram"
                                                className={inputClass("gothram")} value={form.gothram} onChange={handle}
                                                onFocus={() => setFocused("gothram")} onBlur={() => setFocused("")}
                                            />
                                        </div>
                                    </div>

                                    {/* State */}
                                    <div>
                                        <label className={labelClass}>Select State <span className="text-[#D1501A]">*</span></label>
                                        <div className="relative">
                                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8C8C8C] flex items-center pointer-events-none">
                                                <Map size={16} />
                                            </span>
                                            <select
                                                name="state" className={`${inputClass("state")} appearance-none cursor-pointer ${form.state ? 'text-[#541B08]' : 'text-[#8C8C8C]'}`}
                                                value={form.state} onChange={handle}
                                                onFocus={() => setFocused("state")} onBlur={() => setFocused("")} required
                                            >
                                                <option value="" disabled>Select State</option>
                                                {states.map(s => <option key={s} value={s}>{s}</option>)}
                                            </select>
                                            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8C8C8C] flex items-center pointer-events-none">
                                                <ChevronDown size={16} />
                                            </span>
                                        </div>
                                        {errors.state && <p className="text-red-500 text-xs mt-1 font-semibold text-left">{errors.state}</p>}
                                    </div>

                                    {/* District */}
                                    <div>
                                        <label className={labelClass}>Select District <span className="text-[#D1501A]">*</span></label>
                                        <div className="relative">
                                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8C8C8C] flex items-center pointer-events-none">
                                                <Building size={16} />
                                            </span>
                                            <select
                                                name="district" className={`${inputClass("district")} appearance-none cursor-pointer ${form.district ? 'text-[#541B08]' : 'text-[#8C8C8C]'}`}
                                                value={form.district} onChange={handle}
                                                onFocus={() => setFocused("district")} onBlur={() => setFocused("")} required
                                            >
                                                <option value="" disabled>Select District</option>
                                                {districts.map(d => <option key={d} value={d}>{d}</option>)}
                                            </select>
                                            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8C8C8C] flex items-center pointer-events-none">
                                                <ChevronDown size={16} />
                                            </span>
                                        </div>
                                        {errors.district && <p className="text-red-500 text-xs mt-1 font-semibold text-left">{errors.district}</p>}
                                    </div>

                                    {/* City */}
                                    <div>
                                        <label className={labelClass}>Select City <span className="text-[#D1501A]">*</span></label>
                                        <div className="relative">
                                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8C8C8C] flex items-center pointer-events-none">
                                                <Building size={16} />
                                            </span>
                                            <select
                                                name="city" className={`${inputClass("city")} appearance-none cursor-pointer ${form.city ? 'text-[#541B08]' : 'text-[#8C8C8C]'}`}
                                                value={form.city} onChange={handle}
                                                onFocus={() => setFocused("city")} onBlur={() => setFocused("")} required
                                            >
                                                <option value="" disabled>Select City</option>
                                                {cities.map(c => <option key={c} value={c}>{c}</option>)}
                                            </select>
                                            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8C8C8C] flex items-center pointer-events-none">
                                                <ChevronDown size={16} />
                                            </span>
                                        </div>
                                        {errors.city && <p className="text-red-500 text-xs mt-1 font-semibold text-left">{errors.city}</p>}
                                    </div>
                                </>
                            )}

                            {step === 2 && (
                                <>
                                    {/* Select Programme Center */}
                                    <div>
                                        <label className={labelClass}>Select Programme Center <span className="text-[#D1501A]">*</span></label>
                                        <div className="relative">
                                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8C8C8C] flex items-center pointer-events-none">
                                                <Map size={16} />
                                            </span>
                                            <select
                                                name="program_center_id" className={`${inputClass("centre")} appearance-none cursor-pointer ${form.program_center_id ? 'text-[#541B08]' : 'text-[#8C8C8C]'}`}
                                                value={form.program_center_id} onChange={handle}
                                                onFocus={() => setFocused("centre")} onBlur={() => setFocused("")} required
                                            >
                                                <option value="" disabled>Select programme center</option>
                                                {programCenters.map((center) => (
                                                    <option key={center.id} value={center.id}>
                                                        {center.center_name}
                                                    </option>
                                                ))}
                                            </select>
                                            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8C8C8C] flex items-center pointer-events-none">
                                                <ChevronDown size={16} />
                                            </span>
                                        </div>
                                        {errors.program_center_id && <p className="text-red-500 text-xs mt-1 font-semibold text-left">{errors.program_center_id}</p>}
                                    </div>

                                    {/* Special Occasion Checkbox */}
                                    <div className="flex items-center gap-2.5 my-1.5 select-none">
                                        <input
                                            type="checkbox"
                                            id="hasSpecialOccasion"
                                            checked={hasSpecialOccasion}
                                            onChange={(e) => {
                                                setHasSpecialOccasion(e.target.checked);
                                                if (!e.target.checked) {
                                                    setForm(prev => ({ ...prev, occasion: "" }));
                                                }
                                            }}
                                            className="w-4 h-4 rounded border-[#D9D9D9] accent-[#D1501A] cursor-pointer"
                                        />
                                        <label htmlFor="hasSpecialOccasion" className="text-xs text-[#541B08] cursor-pointer font-semibold">
                                            Do you want to add a Special Occasion?
                                        </label>
                                    </div>

                                    {/* Add Occasion */}
                                    {hasSpecialOccasion && (
                                        <div className="animate-fade-in">
                                            <label className={labelClass}>Special Occasion</label>
                                            <div className="relative">
                                                <select
                                                    name="occasion" className={`${inputNoIconClass("occasion")} appearance-none cursor-pointer ${form.occasion ? 'text-[#541B08]' : 'text-[#8C8C8C]'}`}
                                                    value={form.occasion || ""} onChange={handle}
                                                    onFocus={() => setFocused("occasion")} onBlur={() => setFocused("")}
                                                >
                                                    <option value="" disabled>Select Occasion</option>
                                                    <option value="Birthday">Birthday</option>
                                                    <option value="Anniversary">Anniversary</option>
                                                    <option value="Festival">Festival</option>
                                                    <option value="Memorial">Memorial</option>
                                                    <option value="Other">Other</option>
                                                </select>
                                                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8C8C8C] flex items-center pointer-events-none">
                                                    <ChevronDown size={16} />
                                                </span>
                                            </div>
                                        </div>
                                    )}

                                    {/* Number of coupons */}
                                    <div>
                                        <label className={labelClass}>No of Coupons ( 1 Coupon 105 ):</label>
                                        <input
                                            type="text" name="coupons" placeholder="1"
                                            className={inputNoIconClass("coupons")} value={form.coupons} onChange={handle}
                                            onFocus={() => setFocused("coupons")} onBlur={() => setFocused("")} required
                                        />
                                        {errors.coupons && <p className="text-red-500 text-xs mt-1 font-semibold text-left">{errors.coupons}</p>}
                                    </div>

                                    {/* Total Amount */}
                                    <div>
                                        <label className={labelClass}>Total Amount</label>
                                        <input
                                            type="text" readOnly placeholder="0.00"
                                            className={`${inputNoIconClass("amount")} bg-white text-[#541B08]`} value={amount}
                                        />
                                    </div>

                                    {/* Registration Source */}
                                    <div>
                                        <label className={labelClass}>Registration Source <span className="text-[#D1501A]">*</span></label>
                                        <div className="relative">
                                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8C8C8C] flex items-center pointer-events-none">
                                                <Globe size={16} />
                                            </span>
                                            <select
                                                name="source" className={`${inputClass("source")} appearance-none cursor-pointer ${form.source ? 'text-[#541B08]' : 'text-[#8C8C8C]'}`}
                                                value={form.source} onChange={(e) => {
                                                    const val = e.target.value;
                                                    setForm(prev => ({
                                                        ...prev,
                                                        source: val,
                                                        referral: val !== "REFERRAL" ? "" : prev.referral
                                                    }));
                                                    setHasReferral(val === "REFERRAL");
                                                    setErrors(prev => ({ ...prev, source: "", referral: "" }));
                                                    setReferralVerified(false);
                                                }}
                                                onFocus={() => setFocused("source")} onBlur={() => setFocused("")} required
                                            >
                                                <option value="ONLINE">ONLINE</option>
                                                <option value="REFERRAL">REFERRAL</option>
                                                <option value="OFFLINE">OFFLINE</option>
                                            </select>
                                            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8C8C8C] flex items-center pointer-events-none">
                                                <ChevronDown size={16} />
                                            </span>
                                        </div>
                                    </div>

                                    {/* Referral Checkbox */}
                                    <div className="flex items-center gap-2.5 my-1.5 select-none">
                                        <input
                                            type="checkbox"
                                            id="hasReferral"
                                            checked={hasReferral}
                                            onChange={(e) => {
                                                const checked = e.target.checked;
                                                setHasReferral(checked);
                                                setForm(prev => ({
                                                    ...prev,
                                                    source: checked ? "REFERRAL" : (prev.source === "REFERRAL" ? "ONLINE" : prev.source),
                                                    referral: !checked ? "" : prev.referral
                                                }));
                                                setReferralVerified(false);
                                            }}
                                            className="w-4 h-4 rounded border-[#D9D9D9] accent-[#D1501A] cursor-pointer"
                                        />
                                        <label htmlFor="hasReferral" className="text-xs text-[#541B08] cursor-pointer font-semibold">
                                            Do you have a Referral Number?
                                        </label>
                                    </div>

                                    {/* Referral Code (Optional) */}
                                    {hasReferral && (
                                        <div className="animate-fade-in bg-orange-50/20 border border-orange-100/60 p-3 rounded-lg">
                                            <label className={labelClass}>
                                                Referal Number
                                                {referralVerified && (
                                                    <span className="text-emerald-600 font-semibold ml-2 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded text-[10px]">
                                                        Verified
                                                    </span>
                                                )}
                                            </label>
                                            <div className="relative">
                                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8C8C8C] flex items-center pointer-events-none">
                                                    <Building size={16} />
                                                </span>
                                                <input
                                                    type="text" name="referral" placeholder="Enter referral number"
                                                    className={inputClass("referral")} value={form.referral} onChange={handle}
                                                    onFocus={() => setFocused("referral")} onBlur={() => setFocused("")}
                                                    style={{ paddingRight: "85px" }}
                                                />
                                                {referralVerified ? (
                                                    <span className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1 text-emerald-600 text-xs font-bold bg-emerald-50 px-2.5 py-1.5 rounded-lg border border-emerald-200">
                                                        <Check size={12} />
                                                        Verified
                                                    </span>
                                                ) : (
                                                    <button
                                                        type="button" disabled={verifyingReferral || !form.referral.trim()}
                                                        onClick={handleVerifyReferral}
                                                        className="absolute right-2 top-1/2 -translate-y-1/2 text-[11px] font-bold text-white bg-[#D1501A] hover:bg-[#BE4513] border-none py-1.5 px-3 rounded-lg cursor-pointer transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
                                                    >
                                                        {verifyingReferral ? "..." : "Verify"}
                                                    </button>
                                                )}
                                            </div>
                                            {errors.referral && <p className="text-red-500 text-xs mt-1 font-semibold text-left">{errors.referral}</p>}
                                        </div>
                                    )}

                                    {/* Note */}
                                    <div className="text-[13px] leading-normal mt-1 bg-yellow-50/50 border border-yellow-100 p-2.5 rounded-lg">
                                        <span className="text-[#D1501A] font-bold">Note: </span>
                                        <span className="text-[#8C8C8C]">Once a programme center is selected and registration is completed, it cannot be changed.</span>
                                    </div>

                                    {/* Terms Checkbox */}
                                    <div className="flex flex-col gap-1 mt-2">
                                        <div className="flex items-center gap-2.5">
                                            <input
                                                type="checkbox" id="agreed" name="agreed"
                                                checked={form.agreed || false} onChange={handle}
                                                className="w-4 h-4 rounded border-[#D9D9D9] accent-[#D1501A] cursor-pointer"
                                            />
                                            <label htmlFor="agreed" className="text-xs text-[#541B08] cursor-pointer font-semibold">
                                                I agree to the <span className="text-[#D1501A] underline">terms & conditions</span> provided.
                                            </label>
                                        </div>
                                        {errors.agreed && <p className="text-red-500 text-xs font-semibold text-left">{errors.agreed}</p>}
                                    </div>
                                </>
                            )}

                            {step === 3 && (
                                <div className="flex flex-col gap-4 animate-fade-in">
                                    {sponsorCode && (
                                        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3.5 flex justify-between items-center">
                                            <div>
                                                <span className="block text-[10px] text-[#8C8C8C] font-bold uppercase">Sponsor Registered</span>
                                                <span className="text-emerald-700 text-base font-bold font-mono">{sponsorCode}</span>
                                            </div>
                                            <span className="text-[10px] text-emerald-700 bg-emerald-100/60 px-2 py-1 rounded-full font-bold uppercase">
                                                PENDING PAYMENT
                                            </span>
                                        </div>
                                    )}

                                    <div className="bg-[#FFF8F5] border border-[#FCDCCB] rounded-xl p-4">
                                        <h3 className="text-[#D1501A] font-bold text-xs mb-3 uppercase tracking-wider border-b border-[#FCDCCB] pb-1">
                                            Personal Information
                                        </h3>
                                        <div className="flex flex-col gap-2">
                                            <SummaryRow label="Full Name" value={form.fullName} />
                                            <SummaryRow label="Mobile Number" value={form.mobile} />
                                            {form.email && <SummaryRow label="Email Address" value={form.email} />}
                                            {form.gothram && <SummaryRow label="Gothram" value={form.gothram} />}
                                            <SummaryRow label="State" value={form.state} />
                                            <SummaryRow label="District" value={form.district} />
                                            <SummaryRow label="City" value={form.city} />
                                        </div>
                                    </div>

                                    <div className="bg-[#FFF8F5] border border-[#FCDCCB] rounded-xl p-4">
                                        <h3 className="text-[#D1501A] font-bold text-xs mb-3 uppercase tracking-wider border-b border-[#FCDCCB] pb-1">
                                            Order Details
                                        </h3>
                                        <div className="flex flex-col gap-2">
                                            <SummaryRow label="Programme Center" value={centerName} />
                                            <SummaryRow label="Package Name" value="Sponsor Coupon Package" />
                                            <SummaryRow label="Coupon Quantity" value={`${form.coupons} Coupons`} />
                                            <SummaryRow label="Payment Method" value="RAZORPAY" />
                                            <SummaryRow label="Source" value={form.source} />
                                            {form.referral && <SummaryRow label="Referred By" value={form.referral} />}
                                        </div>
                                    </div>

                                    <div className="bg-[#FFF3EE] border-2 border-[#D1501A] rounded-xl p-4 flex justify-between items-center my-1">
                                        <div>
                                            <span className="block text-[10px] text-[#8C8C8C] font-bold uppercase tracking-wider">Total Payable Amount</span>
                                            <span className="text-[#541B08] text-xl font-bold">₹{amount}</span>
                                        </div>
                                        <span className="text-[10px] text-[#D1501A] bg-[#FFF3EE] border border-[#D1501A] px-2.5 py-1 rounded-full font-bold uppercase">
                                            ₹105 per coupon
                                        </span>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Submit Errors */}
                        {errors.submit && (
                            <div className="flex gap-2 text-red-600 text-xs mt-4 font-semibold bg-red-50 border border-red-200 p-3 rounded-lg animate-pulse">
                                <AlertTriangle size={16} className="shrink-0" />
                                <div>{errors.submit}</div>
                            </div>
                        )}

                        {/* Footer Buttons */}
                        <div className={`flex gap-4 mt-6 ${step === 1 ? 'justify-stretch' : 'justify-between'}`}>
                            {step > 1 && (
                                <button
                                    disabled={isProcessing}
                                    onClick={() => setStep(step - 1)}
                                    onMouseEnter={() => setHoverBtn("back")}
                                    onMouseLeave={() => setHoverBtn("")}
                                    className={`border border-[#D1501A] text-[#D1501A] py-2.5 px-6 rounded-lg text-sm font-bold cursor-pointer flex items-center gap-2 transition-all duration-200 ${hoverBtn === "back" ? "bg-[#FFF3EE]" : "bg-white"} disabled:opacity-50 disabled:cursor-not-allowed`}
                                >
                                    <ArrowLeft size={14} />
                                    Back
                                </button>
                            )}
                            <button
                                disabled={isProcessing}
                                onClick={handleNext}
                                onMouseEnter={() => setHoverBtn("next")}
                                onMouseLeave={() => setHoverBtn("")}
                                className={`text-white border-none py-2.5 px-6 rounded-lg text-sm font-bold cursor-pointer flex items-center justify-center gap-2 transition-all duration-200 shadow-[0_4px_12px_rgba(209,80,26,0.2)] ${hoverBtn === "next" ? "bg-[#BE4513]" : "bg-[#D1501A]"} ${step === 1 ? "flex-1" : "flex-initial"} disabled:opacity-75 disabled:cursor-not-allowed`}
                            >
                                {step === 1 ? "Save & Continue" : step === 2 ? "Submit" : purchaseId ? "Retry Payment" : `Pay ₹${amount}`}
                                <ArrowRight size={16} />
                            </button>
                        </div>
                    </>
                )}
            </div>

            {/* Bottom Footer Login Link */}
            {step < 3 && (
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
            )}

            {/* Payment Successful Popup Modal Overlay */}
            {paymentSuccess && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
                    <div className="bg-white w-full max-w-[480px] rounded-2xl shadow-2xl p-6 sm:p-8 flex flex-col items-center relative overflow-hidden border border-[#F3E8E2]">

                        {/* Top Accent */}
                        <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-emerald-400 via-teal-500 to-emerald-500" />

                        {/* Animated Checkmark Circle */}
                        <div className="w-16 h-16 rounded-full bg-emerald-50 border-2 border-emerald-500/20 flex items-center justify-center mb-5 relative mt-2 animate-bounce">
                            <Check size={36} className="text-emerald-500 stroke-[3]" />
                            <div className="absolute inset-0 rounded-full border-2 border-emerald-400 animate-ping opacity-20" />
                        </div>

                        <h2 className="text-[#10B981] text-2xl font-bold mb-2">Payment Successful!</h2>
                        <p className="text-[#8C8C8C] text-xs sm:text-sm text-center mb-5 max-w-sm">
                            Your payment has been verified. Your sponsor account is now activated.
                        </p>

                        {/* Receipt Details */}
                        <div className="w-full bg-[#FFFBF9] border border-[#FCDCCB]/60 rounded-xl p-4 sm:p-5 mb-6 text-left relative">
                            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-3 h-6 bg-black/60 rounded-r-full -ml-1.5" />
                            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-6 bg-black/60 rounded-l-full -mr-1.5" />

                            <h3 className="text-[#D1501A] font-bold text-xs uppercase tracking-wider mb-3 border-b border-[#FCDCCB]/40 pb-2">
                                Transaction Receipt
                            </h3>

                            <div className="flex flex-col gap-2.5 text-xs sm:text-sm">
                                <div className="flex justify-between items-center">
                                    <span className="text-[#8C8C8C] font-medium">Sponsor Code</span>
                                    <span className="text-emerald-700 font-mono font-bold select-all bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded text-[11px] sm:text-xs">
                                        {paymentDetails?.sponsorCode || "Activated"}
                                    </span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-[#8C8C8C] font-medium">Payment ID</span>
                                    <span className="text-[#541B08] font-mono font-bold select-all bg-[#FDF0E9] px-2 py-0.5 rounded text-[11px] sm:text-xs">
                                        {paymentDetails?.paymentId || "Processing..."}
                                    </span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-[#8C8C8C] font-medium">Order ID</span>
                                    <span className="text-[#541B08] font-mono font-semibold text-[11px] sm:text-xs">
                                        {paymentDetails?.orderId || "Processing..."}
                                    </span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-[#8C8C8C] font-medium">Date & Time</span>
                                    <span className="text-[#541B08] font-semibold text-right">
                                        {paymentDetails?.date || new Date().toLocaleString()}
                                    </span>
                                </div>

                                <div className="border-t border-dashed border-[#FCDCCB] my-1" />

                                <div className="flex justify-between items-center">
                                    <span className="text-[#8C8C8C] font-medium">Programme Center</span>
                                    <span className="text-[#541B08] font-bold text-right">
                                        {paymentDetails?.center || "N/A"}
                                    </span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-[#8C8C8C] font-medium">Coupons Purchased</span>
                                    <span className="text-[#D1501A] font-extrabold">
                                        {paymentDetails?.coupons || 0} Coupons
                                    </span>
                                </div>
                                <div className="flex justify-between items-center pt-1">
                                    <span className="text-[#8C8C8C] font-semibold">Amount Paid</span>
                                    <span className="text-emerald-600 font-extrabold text-base sm:text-lg">
                                        ₹{paymentDetails?.amount || "0.00"}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Redirect button and countdown */}
                        <div className="w-full flex flex-col items-center gap-2.5 mb-2">
                            <button
                                onClick={() => {
                                    if (onLoginClick) onLoginClick();
                                    else navigate("/login");
                                }}
                                className="w-full text-white bg-gradient-to-r from-[#D1501A] to-[#E05E29] hover:from-[#BE4513] hover:to-[#D1501A] border-none py-3 px-6 rounded-xl text-sm font-bold cursor-pointer transition-all duration-200 shadow-md flex items-center justify-center gap-2"
                            >
                                Go to Login Page Now
                                <ArrowRight size={16} />
                            </button>

                            <div className="flex items-center gap-2 text-xs font-semibold text-[#8C8C8C] mt-2">
                                <span>Redirecting in <span className="text-[#D1501A] font-bold">{countdown}s</span></span>
                                <div className="flex gap-1">
                                    {[...Array(6)].map((_, i) => (
                                        <div
                                            key={i}
                                            className={`h-1.5 rounded-full transition-all duration-300 ${i < countdown ? 'w-3 bg-[#FCDCCB]' : 'w-1.5 bg-[#D1501A]'}`}
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}