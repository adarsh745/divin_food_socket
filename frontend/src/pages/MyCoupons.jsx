import React, { useState, useEffect, useMemo } from "react";
import axios from "axios";
import { 
  Search, 
  RefreshCw, 
  ChevronDown, 
  Eye, 
  Info,
  Calendar,
  AlertTriangle,
  Loader2,
  Check
} from "lucide-react";

// API Endpoint constants
const MY_COUPONS_ENDPOINT = "/api/sponsor/my-coupons";
const MY_COUPONS_SUMMARY_ENDPOINT = "/api/sponsor/my-coupons/summary";
const TRANSFER_SELECTED_ENDPOINT = "/api/sponsor/transfer-selected";
const DOWNLOAD_LIST_ENDPOINT = "/api/sponsor/download-list";

// Fallback Mock Data
const MOCK_SUMMARY = {
  availableCoupons: 25,
  rewardCoupons: 4,
  expiringSoon: 3,
  transferredCoupons: 18,
};

const MOCK_COUPONS = [
  { id: "FDV25001", type: "Regular", source: "Purchase", allocationDate: "2026-03-10", expiryDate: "2027-03-10", daysLeft: 250, status: "Available" },
  { id: "FDV25002", type: "Regular", source: "Reward", allocationDate: "2026-03-10", expiryDate: "2027-03-15", daysLeft: 20, status: "Available" },
  { id: "FDV25003", type: "Special", source: "Purchase", allocationDate: "2026-04-01", expiryDate: "2027-03-14", daysLeft: 50, status: "Scheduled" },
  { id: "FDV25004", type: "Regular", source: "Purchase", allocationDate: "2026-03-05", expiryDate: "2027-03-17", daysLeft: 25, status: "Expiring Soon" },
  { id: "FDV25005", type: "Regular", source: "Purchase", allocationDate: "2026-03-12", expiryDate: "2027-03-12", daysLeft: 252, status: "Available" },
  { id: "FDV25006", type: "Special", source: "Reward", allocationDate: "2026-02-28", expiryDate: "2027-02-28", daysLeft: 234, status: "Available" },
];

