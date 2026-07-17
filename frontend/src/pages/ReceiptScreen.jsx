import React, { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { 
  Building2, 
  Wallet, 
  MapPin, 
  Download, 
  Check,
  X
} from "lucide-react";

export default function ReceiptScreen() {
  const { transactionId } = useParams();
  const navigate = useNavigate();
  const displayTxnId = transactionId || "TXN768908976";

  useEffect(() => {
    // Prevent background scrolling while modal is open
    document.body.style.overflow = "hidden";
    const body = document.getElementById("receipt-body");
  if (body) {
    body.scrollTop = 0;
  }

    return () => {
      // Restore scrolling on unmount
      document.body.style.overflow = "unset";
    };
  }, []);

  const handleViewReceipt = () => {
    alert(`View Receipt clicked for transaction: ${displayTxnId}`);
  };

  const handleDownloadReceipt = () => {
    alert(`Download Receipt (PDF) clicked for transaction: ${displayTxnId}`);
  };

  return (
    <div className="relative w-full min-h-screen bg-[#FAF4EE] p-6 sm:p-8 overflow-hidden select-none">
      
      {/* Blurred/Mocked Sponsor Dashboard Background */}
      <div className="w-full max-w-7xl mx-auto flex flex-col gap-6 blur-[3px] opacity-30 pointer-events-none">
        <div className="flex justify-between items-center mb-2">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Sponsor Dashboard</h1>
            <p className="text-sm text-gray-500">Welcome back, Sponsor</p>
          </div>
        </div>
        
        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Total Purchased', value: '12,500', unit: 'Coupons' },
            { label: 'Total Redeemed', value: '8,500', unit: 'Coupons' },
            { label: 'Remaining in Food Bank', value: '2,350', unit: 'Coupons' },
            { label: 'Remaining in Sponsor Wallet', value: '1,800', unit: 'Coupons' }
          ].map((c, i) => (
            <div key={i} className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
              <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">{c.label}</span>
              <div className="text-2xl font-bold text-[#D55A0A] mt-2">{c.value}</div>
              <span className="text-xs text-gray-400 mt-1">{c.unit}</span>
            </div>
          ))}
        </div>
        
        {/* Table Mock */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 mt-4">
          <div className="h-6 w-48 bg-gray-200 rounded mb-4" />
          <div className="w-full border-t border-gray-200 mt-2" />
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="py-4 border-b border-gray-100 flex justify-between">
              <div className="h-4 w-32 bg-gray-200 rounded" />
              <div className="h-4 w-20 bg-gray-200 rounded" />
              <div className="h-4 w-16 bg-gray-200 rounded" />
            </div>
          ))}
        </div>
      </div>

      {/* Center Modal Popup Overlay */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-[1.5px]">
        
        {/* Modal Window */}
        <div className="relative bg-white w-full max-w-[1020px] h-[95vh] rounded-2xl shadow-2xl flex flex-col">
          
          {/* Header */}
          <div className="flex justify-between items-start p-6 md:p-8 border-b border-gray-100 shrink-0">
            <div>
              <h1 className="text-3xl font-bold text-[#D55A0A]">Receipt</h1>
              <p className="text-xs text-gray-500 mt-1 font-semibold">Transaction successfully completed</p>
            </div>
            
            {/* Circular Close Button */}
            <button 
              onClick={() => navigate("/sponsor-dashboard")}
              className="w-10 h-10 flex items-center justify-center rounded-full border border-gray-200 hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-all shadow-sm bg-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Scrollable Body Container */}
          <div
  id="receipt-body"
  className="flex-1 overflow-y-auto p-6 md:p-8 bg-[#FAF0E6]/30"
>
  <div className="flex flex-col gap-6">
            
            {/* 1. Transaction Summary Card */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 md:gap-0 md:divide-x md:divide-gray-200">
                
                {/* Transaction ID */}
                <div className="flex flex-col items-center md:items-start md:pl-4 first:pl-0 text-center md:text-left">
                  <span className="text-xs text-gray-500 font-semibold uppercase tracking-wider">Transaction ID</span>
                  <span className="text-sm sm:text-base font-semibold text-[#D55A0A] mt-1">{displayTxnId}</span>
                </div>

                {/* Payment Date */}
                <div className="flex flex-col items-center md:items-start md:pl-6 text-center md:text-left">
                  <span className="text-xs text-gray-500 font-semibold uppercase tracking-wider">Payment Date</span>
                  <span className="text-sm sm:text-base font-semibold text-gray-800 mt-1">07 May 2025, 11:45 AM</span>
                </div>

                {/* Payment Method */}
                <div className="flex flex-col items-center md:items-start md:pl-6 text-center md:text-left">
                  <span className="text-xs text-gray-500 font-semibold uppercase tracking-wider">Payment Method</span>
                  <span className="text-sm sm:text-base font-semibold text-gray-800 mt-1">Razorpay (UPI)</span>
                </div>

                {/* Payment Status */}
                <div className="flex flex-col items-center md:items-start md:pl-6 text-center md:text-left">
                  <span className="text-xs text-gray-500 font-semibold uppercase tracking-wider">Payment Status</span>
                  <div className="flex items-center gap-1.5 text-emerald-600 font-bold text-sm sm:text-base mt-1">
                    <Check className="w-4 h-4 text-emerald-600 stroke-[3px]" />
                    <span>Paid</span>
                  </div>
                </div>

              </div>
            </div>

            {/* 2. Sponsor Details Card */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
              <div className="self-start bg-[#D55A0A] text-white text-xs font-semibold px-6 py-2.5 rounded-tl-xl rounded-br-2xl uppercase tracking-wider">
                Sponsor Details
              </div>
              
              <div className="p-6 pt-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                  {/* Sponsor Name */}
                  <div className="flex flex-col">
                    <span className="text-xs text-gray-400 font-semibold uppercase tracking-wider">Sponsor Name</span>
                    <span className="text-sm sm:text-base font-semibold text-[#D55A0A] mt-1">Rahul</span>
                  </div>

                  {/* Sponsor ID */}
                  <div className="flex flex-col">
                    <span className="text-xs text-gray-400 font-semibold uppercase tracking-wider">Sponsor ID</span>
                    <span className="text-sm sm:text-base font-semibold text-gray-800 mt-1">SPON97990</span>
                  </div>

                  {/* Email */}
                  <div className="flex flex-col">
                    <span className="text-xs text-gray-400 font-semibold uppercase tracking-wider">Email</span>
                    <span className="text-sm sm:text-base font-semibold text-gray-800 mt-1 break-words">Rahul2567@gmail.com</span>
                  </div>

                  {/* Phone */}
                  <div className="flex flex-col">
                    <span className="text-xs text-gray-400 font-semibold uppercase tracking-wider">Phone</span>
                    <span className="text-sm sm:text-base font-semibold text-gray-800 mt-1">+91 98797865432</span>
                  </div>
                </div>
              </div>
            </div>

            {/* 3. Purchase Details Card */}
           {/* 3. Purchase Details Card */}
<div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
  <div className="self-start bg-[#D55A0A] text-white text-xs font-semibold px-6 py-2.5 rounded-tl-xl rounded-br-2xl uppercase tracking-wider">
    Purchase Details
  </div>

  <div className="p-6 pt-6">
    <div className="overflow-x-auto rounded-xl border border-gray-300">
      <table className="min-w-full border-collapse">
        <thead>
          <tr className="bg-[#D55A0A] text-white">
            <th className="px-6 py-3.5 text-left text-xs font-semibold uppercase tracking-wider border-r border-[#C84F09] rounded-tl-xl">
              Item Description
            </th>

            <th className="px-6 py-3.5 text-center text-xs font-semibold uppercase tracking-wider border-r border-[#C84F09]">
              Unit Price
            </th>

            <th className="px-6 py-3.5 text-center text-xs font-semibold uppercase tracking-wider border-r border-[#C84F09]">
              Quantity
            </th>

            <th className="px-6 py-3.5 text-right text-xs font-semibold uppercase tracking-wider rounded-tr-xl">
              Total Amount
            </th>
          </tr>
        </thead>

        <tbody className="text-sm text-gray-800">

          {/* Coupon Row */}
          <tr className="bg-[#FDF1E6]">
            <td className="px-6 py-4 border border-gray-300 font-semibold text-[#4B1E10]">
              Food Divine Coupon
            </td>

            <td className="px-6 py-4 border border-gray-300 text-center font-semibold">
              ₹105
            </td>

            <td className="px-6 py-4 border border-gray-300 text-center font-semibold">
              20
            </td>

            <td className="px-6 py-4 border border-gray-300 text-right font-semibold">
              ₹2,100
            </td>
          </tr>

          {/* Sub Total */}
          <tr className="bg-white">
            <td className="px-6 py-4 border border-gray-300 font-semibold">
              Sub Total
            </td>

            <td className="border border-gray-300"></td>

            <td className="border border-gray-300"></td>

            <td className="px-6 py-4 border border-gray-300 text-right font-semibold">
              ₹2,100
            </td>
          </tr>

          {/* Tax */}
          <tr className="bg-[#FDF1E6]">
            <td className="px-6 py-4 border border-gray-300 font-semibold">
              Tax (0%)
            </td>

            <td className="border border-gray-300"></td>

            <td className="border border-gray-300"></td>

            <td className="px-6 py-4 border border-gray-300 text-right font-semibold">
              ₹0
            </td>
          </tr>

          {/* Grand Total */}
          <tr className="bg-[#FFF8F3]">
            <td className="px-6 py-4  font-semibold">
              Grand Total
            </td>

            <td className=" "></td>

            <td className=""></td>

            <td className="px-6 py-4  text-right text-base font-extrabold text-[#D55A0A]">
              ₹2,100
            </td>
          </tr>

        </tbody>
      </table>
    </div>
  </div>
</div>

            {/* 4. Bottom Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Generated Coupon IDs Card */}
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col justify-between min-h-[300px]">
                <div className="self-start bg-[#D55A0A] text-white text-xs font-semibold px-6 py-2.5 rounded-tl-xl rounded-br-2xl uppercase tracking-wider w-max">
                  Generated Coupons IDs
                </div>

                <div className="p-6 pt-6 flex-1 flex flex-col justify-between">
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                      "FDV394947001",
                      "FDV394947002",
                      "FDV394947003",
                      "FDV394947004",
                      "FDV394947005",
                      "-----"
                    ].map((id, index) => (
                      <div
                        key={index}
                        className="bg-[#D55A0A] text-white text-xs sm:text-sm font-semibold text-center py-2.5 px-3 rounded-xs shadow-sm tracking-wide"
                      >
                        {id}
                      </div>
                    ))}
                  </div>

                  <div className="text-center text-[11px] text-gray-400 font-medium mt-6">
                    All coupon IDs have been sent to your registered email.
                  </div>
                </div>
              </div>

              {/* Allocation Summary Card */}
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col justify-between min-h-[300px]">
                <div className="self-start bg-[#D55A0A] text-white text-xs font-semibold px-6 py-2.5 rounded-tl-xl rounded-br-2xl uppercase tracking-wider w-max">
                  Allocation Summary
                </div>

                <div className="p-6 pt-6 flex-1 flex flex-col justify-between">
                  <div className="border border-gray-200 rounded-xl p-4 flex flex-col divide-y divide-gray-100 bg-[#FFFDFB]">
                    {/* Row 1 - Food Bank */}
                    <div className="flex items-center justify-between pb-3">
                      <div className="flex items-center gap-2">
                        <Building2 className="w-5 h-5 text-[#D55A0A]" />
                        <span className="text-[#0284C7] font-semibold text-sm">75%</span>
                        <span className="text-gray-800 font-semibold text-xs">Allocated to Food Bank</span>
                      </div>
                      <span className="text-gray-900 font-semibold text-xs">15 Coupons</span>
                    </div>

                    {/* Row 2 - Sponsor Wallet */}
                    <div className="flex items-center justify-between pt-3">
                      <div className="flex items-center gap-2">
                        <Wallet className="w-5 h-5 text-[#D55A0A]" />
                        <span className="text-emerald-600 font-semibold text-sm">25%</span>
                        <span className="text-gray-800 font-semibold text-xs">Added to Sponsor Wallet</span>
                      </div>
                      <span className="text-gray-900 font-semibold text-xs">5 Coupons</span>
                    </div>
                  </div>

                  {/* Information box */}
                  <div className="bg-[#FFF3EB] border border-[#FFE0CC] rounded-xl p-3 text-center text-xs text-[#7A260E] mt-4 font-semibold">
                    You can view and manage your coupons in My Coupons.
                  </div>
                </div>
              </div>

            </div>

          </div>
          </div>

          {/* Footer containing the Action Buttons */}
          <div className="p-6 md:p-5 border-t border-gray-100 bg-white flex flex-col sm:flex-row items-center justify-center gap-4 shrink-0">
            {/* Button 1: View Receipt */}
            

            {/* Button 2: Download Receipt */}
            <button
              type="button"
              onClick={handleDownloadReceipt}
              className="flex items-center justify-center gap-2 border border-gray-300 hover:border-gray-400 bg-white text-gray-700 font-semibold px-6 py-3 rounded-lg text-sm transition-all shadow-sm w-full sm:w-auto min-w-[200px] cursor-pointer"
            >
              <Download className="w-4 h-4 font-semibold text-[#D55A0A]" />
              <span>Download Receipt (PDF)</span>
            </button>

            {/* Button 3: Done */}
            <button
              type="button"
              onClick={() => navigate("/sponsor-dashboard")}
              className="flex items-center justify-center bg-[#D55A0A] hover:bg-[#B34A08] text-white font-semibold px-8 py-3 rounded-lg text-sm transition-all shadow-md shadow-[#D55A0A]/10 w-full sm:w-auto min-w-[140px] cursor-pointer"
            >
              <span>Done</span>
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
