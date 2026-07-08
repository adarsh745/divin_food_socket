import React, { useState } from "react";
import { ChevronDown, Save } from "lucide-react";

export default function RedeemCoupon() {
  const initialForm = {
    pilgrim: "",
    name: "",
    mobile: "",
    state: "",
    district: "",
    constituency: "",
    donor: "",
    purpose: "Meals",
    coupons: "",
  };

  const [mode, setMode] = useState("live"); // "live" | "print"
  const [form, setForm] = useState(initialForm);

  const handleChange = (field) => (e) => {
    setForm((prev) => ({
      ...prev,
      [field]: e.target.value,
    }));
  };

  const handleSave = () => {
    // Validate required fields
    if (
      !form.pilgrim ||
      !form.name.trim() ||
      !form.mobile.trim() ||
      !form.state ||
      !form.district ||
      !form.constituency ||
      !form.donor ||
      !form.purpose ||
      !form.coupons
    ) {
      alert("Please fill all the required fields.");
      return;
    }

    // Validate mobile number
    if (!/^\d{10}$/.test(form.mobile)) {
      alert("Please enter a valid 10-digit mobile number.");
      return;
    }

    // Validate coupon count
    if (Number(form.coupons) <= 0) {
      alert("Please enter a valid number of coupons.");
      return;
    }

    // Display entered data
    console.log("Redeem Payload:", form);

    // Success message
    alert("Coupon Redeemed Successfully!");

    // Reset form
    setForm(initialForm);

    // Reset mode
    setMode("live");
  };

  return (
    <div className="w-full h-full min-h-full bg-[#FDF0E4] p-4 sm:p-6 md:p-8">
      {/* Header */}
      <div className="flex flex-col gap-2 mb-6 md:mb-8 md:flex-row md:items-center md:justify-between">
        <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-orange-900">
          Redeem Coupon
        </h1>

        <div className="text-xs sm:text-sm text-gray-500 flex flex-wrap items-center gap-1">
          <span className="text-orange-600 font-medium">Home</span>
          <span>/</span>
          <span className="text-orange-600 font-medium">Transactions</span>
          <span>/</span>
          <span>Redeem Coupon</span>
        </div>
      </div>

      {/* Card */}
      <div className="bg-white rounded-xl shadow-sm p-4 sm:p-6 md:p-8">
        {/* Toggle */}
        <div className="flex items-stretch sm:items-center gap-2 sm:gap-3 mb-6 md:mb-8">
          <button
            type="button"
            onClick={() => setMode("live")}
            className={`flex-1 sm:flex-none flex items-center justify-center sm:justify-start gap-2 px-3 sm:px-4 py-2.5 sm:py-2 rounded-md border text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
              mode === "live"
                ? "border-orange-300 bg-orange-50 text-gray-900"
                : "border-gray-200 text-gray-700"
            }`}
          >
            <span
              className={`w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full shrink-0 ${
                mode === "live" ? "bg-orange-500" : "bg-gray-300"
              }`}
            />
            Live Redeem
          </button>
          <button
            type="button"
            onClick={() => setMode("print")}
            className={`flex-1 sm:flex-none flex items-center justify-center sm:justify-start gap-2 px-3 sm:px-4 py-2.5 sm:py-2 rounded-md border text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
              mode === "print"
                ? "border-orange-300 bg-orange-50 text-gray-900"
                : "border-gray-200 text-gray-700"
            }`}
          >
            <span
              className={`w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full shrink-0 ${
                mode === "print" ? "bg-orange-500" : "bg-gray-300"
              }`}
            />
            Print Pass
          </button>
        </div>

        {/* Pilgrim */}
        <div className="mb-5 sm:mb-6">
          <label className="block text-sm font-semibold text-orange-600 mb-2">
            Pilgrim
          </label>
          <div className="relative w-full md:w-[calc(50%-0.75rem)]">
            <select
              value={form.pilgrim}
              onChange={handleChange("pilgrim")}
              className="w-full appearance-none border border-gray-200 rounded-lg px-4 py-3 pr-10 text-sm sm:text-base text-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-200 focus:border-orange-300"
            >
              <option value="">Choose Pilgrim...</option>
              <option value="pilgrim1">Pilgrim 1</option>
              <option value="pilgrim2">Pilgrim 2</option>
            </select>
            <ChevronDown
              size={18}
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
            />
          </div>
        </div>

        {/* Name / Mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 mb-5 sm:mb-6">
          <div>
            <label className="block text-sm font-semibold text-orange-600 mb-2">
              Name
            </label>
            <input
              type="text"
              placeholder="Enter full name"
              value={form.name}
              onChange={handleChange("name")}
              className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm sm:text-base text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-200 focus:border-orange-300"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-orange-600 mb-2">
              Mobile Number
            </label>
            <input
              type="tel"
              placeholder="Enter mobile number"
              value={form.mobile}
              onChange={handleChange("mobile")}
              className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm sm:text-base text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-200 focus:border-orange-300"
            />
          </div>
        </div>

        {/* State / District / Assembly Constituency */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 sm:gap-6 mb-5 sm:mb-6">
          <div>
            <label className="block text-sm font-semibold text-orange-600 mb-2">
              State
            </label>
            <div className="relative">
              <select
                value={form.state}
                onChange={handleChange("state")}
                className="w-full appearance-none border border-gray-200 rounded-lg px-4 py-3 pr-10 text-sm sm:text-base text-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-200 focus:border-orange-300"
              >
                <option value="">Choose state</option>
                <option value="state1">State 1</option>
                <option value="state2">State 2</option>
              </select>
              <ChevronDown
                size={18}
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-orange-600 mb-2">
              District
            </label>
            <div className="relative">
              <select
                value={form.district}
                onChange={handleChange("district")}
                className="w-full appearance-none border border-gray-200 rounded-lg px-4 py-3 pr-10 text-sm sm:text-base text-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-200 focus:border-orange-300"
              >
                <option value="">Choose district</option>
                <option value="district1">District 1</option>
                <option value="district2">District 2</option>
              </select>
              <ChevronDown
                size={18}
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
              />
            </div>
          </div>
          <div className="sm:col-span-2 md:col-span-1">
            <label className="block text-sm font-semibold text-orange-600 mb-2">
              Assembly Constituency
            </label>
            <div className="relative">
              <select
                value={form.constituency}
                onChange={handleChange("constituency")}
                className="w-full appearance-none border border-gray-200 rounded-lg px-4 py-3 pr-10 text-sm sm:text-base text-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-200 focus:border-orange-300"
              >
                <option value="">Choose Constituency..</option>
                <option value="c1">Constituency 1</option>
                <option value="c2">Constituency 2</option>
              </select>
              <ChevronDown
                size={18}
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
              />
            </div>
          </div>
        </div>

        {/* Donor Person / Purpose */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 mb-5 sm:mb-6">
          <div>
            <label className="block text-sm font-semibold text-orange-600 mb-2">
              Donor Person
            </label>
            <div className="relative">
              <select
                value={form.donor}
                onChange={handleChange("donor")}
                className="w-full appearance-none border border-gray-200 rounded-lg px-4 py-3 pr-10 text-sm sm:text-base text-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-200 focus:border-orange-300"
              >
                <option value="">Choose donor person</option>
                <option value="donor1">Donor 1</option>
                <option value="donor2">Donor 2</option>
              </select>
              <ChevronDown
                size={18}
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-orange-600 mb-2">
              Purpose
            </label>
            <div className="relative">
              <select
                value={form.purpose}
                onChange={handleChange("purpose")}
                className="w-full appearance-none border border-gray-200 rounded-lg px-4 py-3 pr-10 text-sm sm:text-base text-gray-700 focus:outline-none focus:ring-2 focus:ring-orange-200 focus:border-orange-300"
              >
                <option value="Meals">Meals</option>
                <option value="Accommodation">Accommodation</option>
                <option value="Travel">Travel</option>
              </select>
              <ChevronDown
                size={18}
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
              />
            </div>
          </div>
        </div>

        {/* No of Coupons */}
        <div className="mb-8 sm:mb-10">
          <label className="block text-sm font-semibold text-orange-600 mb-2">
            No of Coupons
          </label>
          <input
            type="number"
            placeholder="Enter number of coupons"
            value={form.coupons}
            onChange={handleChange("coupons")}
            className="w-full md:w-[calc(50%-0.75rem)] border border-gray-200 rounded-lg px-4 py-3 text-sm sm:text-base text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-200 focus:border-orange-300"
          />
        </div>

        {/* Save button */}
        <div className="flex justify-stretch sm:justify-end">
          <button
            type="button"
            onClick={handleSave}
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-3 rounded-lg shadow-sm transition-colors"
          >
            <Save size={18} />
            Save Redeem
          </button>
        </div>
      </div>
    </div>
  );
}