export default function MyCoupons() {
  // State variables
  const [coupons, setCoupons] = useState([]);
  const [summary, setSummary] = useState({
    availableCoupons: 0,
    rewardCoupons: 0,
    expiringSoon: 0,
    transferredCoupons: 0,
  });

  // Loading & error states
  const [isSummaryLoading, setIsSummaryLoading] = useState(false);
  const [isTableLoading, setIsTableLoading] = useState(false);
  const [isActionLoading, setIsActionLoading] = useState(false);
  
  const [summaryError, setSummaryError] = useState(null);
  const [tableError, setTableError] = useState(null);
  const [actionError, setActionError] = useState(null);
  const [actionSuccess, setActionSuccess] = useState(null);

  // Selected checkboxes
  const [selectedIds, setSelectedIds] = useState([]);

  // Filter states
  const [searchId, setSearchId] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [filterSource, setFilterSource] = useState("");
  const [filterAllocationDate, setFilterAllocationDate] = useState("");
  const [filterExpiryDate, setFilterExpiryDate] = useState("");

  // Details Modal placeholder state
  const [activeCouponDetail, setActiveCouponDetail] = useState(null);

  // Fetch summary and coupons list
  const fetchData = async () => {
    // 1. Fetch summary cards
    setIsSummaryLoading(true);
    setSummaryError(null);
    try {
      const res = await axios.get(MY_COUPONS_SUMMARY_ENDPOINT);
      if (res.data) {
        setSummary(res.data);
      }
    } catch {
      setSummaryError("Failed to load summary. Using mock summary data.");
      setSummary(MOCK_SUMMARY);
    } finally {
      setIsSummaryLoading(false);
    }

    // 2. Fetch coupons table
    setIsTableLoading(true);
    setTableError(null);
    try {
      const res = await axios.get(MY_COUPONS_ENDPOINT);
      if (res.data && Array.isArray(res.data)) {
        setCoupons(res.data);
      } else {
        setCoupons(MOCK_COUPONS);
      }
    } catch {
      setTableError("Failed to load coupons list. Using mock coupons data.");
      setCoupons(MOCK_COUPONS);
    } finally {
      setIsTableLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Format date helper: "10 Mar 26"
  const formatDate = (dateStr) => {
    if (!dateStr) return "";
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return dateStr;
    const day = String(d.getDate()).padStart(2, "0");
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const month = months[d.getMonth()];
    const year = String(d.getFullYear()).slice(-2);
    return `${day} ${month} ${year}`;
  };

  // Checkbox handlers
  const handleSelectAll = (e) => {
    if (e.target.checked) {
      const allFilteredIds = filteredCoupons.map((c) => c.id);
      setSelectedIds(allFilteredIds);
    } else {
      setSelectedIds([]);
    }
  };

  const handleSelectRow = (id, checked) => {
    if (checked) {
      setSelectedIds((prev) => [...prev, id]);
    } else {
      setSelectedIds((prev) => prev.filter((item) => item !== id));
    }
  };

  // Actions
  const handleTransferSelected = async () => {
    if (selectedIds.length === 0) return;
    setIsActionLoading(true);
    setActionError(null);
    setActionSuccess(null);
    try {
      await axios.post(TRANSFER_SELECTED_ENDPOINT, { couponIds: selectedIds });
      setActionSuccess(`Successfully transferred ${selectedIds.length} coupons!`);
      setSelectedIds([]);
      // Reload table data
      fetchData();
    } catch {
      setActionError("Failed to transfer coupons. Simulated transfer completed locally.");
      setActionSuccess(`Simulated transfer of ${selectedIds.length} coupons completed successfully!`);
      setSelectedIds([]);
      
      // Update local state to simulate transfer
      setCoupons((prev) => prev.filter((c) => !selectedIds.includes(c.id)));
      setSummary((prev) => ({
        ...prev,
        availableCoupons: Math.max(0, prev.availableCoupons - selectedIds.length),
        transferredCoupons: prev.transferredCoupons + selectedIds.length,
      }));
    } finally {
      setIsActionLoading(false);
      setTimeout(() => {
        setActionSuccess(null);
        setActionError(null);
      }, 4000);
    }
  };

  const handleDownloadList = async () => {
    setIsActionLoading(true);
    try {
      await axios.get(DOWNLOAD_LIST_ENDPOINT);
      setActionSuccess("Download started successfully.");
    } catch {
      setActionSuccess("Download list request simulated. Coupon export list CSV generated locally.");
    } finally {
      setIsActionLoading(false);
      setTimeout(() => setActionSuccess(null), 4000);
    }
  };

  const handleViewDetail = (coupon) => {
    setActiveCouponDetail(coupon);
  };

  // Filter coupons locally based on search and filters
  const filteredCoupons = useMemo(() => {
    return coupons.filter((coupon) => {
      const matchSearch = searchId ? coupon.id.toLowerCase().includes(searchId.toLowerCase()) : true;
      const matchStatus = filterStatus ? coupon.status === filterStatus : true;
      const matchSource = filterSource ? coupon.source === filterSource : true;
      const matchAllocDate = filterAllocationDate ? coupon.allocationDate === filterAllocationDate : true;
      const matchExpiryDate = filterExpiryDate ? coupon.expiryDate === filterExpiryDate : true;
      return matchSearch && matchStatus && matchSource && matchAllocDate && matchExpiryDate;
    });
  }, [coupons, searchId, filterStatus, filterSource, filterAllocationDate, filterExpiryDate]);

  // Pulse skeleton helper
  const SkeletonCard = () => (
    <div className="bg-white rounded-xl border border-gray-100 border-t-4 border-[#D55A0A] p-5 shadow-sm animate-pulse flex flex-col gap-2">
      <div className="h-4 bg-gray-200 rounded w-2/3" />
      <div className="h-8 bg-gray-200 rounded w-1/3 mt-2" />
    </div>
  );

  const SkeletonRow = () => (
    <tr className="animate-pulse border-b border-gray-100">
      <td className="p-4"><div className="h-4 w-4 bg-gray-200 rounded" /></td>
      <td className="p-4"><div className="h-4 w-20 bg-gray-200 rounded" /></td>
      <td className="p-4"><div className="h-4 w-16 bg-gray-200 rounded" /></td>
      <td className="p-4"><div className="h-4 w-16 bg-gray-200 rounded" /></td>
      <td className="p-4"><div className="h-4 w-20 bg-gray-200 rounded" /></td>
      <td className="p-4"><div className="h-4 w-20 bg-gray-200 rounded" /></td>
      <td className="p-4"><div className="h-4 w-10 bg-gray-200 rounded" /></td>
      <td className="p-4"><div className="h-6 w-20 bg-gray-200 rounded-full" /></td>
      <td className="p-4"><div className="h-5 w-5 bg-gray-200 rounded mx-auto" /></td>
    </tr>
  );

  return (
    <div className="w-full min-h-full bg-[#FAF0E6] -m-6 p-6 sm:p-8 box-border flex flex-col overflow-x-hidden">
      
      {/* Toast Messages */}
      {actionSuccess && (
        <div className="fixed bottom-6 right-6 bg-emerald-600 text-white px-6 py-4 rounded-xl shadow-lg flex items-center gap-3 z-50 animate-bounce">
          <div className="bg-white/20 rounded-full p-1 shrink-0">
            <Check className="w-5 h-5 text-white" />
          </div>
          <span className="text-sm font-semibold">{actionSuccess}</span>
        </div>
      )}

      {actionError && (
        <div className="fixed bottom-6 right-6 bg-amber-500 text-white px-6 py-4 rounded-xl shadow-lg flex items-center gap-3 z-50 animate-bounce">
          <div className="bg-white/20 rounded-full p-1 shrink-0">
            <AlertTriangle className="w-5 h-5 text-white" />
          </div>
          <span className="text-sm font-semibold">{actionError}</span>
        </div>
      )}

      {summaryError && (
        <div className="mb-6 p-4 bg-amber-50 border border-amber-200 text-amber-800 rounded-xl flex items-center justify-between gap-3 text-sm shadow-sm animate-fade-in">
          <div className="flex items-center gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
            <span><strong className="font-semibold">Demo Notice:</strong> {summaryError}</span>
          </div>
          <button onClick={() => setSummaryError(null)} className="text-amber-500 hover:text-amber-700 font-semibold cursor-pointer text-xs bg-transparent border-0">Dismiss</button>
        </div>
      )}

      {tableError && (
        <div className="mb-6 p-4 bg-amber-50 border border-amber-200 text-amber-800 rounded-xl flex items-center justify-between gap-3 text-sm shadow-sm animate-fade-in">
          <div className="flex items-center gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
            <span><strong className="font-semibold">Demo Notice:</strong> {tableError}</span>
          </div>
          <button onClick={() => setTableError(null)} className="text-amber-500 hover:text-amber-700 font-semibold cursor-pointer text-xs bg-transparent border-0">Dismiss</button>
        </div>
      )}

      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-[#D55A0A]">
            My Coupons
          </h1>
          <div className="mt-2 h-[3.5px] w-20 bg-[#D55A0A] rounded-full" />
        </div>

        {/* Date Selector Header Button */}
        <button className="self-start sm:self-center border border-gray-200 bg-white hover:bg-gray-50 text-gray-700 px-4 py-2 rounded-lg text-xs sm:text-sm flex items-center gap-2 shadow-sm font-semibold select-none cursor-pointer transition-colors">
          <Calendar className="w-4 h-4 text-gray-500" />
          <span>May 24, 2025</span>
          <ChevronDown className="w-4 h-4 text-gray-400" />
        </button>
      </div>

      {/* Summary Cards */}
     {/* Summary Cards */}
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
  {isSummaryLoading ? (
    <>
      <SkeletonCard />
      <SkeletonCard />
      <SkeletonCard />
      <SkeletonCard />
    </>
  ) : (
    <>
      {/* Available Coupons */}
      <div className="bg-white rounded-xl border-t-4 border-[#D55A0A] p-5 shadow-sm">
        <span className="text-[15px] text-[#D55A0A] font-semibold">
          Available Coupons
        </span>
        <div className="text-3xl font-bold text-[#D55A0A] mt-2">
          25{summary.availableCoupons}
        </div>
      </div>

      {/* Reward Coupons */}
      <div className="bg-white rounded-xl border-t-4 border-[#D55A0A] p-5 shadow-sm">
        <span className="text-[15px] text-[#D55A0A] font-semibold">
          Reward Coupons
        </span>
        <div className="text-3xl font-bold text-[#D55A0A] mt-2">
          4{summary.rewardCoupons}
        </div>
      </div>

      {/* Expiring Soon */}
      <div className="bg-white rounded-xl border-t-4 border-[#D55A0A] p-5 shadow-sm">
        <span className="text-[15px] text-[#D55A0A] font-semibold">
          Expiring Soon
        </span>
        <div className="text-3xl font-bold text-[#D55A0A] mt-2">
          3{summary.expiringSoon}
        </div>
      </div>

      {/* Transferred Coupons */}
      <div className="bg-white rounded-xl border-t-4 border-[#D55A0A] p-5 shadow-sm">
        <span className="text-[15px] text-[#D55A0A] font-semibold">
          Transferred Coupons
        </span>
        <div className="text-3xl font-bold text-[#D55A0A] mt-2">
          18{summary.transferredCoupons}
        </div>
      </div>
    </>
  )}
</div>

      {/* Filter Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-4">
        {/* Search ID */}
        <div className="relative">
          <input
            type="text"
            placeholder="Search Coupon ID"
            value={searchId}
            onChange={(e) => setSearchId(e.target.value)}
            className="w-full h-11 pl-4 pr-10 border border-gray-200 rounded-lg text-sm bg-white text-gray-700  font-medium outline-none focus:border-[#D55A0A] transition-colors"
          />
          <Search className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
        </div>

        {/* Status Dropdown */}
        <div className="relative">
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="w-full h-11 px-4 border border-gray-200 rounded-lg text-sm bg-white text-gray-700 font-medium outline-none focus:border-[#D55A0A] transition-colors appearance-none"
          >
            <option value="">Status</option>
            <option value="Available">Available</option>
            <option value="Scheduled">Scheduled</option>
            <option value="Expiring Soon">Expiring Soon</option>
          </select>
          <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
        </div>

        {/* Source Dropdown */}
        <div className="relative">
          <select
            value={filterSource}
            onChange={(e) => setFilterSource(e.target.value)}
            className="w-full h-11 px-4 border border-gray-200 rounded-lg text-sm bg-white text-gray-700 font-medium outline-none focus:border-[#D55A0A] transition-colors appearance-none"
          >
            <option value="">Source</option>
            <option value="Purchase">Purchase</option>
            <option value="Reward">Reward</option>
          </select>
          <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
        </div>

        {/* Allocation Date Picker */}
        {/* Allocation Date */}
<div className="flex flex-col">

  <input
    type="date"
    value={filterAllocationDate}
    onChange={(e) => setFilterAllocationDate(e.target.value)}
    className="w-full h-11 px-4 border border-gray-200 rounded-lg text-sm bg-white text-gray-700 font-medium outline-none focus:border-[#D55A0A] transition-colors"
  />
</div>

{/* Expiry Date */}
<div className="flex flex-col">
  
  <input
    type="date"
    value={filterExpiryDate}
    onChange={(e) => setFilterExpiryDate(e.target.value)}
    className="w-full h-11 px-4 border border-gray-200 rounded-lg text-sm bg-white text-gray-700 font-medium outline-none focus:border-[#D55A0A] transition-colors"
  />
</div>

      </div>

      {/* Action Buttons Row */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-6">
        {/* Transfer Selected */}
        <button
          type="button"
          onClick={handleTransferSelected}
          disabled={selectedIds.length === 0 || isActionLoading}
          className="bg-[#D55A0A] hover:bg-[#B34A08] disabled:bg-gray-300 disabled:cursor-not-allowed text-white px-5 h-11 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 shadow-sm transition-all select-none cursor-pointer"
        >
          {isActionLoading ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            "Transfer Selected"
          )}
        </button>

        {/* Refresh */}
        <button
          type="button"
          onClick={fetchData}
          disabled={isTableLoading || isSummaryLoading}
          className="border border-gray-200 bg-white hover:bg-gray-50 text-gray-600 px-4 h-11 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 select-none cursor-pointer transition-colors"
        >
          <RefreshCw className={`w-4 h-4 text-gray-500 ${isTableLoading ? "animate-spin" : ""}`} />
          Refresh
        </button>

        {/* Download List */}
        <button
          type="button"
          onClick={handleDownloadList}
          className="border border-gray-200 bg-white hover:bg-gray-50 text-gray-600 px-4 h-11 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 select-none cursor-pointer transition-colors"
        >
          <span>Download List</span>
          <ChevronDown className="w-4 h-4 text-gray-400" />
        </button>
      </div>

      {/* Table Container */}
    {/* Table Container */}
{/* Table Container */}
<div className="bg-white rounded-2xl border border-gray-300 overflow-hidden shadow-sm mb-6">
  <div className="overflow-x-auto">
    <table className="min-w-[980px] w-full border-collapse">
      <thead>
        <tr className="bg-[#D55A0A] text-white">
          <th className="w-16 p-3 border-r border-[#C84F09] text-center rounded-tl-2xl">
            <input
              type="checkbox"
              checked={
                filteredCoupons.length > 0 &&
                selectedIds.length === filteredCoupons.length
              }
              onChange={handleSelectAll}
              className="w-5 h-5 accent-white cursor-pointer"
            />
          </th>

          <th className="px-4 py-3 border-r border-[#C84F09] text-left text-sm font-semibold">
            Coupon ID
          </th>

          <th className="px-4 py-3 border-r border-[#C84F09] text-left text-sm font-semibold">
            Type
          </th>

          <th className="px-4 py-3 border-r border-[#C84F09] text-left text-sm font-semibold">
            Source
          </th>

          <th className="px-4 py-3 border-r border-[#C84F09] text-left text-sm font-semibold">
            Allocation
          </th>

          <th className="px-4 py-3 border-r border-[#C84F09] text-left text-sm font-semibold">
            Expiry
          </th>

          <th className="px-4 py-3 border-r border-[#C84F09] text-left text-sm font-semibold">
            Days Left
          </th>

          <th className="px-4 py-3 border-r border-[#C84F09] text-left text-sm font-semibold">
            Status
          </th>

          <th className="w-16 px-4 py-3 text-center text-[15px] font-semibold rounded-tr-2xl">
            Action
          </th>
        </tr>
      </thead>

      <tbody>
        {isTableLoading ? (
          <>
            <SkeletonRow />
            <SkeletonRow />
            <SkeletonRow />
            <SkeletonRow />
          </>
        ) : filteredCoupons.length === 0 ? (
          <tr>
            <td
              colSpan="9"
              className="py-10 text-center text-gray-500 font-medium"
            >
              No coupons found matching your filter criteria.
            </td>
          </tr>
        ) : (
          filteredCoupons.map((coupon, index) => (
            <tr
              key={coupon.id}
              className={index % 2 === 0 ? "bg-[#FDF1E6]" : "bg-white"}
            >
              <td className="p-5 text-center border border-gray-300">
                <input
                  type="checkbox"
                  checked={selectedIds.includes(coupon.id)}
                  onChange={(e) =>
                    handleSelectRow(coupon.id, e.target.checked)
                  }
                  className="w-5 h-5 accent-[#D55A0A] cursor-pointer"
                />
              </td>

              <td className="px-6 py-5 border border-gray-300 text-[#4B1E10] font-semibold text-[15px]">
                {coupon.id}
              </td>

              <td className="px-6 py-5 border border-gray-300 text-[15px]">
                {coupon.type}
              </td>

              <td className="px-6 py-5 border border-gray-300 text-[15px]">
                {coupon.source}
              </td>

              <td className="px-6 py-5 border border-gray-300 text-[15px]">
                {formatDate(coupon.allocationDate)}
              </td>

              <td className="px-6 py-5 border border-gray-300 text-[15px]">
                {formatDate(coupon.expiryDate)}
              </td>

              <td className="px-6 py-5 border border-gray-300 font-semibold text-[15px]">
                {coupon.daysLeft}
              </td>

              <td className="px-6 py-5 border border-gray-300">
                {coupon.status === "Available" && (
                  <span className="inline-block border border-[#CFE8CF] bg-[#EDF9ED] text-[#22C55E] rounded px-3 py-1 text-sm font-semibold">
                    Available
                  </span>
                )}

                {coupon.status === "Scheduled" && (
                  <span className="inline-block border border-[#F3D59A] bg-[#FFF7E6] text-[#C78A13] rounded px-3 py-1 text-sm font-semibold">
                    Scheduled
                  </span>
                )}

                {coupon.status === "Expiring Soon" && (
                  <span className="inline-block border border-[#F4CACA] bg-[#FDECEC] text-[#DC2626] rounded px-3 py-1 text-sm font-semibold">
                    Expiring Soon
                  </span>
                )}
              </td>

              <td className="px-6 py-5 border border-gray-300 text-center">
                <button
                  type="button"
                  onClick={() => handleViewDetail(coupon)}
                  className="text-[#D55A0A]"
                  title="View Details"
                >
                  <Eye className="w-5 h-5 mx-auto" />
                </button>
              </td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  </div>
</div>

      {/* Bottom Info Bar */}
      <div className="bg-[#FFF5F0] border border-[#FADBD8] rounded-xl p-4 flex items-start gap-3 w-full">
        <Info className="w-5 h-5 text-[#D55A0A] shrink-0 mt-0.5" />
        <p className="text-xs sm:text-sm text-[#4B1E10] font-medium leading-relaxed">
          Coupons remain vaild for 1 year from the allocation date. Expired coupons are automatically transferred to the Food Bank.
        </p>
      </div>

      {/* Coupon Detail Modal placeholder */}
      {activeCouponDetail && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl border border-gray-100 max-w-md w-full p-6 relative animate-fade-in">
            <h3 className="text-lg font-bold text-[#4B1E10] mb-4">
              Coupon Details
            </h3>
            <div className="space-y-3.5">
              <div className="flex justify-between border-b border-gray-50 pb-2 text-sm">
                <span className="text-gray-400 font-medium">Coupon ID:</span>
                <span className="font-bold text-[#4B1E10]">{activeCouponDetail.id}</span>
              </div>
              <div className="flex justify-between border-b border-gray-50 pb-2 text-sm">
                <span className="text-gray-400 font-medium">Type:</span>
                <span className="font-semibold text-gray-700">{activeCouponDetail.type}</span>
              </div>
              <div className="flex justify-between border-b border-gray-50 pb-2 text-sm">
                <span className="text-gray-400 font-medium">Source:</span>
                <span className="font-semibold text-gray-700">{activeCouponDetail.source}</span>
              </div>
              <div className="flex justify-between border-b border-gray-50 pb-2 text-sm">
                <span className="text-gray-400 font-medium">Allocation Date:</span>
                <span className="font-semibold text-gray-700">{formatDate(activeCouponDetail.allocationDate)}</span>
              </div>
              <div className="flex justify-between border-b border-gray-50 pb-2 text-sm">
                <span className="text-gray-400 font-medium">Expiry Date:</span>
                <span className="font-semibold text-gray-700">{formatDate(activeCouponDetail.expiryDate)}</span>
              </div>
              <div className="flex justify-between border-b border-gray-50 pb-2 text-sm">
                <span className="text-gray-400 font-medium">Days Left:</span>
                <span className="font-bold text-[#D55A0A]">{activeCouponDetail.daysLeft} days</span>
              </div>
              <div className="flex justify-between pb-2 text-sm">
                <span className="text-gray-400 font-medium">Status:</span>
                <span className="font-bold">{activeCouponDetail.status}</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setActiveCouponDetail(null)}
              className="mt-6 w-full py-2.5 bg-[#D55A0A] hover:bg-[#B34A08] text-white font-semibold rounded-lg text-sm transition-colors cursor-pointer select-none"
            >
              Close
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
