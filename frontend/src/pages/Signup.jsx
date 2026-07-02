import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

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
        referral: ""
    });
    const [focused, setFocused] = useState("");
    const [hoverBtn, setHoverBtn] = useState("");
    // Calculate the total amount based on the number of coupons =={Number of coupons} * 105 ={Total Amount}
    const amount = form.coupons ? (Number(form.coupons) * 105).toFixed(2) : "0.00";
    const handle = (e) => { setForm({ ...form, [e.target.name]: e.target.value }); };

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
            if (!form.centre.trim()) {
                alert("Please select a Programme Center to proceed.");
                return;
            }
        }
        if (step === 3) {
            if (!form.coupons.trim()) {
                alert("Please fill out Number of coupons to proceed.");
                return;
            }
        }
        if (step < 3) setStep(step + 1);
    };
    const inputBase = {
        width: "100%",
        height: "50px",
        padding: "0 16px",
        borderRadius: "8px",
        border: "1px solid #D9D9D9",
        outline: "none",
        fontSize: "15px",
        fontWeight: "400",
        background: "#FFFFFF",
        boxSizing: "border-box",
        color: "#D1501A",
        fontFamily: "inherit",
        transition: "all 0.2s ease-in-out"
    };
    const getStyle = (name) => ({
        ...inputBase,
        borderColor: focused === name ? "#D1501A" : "#D9D9D9",
        boxShadow: focused === name ? "0 0 0 1px #D1501A" : "none"
    });
    const labelStyle = {
        display: "block",
        color: "#D1501A",
        fontSize: "14px",
        fontWeight: "600",
        textAlign: "left",
        marginBottom: "8px"
    };
    const titles = ["Personal Information", "Sponsorship Details", "Donation Details"];
    const subtitles = [
        "Please Enter your Basic Details to get started",
        "Please select the Location, State and District",
        "Choose how many meals you want to Sponsor"
    ];
    const StepBubble = ({ num, label }) => {
        const active = step === num;
        return (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", position: "relative", zIndex: 2, flex: 1 }}>
                <div style={{
                    width: "clamp(36px, 8vw, 44px)", height: "clamp(36px, 8vw, 44px)", borderRadius: "50%",
                    backgroundColor: active ? "#D1501A" : "#F8D7C4",
                    color: active ? "#FFF" : "#000",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontWeight: "bold", fontSize: "15px", marginBottom: "12px",
                    transition: "all 0.3s",
                    boxShadow: active ? "0px 4px 8px rgba(209, 80, 26, 0.2)" : "none"
                }}>{num}</div>
                <div style={{ color: active ? "#D1501A" : "#7D7D7D", fontSize: "clamp(11px, 2.5vw, 13px)", textAlign: "center", fontWeight: active ? "700" : "500", transition: "all 0.3s" }}>
                    {label}
                </div>
            </div>
        );
    };
    return (
        <div style={{ backgroundColor: "#F8D7C4", minHeight: "100vh", width: "100%", display: "flex", flexDirection: "column", alignItems: "center", padding: "clamp(20px, 5vw, 40px) 20px", boxSizing: "border-box", fontFamily: "'Inter', system-ui, -apple-system, sans-serif" }}>
            <div style={{ width: "100%", maxWidth: "700px", display: "flex", justifyContent: "flex-end", marginBottom: "16px" }}>
                <span style={{ color: "#7D7D7D", fontSize: "14px", fontWeight: "500" }}>
                    Already have an account?
                    <button
                        type="button"
                        onClick={() => {
                            if (onLoginClick) onLoginClick();
                            else navigate("/login");
                        }}
                        style={{ color: "#D1501A", textDecoration: "none", fontWeight: "700", marginLeft: "4px", background: "transparent", border: "none", padding: 0, cursor: "pointer" }}
                    >
                        Login
                    </button>
                </span>
            </div>
            <div style={{ backgroundColor: "#fff", width: "100%", maxWidth: "700px", borderRadius: "16px", padding: "clamp(24px, 5vw, 40px)", boxSizing: "border-box", boxShadow: "0px 10px 30px rgba(0,0,0,0.1)", textAlign: "left", }}>
                <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "40px", position: "relative" }}>
                    {/* =====================Connecting Line ==============================*/}
                    <div style={{ position: "absolute", top: "clamp(18px, 4vw, 22px)", left: "15%", right: "15%", height: "2px", backgroundColor: "#F8D7C4", zIndex: 1 }} />
                    <StepBubble num={1} label="Personal Information" />
                    <StepBubble num={2} label="Sponsorship Details" />
                    <StepBubble num={3} label="Donation Details" />
                </div>
                <div style={{ color: "#D1501A", fontSize: "14px", fontWeight: "700", marginBottom: "8px" }}>Step {step} of 3</div>
                <h2 style={{ color: "#541B08", fontSize: "clamp(22px, 4vw, 32px)", margin: "0 0 10px 0", fontWeight: "700", letterSpacing: "-0.5px" }}>{titles[step - 1]}</h2>
                <p style={{ color: "#7D7D7D", fontSize: "clamp(14px, 3vw, 16px)", margin: "0 0 32px 0", fontWeight: "500" }}>{subtitles[step - 1]}</p>
                <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
                    {step === 1 && (
                        <>
                            {/* =============================Personal Information Fields======================== */}
                            <div>
                                <label style={labelStyle}>Full Name <span style={{ color: '#D1501A' }}>*</span></label>
                                <input
                                    type="text" name="fullName" placeholder="Enter your Full Name"
                                    style={getStyle("fullName")} value={form.fullName} onChange={handle}
                                    onFocus={() => setFocused("fullName")} onBlur={() => setFocused("")} required
                                />
                            </div>
                            <div>
                                <label style={labelStyle}>Mobile Number <span style={{ color: '#D1501A' }}>*</span></label>
                                <input
                                    type="tel" name="mobile" placeholder="Enter your Mobile Number" maxLength="10" pattern="[6-9][0-9]{9}"
                                    style={getStyle("mobile")} value={form.mobile} onChange={handle}
                                    onFocus={() => setFocused("mobile")} onBlur={() => setFocused("")} required
                                />
                            </div>
                            <div>
                                <label style={labelStyle}>City</label>
                                <input
                                    type="text" name="city" placeholder="Enter your City"
                                    style={getStyle("city")} value={form.city} onChange={handle}
                                    onFocus={() => setFocused("city")} onBlur={() => setFocused("")}
                                />
                            </div>
                        </>
                    )}
                    {step === 2 && (
                        <>
                            {/* =============================Address Information Fields======================== */}
                            <div>
                                <label style={labelStyle}>State</label>
                                <input
                                    type="text" name="state" placeholder="Enter your State"
                                    style={getStyle("state")} value={form.state} onChange={handle}
                                    onFocus={() => setFocused("state")} onBlur={() => setFocused("")}
                                />
                            </div>
                            <div>
                                <label style={labelStyle}>District</label>
                                <input
                                    type="text" name="district" placeholder="Enter your District"
                                    style={getStyle("district")} value={form.district} onChange={handle}
                                    onFocus={() => setFocused("district")} onBlur={() => setFocused("")}
                                />
                            </div>
                            <div>
                                {/* ======================select programme center================= */}
                                <label style={labelStyle}>Programme Center <span style={{ color: '#D1501A' }}>*</span></label>
                                <div style={{ position: "relative" }}>
                                    <select
                                        name="centre" style={{ ...getStyle("centre"), appearance: "none", cursor: "pointer", color: form.centre ? "#333" : "#757575" }}
                                        value={form.centre} onChange={handle}
                                        onFocus={() => setFocused("centre")} onBlur={() => setFocused("")} required
                                    >
                                        <option value="" disabled>Select Programme Center</option>
                                        <option value="Center A">Center A</option>
                                        <option value="Center B">Center B</option>
                                        <option value="Center C">Center C</option>
                                    </select>
                                    <span style={{ position: "absolute", right: "16px", top: "20px", pointerEvents: "none" }}>
                                        <svg width="12" height="7" viewBox="0 0 14 8" fill="none" stroke="#757575" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 1L7 7L13 1" /></svg>
                                    </span>
                                </div>
                            </div>
                        </>
                    )}
                    {/* =============================Coupon Information Fields======================== */}
                    {step === 3 && (
                        <>
                            <div>
                                <label style={labelStyle}>Number of coupons ( 1 coupon = ₹ 105 ) <span style={{ color: '#D1501A' }}>*</span></label>
                                <input
                                    type="text" name="coupons" placeholder="Enter Number of coupons"
                                    style={getStyle("coupons")} value={form.coupons} onChange={handle}
                                    onFocus={() => setFocused("coupons")} onBlur={() => setFocused("")} required
                                />
                            </div>
                            <div>
                                <label style={labelStyle}>Total Amount</label>
                                <input
                                    type="text" readOnly placeholder="0.00"
                                    style={{ ...getStyle("amount"), backgroundColor: "#FAFAFA", color: "#333" }} value={amount}
                                    onFocus={() => setFocused("amount")} onBlur={() => setFocused("")}
                                />
                            </div>
                            <div>
                                <label style={labelStyle}>Referral Number</label>
                                <input
                                    type="text" name="referral" placeholder="Enter Referral Number"
                                    style={getStyle("referral")} value={form.referral} onChange={handle}
                                    onFocus={() => setFocused("referral")} onBlur={() => setFocused("")}
                                />
                            </div>
                        </>
                    )}
                </div>
                <div style={{ display: "flex", justifyContent: step === 1 ? "flex-end" : "space-between", marginTop: "40px" }}>
                    {step > 1 && (
                        <button
                            onClick={() => setStep(step - 1)}
                            onMouseEnter={() => setHoverBtn("back")}
                            onMouseLeave={() => setHoverBtn("")}
                            style={{
                                backgroundColor: hoverBtn === "back" ? "#FFF3EE" : "#FFF", color: "#D1501A", border: "1px solid #D1501A",
                                padding: "12px 28px", borderRadius: "8px", fontSize: "15px", fontWeight: "700",
                                cursor: "pointer", display: "flex", alignItems: "center", gap: "8px",
                                transition: "all 0.2s"
                            }}
                        >
                            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 7H3M7 3L3 7L7 11" /></svg>
                            Back
                        </button>
                    )}
                    <button
                        onClick={handleNext}
                        onMouseEnter={() => setHoverBtn("next")}
                        onMouseLeave={() => setHoverBtn("")}
                        style={{
                            backgroundColor: hoverBtn === "next" ? "#BE4513" : "#D1501A", color: "#FFF", border: "none",
                            padding: "12px 28px", borderRadius: "8px", fontSize: "15px", fontWeight: "700",
                            cursor: "pointer", display: "flex", alignItems: "center", gap: "8px",
                            transition: "all 0.2s",
                            boxShadow: "0 4px 12px rgba(209, 80, 26, 0.2)"
                        }}
                    >
                        {step < 3 ? "Next" : "Pay Amount"}
                        {step < 3 && <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 7H11M7 3L11 7L7 11" /></svg>}
                    </button>
                </div>
            </div>
        </div>
    );
}