import { useState } from "react";
import { Building2, ArrowLeftRight, Ticket, Save, ChevronDown } from "lucide-react";

// ─── Reusable field row (icon + label + field) ────────────────────────────────
function FieldRow({ icon: Icon, label, children }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-5 mb-6 sm:mb-7">
      {/* Icon circle */}
      <div className="hidden sm:flex shrink-0 w-14 h-14 rounded-full bg-[#FDEBD0] items-center justify-center mt-0.5">
        <Icon className="w-6 h-6 text-[#D35219]" />
      </div>

      {/* Label + field */}
      <div className="flex-1 w-full min-w-0">
        <label className="block font-semibold text-[15px] text-[#D35219] mb-2.5">
          {label}
        </label>
        {children}
      </div>
    </div>
  );
}

const programCenters = [
  "AYYAPPAN'S FOOD ARMY",
  "DIVINE FOOD ARMY SABARIMALA",
  "AAD 32",
  "TIRUPATI MONTHLY",
  "ANNAMAYYA PUREVEG TIRUPATI 1",
  "ANNAMAYYA PURE VEG",
  "Annamaya Pure Veg Erumely",
  "HOLY FEAST GURUVAYUR",
];

export default function TransferCouponSponsor() {
  const [fromCenter, setFromCenter] = useState("");
  const [toCenter, setToCenter] = useState("");
  const [numCoupons, setNumCoupons] = useState("");

  // Shared field class string
  const fieldCls = "w-full h-12 border border-gray-200 rounded-[10px] pl-4 pr-10 text-[14px] text-gray-700 bg-[#fcf4f0] outline-none box-border focus:border-[#D35219] transition-colors truncate";

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ fromCenter, toCenter, numCoupons });
  };

  return (
    <div className="w-full min-h-full bg-[#FAF0E6] px-0 sm:px-8 py-2 sm:py-7 box-border">

      {/* ── Page Header ── */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between mb-5 sm:mb-7 gap-1.5 sm:gap-0">
        <div>
          <h1 className="m-0 text-[24px] sm:text-[28px] font-bold text-[#691E0B] leading-tight">
            Transfer Coupon Sponsor
          </h1>
          <div className="mt-2 h-1 w-20 rounded-full bg-[#D35219]" />
        </div>
        <div className="text-[14px] pt-1.5">
          <span className="text-[#D35219] font-semibold cursor-pointer">Home</span>
          <span className="text-gray-500 font-normal"> /  Transfer Coupon Sponsor</span>
        </div>
      </div>

      {/* ── White Card ── */}
      <div className="bg-white rounded-[14px] shadow-[0_1px_10px_rgba(0,0,0,0.07)] px-4 sm:px-10 pt-5 sm:pt-9 pb-6 sm:pb-8 w-full box-border">

        <form onSubmit={handleSubmit}>

          {/* From Programme Center */}
          <FieldRow icon={Building2} label="From Programme Center">
            <div className="relative w-full">
              <select
                value={fromCenter}
                onChange={e => setFromCenter(e.target.value)}
                className={`${fieldCls} appearance-none cursor-pointer ${fromCenter ? 'text-gray-700' : 'text-gray-500'}`}
              >
                <option value="" disabled>Choose Program Centre</option>
                {programCenters.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 w-[18px] h-[18px] text-gray-500 pointer-events-none" />
            </div>
            <p className="mt-2 text-[13px] text-gray-500">
              Select the center from where you want to transfer coupons.
            </p>
          </FieldRow>

          {/* Transfer To Center */}
          <FieldRow icon={ArrowLeftRight} label="Transfer To Center">
            <div className="relative w-full">
              <select
                value={toCenter}
                onChange={e => setToCenter(e.target.value)}
                className={`${fieldCls} appearance-none cursor-pointer ${toCenter ? 'text-gray-700' : 'text-gray-500'}`}
              >
                <option value="" disabled>Choose Programme Center</option>
                {programCenters.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 w-[18px] h-[18px] text-gray-500 pointer-events-none" />
            </div>
            <p className="mt-2 text-[13px] text-gray-500">
              Select the center to which you want to transfer coupons.
            </p>
          </FieldRow>

          {/* Number of Coupons */}
          <FieldRow icon={Ticket} label="Number of Coupons to Transfer">
            <input
              type="number"
              min={1}
              value={numCoupons}
              onChange={e => setNumCoupons(e.target.value)}
              placeholder="Enter number for coupons"
              className={fieldCls}
            />
            <p className="mt-2 text-[13px] text-gray-500">
              Enter the number of coupons you want to transfer.
            </p>
          </FieldRow>

          {/* Save Button */}
          <div className="flex justify-end mt-4 sm:mt-2">
            <button
              type="submit"
              className="w-full sm:w-auto justify-center inline-flex items-center gap-2 px-7 h-11 bg-[#D35219] hover:bg-[#B8451A] text-white border-none rounded-[10px] text-[15px] font-semibold cursor-pointer transition-colors"
            >
              <Save className="w-[18px] h-[18px]" />
              Save
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}