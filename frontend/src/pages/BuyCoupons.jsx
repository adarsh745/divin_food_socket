import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { createPurchase, verifyPayment } from "../services/paymentService";
import {
  Building2,
  Wallet,
  RefreshCw,
  ArrowRight,
  ShieldCheck,
  ChevronDown,
  Check,
  AlertTriangle,
  Loader2
} from "lucide-react";

// Mock values for fallback if API fails
const MOCK_ALLOCATION = {
  couponPrice: 105,
  foodBankPercentage: 75,
  walletPercentage: 25,
};

export default function BuyCoupons() {
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(2);

  // API states
  const [allocationData, setAllocationData] = useState({
    couponPrice: 105,
    foodBankPercentage: 75,
    walletPercentage: 25,
  });

  const [calculatedData, setCalculatedData] = useState({
    foodBankCoupons: 15,
    walletCoupons: 5,
    subtotal: 2100,
    tax: 0,
    grandTotal: 2100,
  });

  // Loading and error states
  const [isGetLoading, setIsGetLoading] = useState(false);
  const [isBuyCouponsLoading, setIsBuyCouponsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [getError, setGetError] = useState(null);
  const [buyCouponsError, setBuyCouponsError] = useState(null);
  const [submitError, setSubmitError] = useState(null);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Special occasion states
  const [isSpecialOccasion, setIsSpecialOccasion] = useState(true);
  const [occasionType, setOccasionType] = useState("Festival");
  const [occasionDate, setOccasionDate] = useState("2025-08-15");

  // Fetch allocation data on page load
  useEffect(() => {
    const fetchAllocation = async () => {
      setIsGetLoading(true);
      setGetError(null);
      try {
        const response = await axios.get(ALLOCATION_SUMMARY_ENDPOINT);
        if (response.data) {
          const data = response.data;
          setAllocationData(data);
          // Set initial calculations based on default quantity (20)
          const fbPct = data.foodBankPercentage ?? MOCK_ALLOCATION.foodBankPercentage;
          const price = data.couponPrice ?? MOCK_ALLOCATION.couponPrice;

          const fb = Math.round(20 * (fbPct / 100));
          setCalculatedData({
            foodBankCoupons: data.foodBankCoupons ?? fb,
            walletCoupons: data.walletCoupons ?? (20 - fb),
            subtotal: 20 * price,
            tax: 0,
            grandTotal: 20 * price,
          });
        }
      } catch {
        setGetError("Failed to fetch initial allocation data. Using mock configuration.");

        // Initialize with default fallback values
        const fb = Math.round(20 * (MOCK_ALLOCATION.foodBankPercentage / 100));
        setCalculatedData({
          foodBankCoupons: fb,
          walletCoupons: 20 - fb,
          subtotal: 20 * MOCK_ALLOCATION.couponPrice,
          tax: 0,
          grandTotal: 20 * MOCK_ALLOCATION.couponPrice,
        });
      } finally {
        setIsGetLoading(false);
      }
    };

    fetchAllocation();
  }, []);

  // Handler to update quantity and call POST API
  const updateQuantity = async (newQty) => {
    setQuantity(newQty);
    setIsBuyCouponsLoading(true);
    setBuyCouponsError(null);

    try {
      const _authUser = JSON.parse(localStorage.getItem("user") || localStorage.getItem("auth_user") || "null");
      const response = await axios.post(BUY_COUPONS_ENDPOINT, {
        sponsor_id: _authUser?.id ?? "2d7f6d55-1111-4444-8888-123456789abc",
        coupon_price: allocationData.couponPrice ?? MOCK_ALLOCATION.couponPrice,
        quantity: Number(newQty),
        purchase_type: isSpecialOccasion ? "special" : "normal",
        occasion: isSpecialOccasion ? occasionType : null,
        food_bank_percentage: allocationData.foodBankPercentage ?? MOCK_ALLOCATION.foodBankPercentage,
        wallet_percentage: allocationData.walletPercentage ?? MOCK_ALLOCATION.walletPercentage,
      });
      if (response.data) {
        const { foodBankCoupons, walletCoupons, subtotal, tax, grandTotal } = response.data;
        const fbPct = allocationData.foodBankPercentage ?? MOCK_ALLOCATION.foodBankPercentage;
        const price = allocationData.couponPrice ?? MOCK_ALLOCATION.couponPrice;

        setCalculatedData({
          foodBankCoupons: foodBankCoupons ?? Math.round(newQty * (fbPct / 100)),
          walletCoupons: walletCoupons ?? (newQty - Math.round(newQty * (fbPct / 100))),
          subtotal: subtotal ?? (newQty * price),
          tax: tax ?? 0,
          grandTotal: grandTotal ?? (newQty * price),
        });
      }
    } catch {
      setBuyCouponsError("API calculation failed. Using local calculation fallback.");

      const fbPct = allocationData.foodBankPercentage ?? MOCK_ALLOCATION.foodBankPercentage;
      const price = allocationData.couponPrice ?? MOCK_ALLOCATION.couponPrice;
      const fb = Math.round(newQty * (fbPct / 100));

      setCalculatedData({
        foodBankCoupons: fb,
        walletCoupons: newQty - fb,
        subtotal: newQty * price,
        tax: 0,
        grandTotal: newQty * price,
      });
    } finally {
      setIsBuyCouponsLoading(false);
    }
  };

  const handleDecrement = () => {
    if (quantity > 1) {
      updateQuantity(quantity - 1);
    }
  };

  const handleIncrement = () => {
    updateQuantity(quantity + 1);
  };

  const handleQuantityInputChange = (e) => {
    const val = e.target.value;
    if (val === "") {
      setQuantity("");
      return;
    }
    const parsed = parseInt(val, 10);
    if (!isNaN(parsed) && parsed >= 1) {
      updateQuantity(parsed);
    }
  };

  const handleQuantityInputBlur = () => {
    if (quantity === "" || quantity < 1) {
      updateQuantity(1);
    }
  };
  // Handler for Proceed to Pay (Razorpay Integration)
  const handleBuyCoupons = async () => {
    setIsSubmitting(true);
    setSubmitError(null);
    setSubmitSuccess(false);

    try {
      const authUser = JSON.parse(localStorage.getItem("user") || localStorage.getItem("auth_user") || "null");
      const sponsorId = authUser?.id;

      if (!sponsorId) {
        throw new Error("Sponsor not found. Please log in.");
      }

      const amount = quantity * (allocationData.couponPrice ?? MOCK_ALLOCATION.couponPrice);
      const occasionToSave = isSpecialOccasion ? occasionType : null;
      const dateToSave = isSpecialOccasion ? occasionDate : null;

      // 1. Create Purchase Order in Backend
      const purchase = await createPurchase(
        sponsorId,
        amount,
        quantity,
        "RAZORPAY",
        occasionToSave,
        dateToSave
      );

      console.log("Backend Purchase Order details:", purchase);

      // 2. Open Razorpay Checkout modal
      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: Math.round(Number(purchase.amount) * 100), // paise
        currency: "INR",
        order_id: purchase.order_id,
        name: "Divine Food",
        description: `Sponsorship of ${purchase.quantity} Coupons`,
        handler: async function (response) {
          setIsSubmitting(true);
          try {
            // 3. Send Payment details to Backend for verification
            const verifyRes = await verifyPayment({
              purchase_id: purchase.id,
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            });

            console.log("Verification Success Response:", verifyRes);
            setSubmitSuccess(true);

            // Redirect after 2 seconds
            setTimeout(() => {
              navigate("/sponsor-dashboard");
            }, 2000);

          } catch (err) {
            console.error("Payment Verification Failed:", err);
            const msg = err.response?.data?.detail || err.message;
            setSubmitError(`Verification failed: ${msg}`);
          } finally {
            setIsSubmitting(false);
          }
        },
        prefill: {
          name: authUser?.name || "Sponsor",
          email: authUser?.mail || "",
          contact: authUser?.phone_name || "",
        },
        theme: {
          color: "#D1501A",
        },
        modal: {
          ondismiss: function () {
            setIsSubmitting(false);
          }
        }
      };

      const rzp = new window.Razorpay(options);
      rzp.on("payment.failed", function (response) {
        console.error("Razorpay Payment failed:", response.error);
        setSubmitError(`Payment failed: ${response.error?.description || "Gateway error"}`);
        setIsSubmitting(false);
      });
      rzp.open();

    } catch (error) {
      console.error("Purchase error:", error);
      const msg = error.response?.data?.detail || error.message;
      setSubmitError(msg);
      setIsSubmitting(false);
    }
  };

  const handleProceedToPay = handleBuyCoupons;

  const handleCancel = () => {
    setQuantity(2);
    setIsSpecialOccasion(true);
    setOccasionType("Festival");
    setOccasionDate("2025-08-15");
    setGetError(null);
    setBuyCouponsError(null);
    setSubmitError(null);

    const fb = Math.round(2 * (allocationData.foodBankPercentage / 100));
    setCalculatedData({
      foodBankCoupons: fb,
      walletCoupons: 2 - fb,
      subtotal: 2 * allocationData.couponPrice,
      tax: 0,
      grandTotal: 2 * allocationData.couponPrice,
    });
  };

  // Pulse skeleton helper
  const Skeleton = ({ className }) => (
    <div className={`animate-pulse bg-gray-200 rounded ${className}`} />
  );

  return (
    <div className="w-full min-h-full bg-[#FAF4EE] -m-6 p-6 sm:p-8 box-border flex flex-col overflow-x-hidden">

      {/* Notifications and Alerts */}
      {getError && (
        <div className="mb-6 p-4 bg-amber-50 border border-amber-200 text-amber-800 rounded-xl flex items-center justify-between gap-3 text-sm shadow-sm animate-fade-in">
          <div className="flex items-center gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
            <span><strong className="font-semibold">Demo Notice:</strong> {getError}</span>
          </div>
          <button onClick={() => setGetError(null)} className="text-amber-500 hover:text-amber-700 font-semibold cursor-pointer text-xs">Dismiss</button>
        </div>
      )}

      {buyCouponsError && (
        <div className="mb-6 p-4 bg-amber-50 border border-amber-200 text-amber-800 rounded-xl flex items-center justify-between gap-3 text-sm shadow-sm animate-fade-in">
          <div className="flex items-center gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
            <span><strong className="font-semibold">Update Notice:</strong> {buyCouponsError}</span>
          </div>
          <button onClick={() => setBuyCouponsError(null)} className="text-amber-500 hover:text-amber-700 font-semibold cursor-pointer text-xs">Dismiss</button>
        </div>
      )}

      {submitError && (
        <div className="mb-6 p-4 bg-amber-50 border border-amber-200 text-amber-800 rounded-xl flex items-center justify-between gap-3 text-sm shadow-sm animate-fade-in">
          <div className="flex items-center gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
            <span><strong className="font-semibold">Checkout Warning:</strong> {submitError}</span>
          </div>
          <button onClick={() => setSubmitError(null)} className="text-amber-500 hover:text-amber-700 font-semibold cursor-pointer text-xs">Dismiss</button>
        </div>
      )}

      {submitSuccess && (
        <div className="fixed bottom-6 right-6 bg-emerald-600 text-white px-6 py-4 rounded-xl shadow-lg flex items-center gap-3 z-50 animate-bounce">
          <div className="bg-white/20 rounded-full p-1">
            <Check className="w-5 h-5 text-white" />
          </div>
          <div>
            <h4 className="font-bold text-sm">Redirecting to Payment Gateway</h4>
            <p className="text-xs text-white/80">Connecting to Razorpay secure gateway...</p>
          </div>
        </div>
      )}

      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[#D55A0A]">
          Buy Coupons
        </h1>
        <p className="text-gray-500 text-sm mt-1.5 leading-relaxed">
          Purchase Coupons to contribute towards food support and make a differnce.
        </p>
        <div className="mt-3.5 h-[3.5px] w-20 bg-[#D55A0A] rounded-full" />
      </div>

      {/* Main Card (Section 1) */}
      <div className="bg-white rounded-xl shadow-sm border border-[#E5E7EB] p-4 sm:p-8 w-full mb-6">
        <h2 className="mb-6 text-center md:text-left text-xl sm:text-2xl lg:text-[28px] font-semibold leading-tight text-[#D55A0A]">
          Select Number of Coupons
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-4 items-center mt-1">
          {/* Unit Price */}
          <div className="md:col-span-4 flex flex-col items-center md:items-start text-center md:text-left">
            <span className="mt-1 text-1xl sm:text-2xl lg:text-[22px] text-semibold leading-none text-gray-700 text-center md:text-left">Unit Price (per coupon)</span>
            {isGetLoading ? (
              <Skeleton className="mt-1 h-9 w-20" />
            ) : (
              <span className="mt-1 text-2xl sm:text-3xl lg:text-[36px] font-semibold leading-none text-[#D55A0A]">
                ₹{allocationData.couponPrice}
              </span>
            )}
            <span className="text-xs text-gray-400 mt-1.5 font-medium text-center md:text-left">
              (Configurable by Super Admin)
            </span>
          </div>

          {/* Number of Coupons / Quantity Selector */}
          <div className="md:col-span-4 flex flex-col items-center text-center">
            <span className="text-sm text-gray-700 font-semibold mb-2 text-center block">Number of Coupons</span>
            <div className="flex items-center border border-gray-200 rounded-lg bg-white overflow-hidden shadow-sm h-12 w-44">
              <button
                type="button"
                onClick={handleDecrement}
                disabled={isBuyCouponsLoading || quantity <= 1}
                className="w-12 h-full flex items-center justify-center text-gray-400 hover:text-gray-700 hover:bg-gray-50 active:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed border-r border-gray-200 transition-colors font-bold text-xl cursor-pointer select-none"
              >
                -
              </button>
              <input
                type="text"
                pattern="[0-9]*"
                value={quantity}
                onChange={handleQuantityInputChange}
                onBlur={handleQuantityInputBlur}
                disabled={isBuyCouponsLoading}
                className="flex-1 text-center font-bold text-lg text-[#D55A0A] bg-white outline-none w-12"
              />
              <button
                type="button"
                onClick={handleIncrement}
                disabled={isBuyCouponsLoading}
                className="w-12 h-full flex items-center justify-center text-gray-400 hover:text-gray-700 hover:bg-gray-50 active:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed border-l border-gray-200 transition-colors font-bold text-xl cursor-pointer select-none"
              >
                +
              </button>
            </div>
            <span className="text-xs text-gray-400 mt-2 font-medium">No limit on quantity</span>
          </div>

          {/* Displays */}
          <div className="md:col-span-4 flex flex-col items-center justify-center text-center md:border-l md:border-gray-200 h-full py-2">
            <span className="text-sm text-gray-700 font-semibold mb-2 text-center block">Total Coupons Selected</span>
            <div className="text-2xl font-semibold text-[#D55A0A] mt-1 text-center flex items-center justify-center gap-2">
              {quantity || 0}
              {isBuyCouponsLoading && <Loader2 className="w-5 h-5 animate-spin text-gray-400" />}
            </div>

            <span className="text-sm text-gray-700 font-medium mt-4 text-center">Total Amount</span>
            <div className="text-3xl font-semibold text-[#D55A0A] mt-1 text-center">
              ₹{calculatedData.grandTotal.toLocaleString()}
            </div>
          </div>
        </div>
      </div>

      {/* Special Occasion Card (Section 2) */}
      <div className="bg-white rounded-xl shadow-sm border border-[#E5E7EB] p-6 sm:p-8 w-full mb-6">
        <h2 className="mb-6 text-left md:text-left text-xl sm:text-2xl lg:text-[28px] font-semibold leading-tight text-[#D55A0A]">
          Special Occasion
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Custom Styled Checkbox */}
          <div className="lg:col-span-6">
            <label className="flex items-start gap-3.5 cursor-pointer select-none">
              <div className="relative flex items-center mt-1">
                <input
                  type="checkbox"
                  checked={isSpecialOccasion}
                  onChange={(e) => setIsSpecialOccasion(e.target.checked)}
                  className="sr-only"
                />
                <div className={`w-6 h-6 rounded-md border flex items-center justify-center transition-all ${isSpecialOccasion
                  ? "bg-[#D55A0A] border-[#D55A0A] text-white shadow-sm shadow-[#D55A0A]/20"
                  : "bg-white border-gray-300 text-transparent hover:border-gray-400"
                  }`}>
                  <svg className="w-4 h-4 stroke-[3px]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              </div>
              <div className="flex-1">
                <span className="block font-semibold text-[#4B1E10] text-[15px] sm:text-base leading-tight">
                  Purchase as Special Occasion Coupon
                </span>
                <span className="block text-xs sm:text-sm text-gray-400 mt-1">
                  Mark this purchase for a special occasion, festival event or campaign.
                </span>
              </div>
            </label>
          </div>

          {/* Select type and Date Picker */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
            {/* Occasion Type Dropdown */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">
                Occasion Type
              </label>
              <div className="relative">
                <select
                  value={occasionType}
                  onChange={(e) => setOccasionType(e.target.value)}
                  disabled={!isSpecialOccasion}
                  className={`w-full h-12 px-4 border rounded-lg text-sm bg-white outline-none transition-all appearance-none ${isSpecialOccasion
                    ? "border-gray-200 text-gray-500 font-semibold focus:border-[#D55A0A]"
                    : "border-gray-100 text-gray-400 bg-gray-50 cursor-not-allowed"
                    }`}
                >
                  <option value="Festival">Festival</option>
                  <option value="Birthday">Birthday</option>
                  <option value="Anniversary">Anniversary</option>
                  <option value="Memorial">Memorial</option>
                  <option value="Campaign">Campaign</option>
                  <option value="Other">Other</option>
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>
            </div>

            {/* Occasion Date Picker */}
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">
                Occasion Date
              </label>
              <div className="relative">
                <input
                  type="date"
                  value={occasionDate}
                  onChange={(e) => setOccasionDate(e.target.value)}
                  disabled={!isSpecialOccasion}
                  className={`w-full h-12 px-4 border rounded-lg text-sm bg-white outline-none transition-all ${isSpecialOccasion
                    ? "border-gray-200 text-gray-500 font-semibold focus:border-[#D55A0A]"
                    : "border-gray-100 text-gray-400 bg-gray-50 cursor-not-allowed"
                    }`}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Note box */}
        <div className="bg-[#FFF3EB] border border-gray-400 rounded-xl p-4 sm:p-5 mt-6 flex items-start gap-3">
          <div className="text-sm text-[#4B1E10] leading-relaxed">
            You can manage and schedule this coupon from the <span className="font-bold text-[#D55A0A]">Special Occasion</span> Coupons section after purchase.
          </div>
        </div>
      </div>

      {/* Two Column Layout (Section 3 + Right Summary Card) */}
      {/* Two Column Layout */}
      {/* Section 3 */}
      <div className="flex flex-col lg:flex-row gap-6 mb-6 ">

        {/* ================= Allocation Summary ================= */}
        <div className="bg-white rounded-xl border border-[#E5E7EB] shadow-sm p-6 flex-[3]">

          <h2 className="text-xl font-bold text-[#D55A0A] mb-6">
            Allocation Summary
          </h2>

          <div className="rounded-xl border border-[#FFE0CC] bg-[#FFF5EF] overflow-hidden">

            <div className="relative flex items-center justify-between px-4 sm:px-6 py-8">

              {/* Food Bank */}
              {/* Food Bank */}
              <div className="flex flex-1 justify-center">
                <div className="flex flex-col sm:flex-row items-center sm:items-center gap-3 text-center sm:text-left">

                  {/* Icon */}
                  <Building2
                    size={38}
                    className="text-[#D55A0A] flex-shrink-0"
                  />

                  {/* Text */}
                  <div className="flex flex-col items-center sm:items-start">

                    <div className="flex items-end justify-center sm:justify-start gap-1">
                      {isGetLoading ? (
                        <Skeleton className="h-8 w-14" />
                      ) : (
                        <span className="text-2xl sm:text-3xl font-semibold text-[#D55A0A]">
                          {allocationData.foodBankPercentage}75%
                        </span>
                      )}


                    </div>
                    <span className="text-xs text-gray-800 text-bold mb-1">
                      Allocated to
                    </span>
                    <h4 className="font-bold text-[#D55A0A] text-base text-xs">
                      Food Bank
                    </h4>

                    <div className="text-xs text-gray-700 mt-1 font-semibold">
                      {isGetLoading || isBuyCouponsLoading ? (
                        <Skeleton className="h-4 w-16" />
                      ) : (
                        `${calculatedData.foodBankCoupons} Coupons`
                      )}
                    </div>

                  </div>

                </div>
              </div>

              {/* Divider */}
              <div className="absolute left-1/2 top-8 bottom-8 w-px bg-gray-300" />

              {/* Center Icon */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white border border-[#FFD9C2] rounded-full w-6 h-6 p-1 flex items-center justify-center shadow-sm">

                <RefreshCw

                  sm-size={0.1}
                  lg-size={15}
                  className="text-[black]"
                />

              </div>

              {/* Wallet */}
              {/* Wallet */}
              {/* Wallet */}
              <div className="flex flex-1 justify-center sm:justify-end">
                <div className="flex flex-col sm:flex-row-reverse items-center gap-3 text-center sm:text-right">

                  {/* Icon */}
                  <Wallet
                    size={38}
                    className="text-[#D55A0A] flex-shrink-0"
                  />

                  {/* Text */}
                  <div className="flex flex-col items-center sm:items-end">

                    <div className="flex items-end justify-center sm:justify-end gap-1">
                      {isGetLoading ? (
                        <Skeleton className="h-8 w-14" />
                      ) : (
                        <span className="text-2xl sm:text-3xl font-semibold text-gray-700">
                          {allocationData.walletPercentage}25%
                        </span>
                      )}
                    </div>

                    <span className="text-xs text-[#D55A0A] font-semibold mb-1">
                      Added to
                    </span>

                    <h4 className="font-bold text-gray-700] text-base text-xs">
                      Sponsor Wallet
                    </h4>

                    <div className="text-xs text-[#D55A0A] mt-1 font-semibold">
                      {isGetLoading || isBuyCouponsLoading ? (
                        <Skeleton className="h-4 w-16" />
                      ) : (
                        `${calculatedData.walletCoupons} Coupons`
                      )}
                    </div>

                  </div>

                </div>
              </div>

            </div>


          </div>
          {/* Bottom Note - Outside Allocation Container */}
          <div className="mt-5 text-center bg-[#FFF3EB] border border-gray-400 rounded-xl p-4 sm:p-5">
            <p className="text-xs sm:text-sm text-[#D55A0A] leading-relaxed font-medium max-w-xl mx-auto">
              Coupons in your Sponsor Wallet can be transferred directly to
              Beneficiaries or Facility Centers.
            </p>
          </div>


        </div>

        {/* ================= Invoice Card ================= */}

        <div className="bg-white rounded-xl border border-[#E5E7EB] shadow-sm p-6 flex-[2]">

          <h2 className="text-xl font-bold text-[#D55A0A] mb-6">
            Allocation Summary
          </h2>

          <div className="space-y-5">

            <div className="flex justify-between">
              <span className="text-gray-700 font-semibold">
                Coupon Price (per coupon)
              </span>

              {isGetLoading ? (
                <Skeleton className="h-5 w-12" />
              ) : (
                <span className="font-semibold text-gray-700">
                  ₹105{allocationData.couponPrice}
                </span>
              )}
            </div>

            <div className="flex justify-between">
              <span className="text-gray-700 font-semibold">
                Quantity
              </span>

              <span className="font-bold text-gray-700">
                {quantity}
              </span>
            </div>

            <hr className="border-dashed border-gray-500" />

            <div className="flex justify-between">
              <span className="text-gray-700 font-semibold">
                Subtotal
              </span>

              <span className="font-bold text-gray-700">
                ₹{calculatedData.subtotal.toLocaleString()}
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-700 font-semibold">
                Tax (0%)
              </span>

              <span className="font-bold text-[gray-700]">
                ₹0
              </span>
            </div>

            <hr className="border-dashed border-gray-500" />

            <div className="flex justify-between items-center pt-2">

              <span className="font-bold text-semibold text-gray-700">
                Grand Total
              </span>

              <span className="text-1xl font-semibold text-gray-700">
                ₹{calculatedData.grandTotal.toLocaleString()}
              </span>

            </div>

          </div>

        </div>

      </div>

      {/* Bottom Payment Bar */}
      <div className="bg-white rounded-xl shadow-sm border border-[#E5E7EB] p-4 sm:p-6 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Security message */}
        <div className="flex items-center gap-3.5 max-w-xl">
          <div className="w-10 h-10 rounded-full bg-[#FFF3EB] border border-[#FFE0CC] flex items-center justify-center text-[#D55A0A] shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-gray-500 font-medium leading-relaxed">
              All Payments are secure and encrypted. you will be redirected to Razopay secure gateway to complete the payment.
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 w-full md:w-auto">

          <button
            type="button"
            onClick={handleCancel}
            disabled={isSubmitting}
            className="w-full sm:w-auto min-w-[140px] lg:min-w-[170px] px-5 sm:px-6 lg:px-8 py-3 sm:py-3.5 text-sm sm:text-base font-semibold border border-gray-200 rounded-lg bg-white text-gray-600 hover:bg-gray-50 transition-colors disabled:opacity-50 cursor-pointer select-none"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleBuyCoupons}
            disabled={isSubmitting || quantity < 1}
            className="w-full sm:w-auto min-w-[180px] lg:min-w-[220px] px-5 sm:px-6 lg:px-8 py-3 sm:py-3.5 bg-[#D55A0A] hover:bg-[#B34A08] disabled:bg-gray-300 disabled:cursor-not-allowed text-white rounded-lg text-sm sm:text-base font-semibold transition-all flex items-center justify-center gap-2 shadow-md shadow-[#D55A0A]/10 cursor-pointer select-none"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 sm:w-5 sm:h-5 animate-spin" />
                Processing...
              </>
            ) : (
              <>
                Proceed to Pay
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
              </>
            )}
          </button>

        </div>
      </div>

    </div>
  );
}
