import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Trash2, X, Info, ChevronDown, CheckCircle, AlertTriangle } from "lucide-react";

export default function DeleteAccount() {
  const navigate = useNavigate();

  // Form State
  const [mobileNumber, setMobileNumber] = useState("");
  const [reason, setReason] = useState("");
  const [password, setPassword] = useState("");
  const [confirmText, setConfirmText] = useState("");
  const [isUnderstood, setIsUnderstood] = useState(false);

  // UI state for flow simulation
  const [errors, setErrors] = useState({});
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const reasons = [
    "I no longer need this service",
    "I have privacy concerns",
    "System is too complex/hard to use",
    "I am creating a new/different account",
    "High frequency of notifications",
    "Other (please specify below)",
  ];

  // Simple validation
  const validateForm = () => {
    const newErrors = {};
    if (!mobileNumber.trim()) {
      newErrors.mobileNumber = "Mobile number is required";
    } else if (!/^\d{8,15}$/.test(mobileNumber.replace(/\s+/g, ""))) {
      newErrors.mobileNumber = "Please enter a valid mobile number";
    }
    
    if (!reason) {
      newErrors.reason = "Please select a reason for deletion";
    }

    if (!password) {
      newErrors.password = "Current password is required";
    }

    if (confirmText !== "DELETE") {
      newErrors.confirmText = "You must type DELETE to confirm";
    }

    if (!isUnderstood) {
      newErrors.isUnderstood = "You must agree to the terms below";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleDelete = (e) => {
    e.preventDefault();
    if (validateForm()) {
      setIsDeleting(true);
      // Simulate API call
      setTimeout(() => {
        setIsDeleting(false);
        setShowSuccessModal(true);
      }, 1500);
    }
  };

  const handleCancel = () => {
    // Navigate back to dashboard or home
    navigate("/admin-dashboard");
  };

  const isFormValid = mobileNumber && reason && password && confirmText === "DELETE" && isUnderstood;

  return (
    <div className="w-full min-h-full bg-[#FAF0E6] px-4 sm:px-8 py-4 sm:py-7 box-border transition-all duration-300">
      
      {/* ── Page Header ── */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between mb-6 sm:mb-8 gap-2 sm:gap-0">
        <div>
          <h1 className="m-0 text-[24px] sm:text-[28px] font-bold text-[#691E0B] leading-tight">
            Delete Account
          </h1>
          <div className="mt-2 h-1 w-20 rounded-full bg-[#D35219]" />
        </div>
        <div className="text-[14px] pt-1">
          <span 
            onClick={() => navigate("/admin-dashboard")} 
            className="text-[#D35219] hover:underline font-semibold cursor-pointer transition-colors"
          >
            Home
          </span>
          <span className="text-gray-500 font-normal"> / Delete Account</span>
        </div>
      </div>

      {/* Warning Subtitle */}
      <div className="mb-6">
        <p className="text-[#D35219] font-medium text-[15px] sm:text-[16px] leading-relaxed">
          You are about to permanently delete your account. This action cannot be undone.
        </p>
      </div>

      {/* ── White Card Form Container ── */}
      <div className="bg-white rounded-[14px] shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-[0_6px_24px_rgba(0,0,0,0.06)] px-4 sm:px-10 pt-6 sm:pt-9 pb-6 sm:pb-8 w-full box-border transition-all duration-300">
        <form onSubmit={handleDelete} className="space-y-6">
          
          {/* Grid Layout for Main Inputs */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6">
            
            {/* Input 1: Enter your Mobile Number */}
            <div className="flex flex-col">
              <label className="block font-semibold text-[15px] text-[#D35219] mb-2">
                Enter your Mobile Number
              </label>
              <input
                type="tel"
                value={mobileNumber}
                onChange={(e) => {
                  setMobileNumber(e.target.value);
                  if (errors.mobileNumber) setErrors({ ...errors, mobileNumber: "" });
                }}
                placeholder="Enter your Mobile Number here"
                className={`w-full h-12 border ${
                  errors.mobileNumber ? "border-red-500 focus:ring-red-500" : "border-gray-200 focus:ring-[#D35219]"
                } rounded-[10px] px-4 text-[14px] text-gray-700 bg-[#FCF6F2] hover:bg-[#FAF2EC] focus:bg-white outline-none transition-all focus:ring-2`}
              />
              {errors.mobileNumber && (
                <span className="text-red-500 text-[12px] mt-1.5 flex items-center gap-1 font-medium">
                  <AlertTriangle size={14} /> {errors.mobileNumber}
                </span>
              )}
            </div>

            {/* Input 2: Reason for deleting account */}
            <div className="flex flex-col">
              <label className="block font-semibold text-[15px] text-[#D35219] mb-2">
                Reason for deleting account
              </label>
              <div className="relative w-full">
                <select
                  value={reason}
                  onChange={(e) => {
                    setReason(e.target.value);
                    if (errors.reason) setErrors({ ...errors, reason: "" });
                  }}
                  className={`w-full h-12 border ${
                    errors.reason ? "border-red-500 focus:ring-red-500" : "border-gray-200 focus:ring-[#D35219]"
                  } rounded-[10px] pl-4 pr-10 text-[14px] bg-[#FCF6F2] hover:bg-[#FAF2EC] focus:bg-white outline-none cursor-pointer appearance-none transition-all focus:ring-2 ${
                    reason ? "text-gray-700" : "text-gray-400"
                  }`}
                >
                  <option value="" disabled>Select a reason</option>
                  {reasons.map((r) => (
                    <option key={r} value={r} className="text-gray-700">
                      {r}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 w-[18px] h-[18px] text-gray-500 pointer-events-none" />
              </div>
              {errors.reason && (
                <span className="text-red-500 text-[12px] mt-1.5 flex items-center gap-1 font-medium">
                  <AlertTriangle size={14} /> {errors.reason}
                </span>
              )}
            </div>

            {/* Input 3: Enter your current password */}
            <div className="flex flex-col">
              <label className="block font-semibold text-[15px] text-[#D35219] mb-2">
                Enter your current password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errors.password) setErrors({ ...errors, password: "" });
                }}
                placeholder="Enter your password"
                className={`w-full h-12 border ${
                  errors.password ? "border-red-500 focus:ring-red-500" : "border-gray-200 focus:ring-[#D35219]"
                } rounded-[10px] px-4 text-[14px] text-gray-700 bg-[#FCF6F2] hover:bg-[#FAF2EC] focus:bg-white outline-none transition-all focus:ring-2`}
              />
              {errors.password && (
                <span className="text-red-500 text-[12px] mt-1.5 flex items-center gap-1 font-medium">
                  <AlertTriangle size={14} /> {errors.password}
                </span>
              )}
            </div>

            {/* Input 4: Type DELETE to confirm */}
            <div className="flex flex-col">
              <label className="block font-semibold text-[15px] text-[#D35219] mb-2">
                Type DELETE to confirm
              </label>
              <input
                type="text"
                value={confirmText}
                onChange={(e) => {
                  setConfirmText(e.target.value);
                  if (errors.confirmText && e.target.value === "DELETE") {
                    setErrors({ ...errors, confirmText: "" });
                  }
                }}
                placeholder="Type DELETE"
                className={`w-full h-12 border ${
                  errors.confirmText ? "border-red-500 focus:ring-red-500" : "border-gray-200 focus:ring-[#D35219]"
                } rounded-[10px] px-4 text-[14px] text-gray-700 bg-[#FCF6F2] hover:bg-[#FAF2EC] focus:bg-white outline-none transition-all focus:ring-2`}
              />
              {errors.confirmText && (
                <span className="text-red-500 text-[12px] mt-1.5 flex items-center gap-1 font-medium">
                  <AlertTriangle size={14} /> {errors.confirmText}
                </span>
              )}
            </div>

          </div>

          {/* Section: Additional Information */}
          <div className="pt-2">
            <label className="block font-semibold text-[15px] text-[#D35219] mb-3">
              Additional Information
            </label>
            <div className="flex items-start gap-3">
              <div className="flex items-center h-5 mt-0.5">
                <input
                  id="understand-checkbox"
                  type="checkbox"
                  checked={isUnderstood}
                  onChange={(e) => {
                    setIsUnderstood(e.target.checked);
                    if (errors.isUnderstood) setErrors({ ...errors, isUnderstood: "" });
                  }}
                  className="w-5 h-5 rounded border-gray-300 text-[#D35219] focus:ring-[#D35219] bg-[#FCF6F2] cursor-pointer accent-[#D35219]"
                />
              </div>
              <label 
                htmlFor="understand-checkbox" 
                className="text-[14px] leading-relaxed text-gray-600 cursor-pointer select-none"
              >
                I understand that deleting my account will permanently remove all my data, and this action cannot be undone.
              </label>
            </div>
            {errors.isUnderstood && (
              <span className="text-red-500 text-[12px] mt-1.5 block font-medium">
                {errors.isUnderstood}
              </span>
            )}
          </div>

          {/* Alert / Info Banner: Please Note */}
          <div className="bg-[#FDF2EC] border border-[#F5CBB6] rounded-[10px] p-4 flex gap-3.5">
            <div className="shrink-0 text-[#D35219] mt-0.5">
              <Info size={20} className="stroke-[2.5]" />
            </div>
            <div>
              <h4 className="font-bold text-[14px] text-[#8C3411] mb-1">
                Please Note
              </h4>
              <p className="text-[13.5px] leading-relaxed text-[#8C3411]">
                If you have any active sessions, they will be terminated immediately after your account is deleted. You will lose access to all modules and data associated with this account.
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 sm:gap-4 pt-4 border-t border-gray-100">
            {/* Cancel Button */}
            <button
              type="button"
              onClick={handleCancel}
              className="w-full sm:w-auto min-h-11 inline-flex items-center justify-center gap-2 px-6 bg-white hover:bg-gray-50 border border-gray-300 text-gray-700 rounded-[8px] text-[15px] font-semibold cursor-pointer transition-all shadow-sm hover:shadow-md active:scale-98"
            >
              <X size={18} />
              Cancel
            </button>

            {/* Delete Button */}
            <button
              type="submit"
              disabled={isDeleting}
              className={`w-full sm:w-auto min-h-11 inline-flex items-center justify-center gap-2 px-6 text-white rounded-[8px] text-[15px] font-semibold cursor-pointer transition-all shadow-sm active:scale-98 border-none ${
                isFormValid 
                  ? "bg-[#FF0000] hover:bg-[#D90000] hover:shadow-md" 
                  : "bg-red-300 cursor-not-allowed opacity-80"
              }`}
            >
              <Trash2 size={18} />
              {isDeleting ? "Deleting..." : "Delete My Account"}
            </button>
          </div>

        </form>
      </div>

      {/* ── Success Simulation Modal ── */}
      {showSuccessModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs transition-opacity duration-300">
          <div className="bg-white rounded-[16px] max-w-md w-full p-6 text-center shadow-[0_10px_30px_rgba(0,0,0,0.15)] animate-in fade-in zoom-in-95 duration-200">
            <div className="mx-auto flex items-center justify-center h-14 w-14 rounded-full bg-green-50 mb-4 text-green-500">
              <CheckCircle size={36} className="stroke-[2px]" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              Account Successfully Deleted
            </h3>
            <p className="text-[14px] text-gray-500 mb-6 leading-relaxed">
              Your account and all associated data have been permanently removed. You are now logged out of all active sessions.
            </p>
            <button
              onClick={() => {
                setShowSuccessModal(false);
                navigate("/");
              }}
              className="w-full h-11 inline-flex items-center justify-center px-6 bg-[#6E220B] hover:bg-[#521908] text-white font-semibold rounded-[8px] transition-colors cursor-pointer"
            >
              Back to Home
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
