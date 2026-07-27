import React, { useState, useEffect, useCallback, useRef } from "react";
import {
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  RotateCcw,
  Ticket,
  Eye,
  AlertCircle,
  X,
  Sparkles,
  Building2,
  Wallet,
  Star,
  Gift,
  Calendar
} from "lucide-react";
import {
  getCouponTrackingSummary,
  getCouponTrackingList,
  getCouponTrackingDetails
} from "../../services/couponTrackingService";

// ── Helpers ──────────────────────────────────────────────────────────────────
const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function toYMD(d) {
  if (!d) return "";
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function formatLabel(d) {
  if (!d) return "";
  const day = String(d.getDate()).padStart(2, "0");
  const month = MONTHS[d.getMonth()].slice(0, 3);
  const year = d.getFullYear();
  return `${day} ${month} ${year}`;
}

function sameDay(a, b) {
  return a && b && a.toDateString() === b.toDateString();
}

function getDaysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate();
}

// Monday-first weekday index (0=Mon … 6=Sun)
function weekdayIndex(date) {
  return (date.getDay() + 6) % 7;
}

// ── DateRangePicker component ─────────────────────────────────────────────────
// pickerView: "calendar" | "month" | "year"
function DateRangePicker({ startDate, endDate, onChange }) {
  const today = new Date();
  const [open, setOpen] = useState(false);
  const [pickerView, setPickerView] = useState("calendar"); // "calendar" | "month" | "year"
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  // month-picker state
  const [pickerYear, setPickerYear] = useState(today.getFullYear());
  // year-picker state: show 12 years starting from yearStart
  const [yearStart, setYearStart] = useState(Math.floor(today.getFullYear() / 12) * 12);
  // date selection
  const [from, setFrom] = useState(startDate || "");
  const [to, setTo] = useState(endDate || "");
  const [hoverDate, setHoverDate] = useState(null);
  const ref = useRef(null);

  // close on outside click
  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
        setPickerView("calendar");
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  useEffect(() => { setFrom(startDate || ""); }, [startDate]);
  useEffect(() => { setTo(endDate || ""); }, [endDate]);

  const fromDate = from ? new Date(from) : null;
  const toDate = to ? new Date(to) : null;
  const pickingTo = !!(from && !to);
  const effectiveTo = toDate || (pickingTo && hoverDate ? hoverDate : null);

  // ── Navigation helpers ────────────────────────────────────────────────────
  function prevNav() {
    if (pickerView === "calendar") {
      if (viewMonth === 0) { setViewMonth(11); setViewYear(y => y - 1); }
      else setViewMonth(m => m - 1);
    } else if (pickerView === "month") {
      setPickerYear(y => y - 1);
    } else {
      setYearStart(s => s - 12);
    }
  }
  function nextNav() {
    if (pickerView === "calendar") {
      if (viewMonth === 11) { setViewMonth(0); setViewYear(y => y + 1); }
      else setViewMonth(m => m + 1);
    } else if (pickerView === "month") {
      setPickerYear(y => y + 1);
    } else {
      setYearStart(s => s + 12);
    }
  }

  // ── Title click → drill down ──────────────────────────────────────────────
  function handleTitleClick() {
    if (pickerView === "calendar") {
      setPickerYear(viewYear);
      setYearStart(Math.floor(viewYear / 12) * 12);
      setPickerView("month");
    } else if (pickerView === "month") {
      setYearStart(Math.floor(pickerYear / 12) * 12);
      setPickerView("year");
    } else {
      setPickerView("month"); // year → back to month
    }
  }

  // ── Day selection ─────────────────────────────────────────────────────────
  function handleDayClick(dateObj) {
    const ymd = toYMD(dateObj);
    if (!from || (from && to)) {
      setFrom(ymd); setTo(""); setHoverDate(null);
    } else {
      if (dateObj < new Date(from)) { setTo(from); setFrom(ymd); }
      else setTo(ymd);
      setHoverDate(null);
    }
  }

  function inRange(dateObj) {
    if (!fromDate || !effectiveTo) return false;
    const t = dateObj.getTime();
    const lo = Math.min(fromDate.getTime(), effectiveTo.getTime());
    const hi = Math.max(fromDate.getTime(), effectiveTo.getTime());
    return t > lo && t < hi;
  }
  function isEffectiveTo(dateObj) {
    if (toDate) return sameDay(dateObj, toDate);
    if (pickingTo && hoverDate) return sameDay(dateObj, hoverDate);
    return false;
  }

  function handleApply() { onChange({ startDate: from, endDate: to }); setOpen(false); setPickerView("calendar"); }
  function handleCancel() { setFrom(startDate || ""); setTo(endDate || ""); setHoverDate(null); setOpen(false); setPickerView("calendar"); }

  // ── Calendar grid ─────────────────────────────────────────────────────────
  const DOW_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  function buildGrid(year, month) {
    const startOffset = (new Date(year, month, 1).getDay() + 6) % 7;
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const cells = [];
    for (let i = 0; i < startOffset; i++)
      cells.push({ date: new Date(year, month, 1 - (startOffset - i)), overflow: true });
    for (let d = 1; d <= daysInMonth; d++)
      cells.push({ date: new Date(year, month, d), overflow: false });
    let n = 1;
    while (cells.length < 42) cells.push({ date: new Date(year, month + 1, n++), overflow: true });
    return cells;
  }
  const grid = buildGrid(viewYear, viewMonth);

  function fullLabel(d) {
    if (!d) return null;
    return `${DOW_NAMES[d.getDay()]}, ${String(d.getDate()).padStart(2, "0")} ${MONTHS[d.getMonth()].slice(0, 3)}`;
  }

  const btnLabel = from && to
    ? `${fullLabel(fromDate)} – ${fullLabel(toDate)}`
    : from ? `${fullLabel(fromDate)} – ?` : "Select Date Range";

  // ── Nav bar title ─────────────────────────────────────────────────────────
  const navTitle = pickerView === "calendar"
    ? `${MONTHS[viewMonth]}, ${viewYear}`
    : pickerView === "month"
      ? `${pickerYear}`
      : `${yearStart} – ${yearStart + 11}`;

  // 12-year grid for year view
  const yearGrid = Array.from({ length: 12 }, (_, i) => yearStart + i);

  return (
    <div className="relative shrink-0" ref={ref}>
      {/* Trigger button */}
      <button
        type="button"
        onClick={() => { setOpen(o => !o); setPickerView("calendar"); }}
        className="flex items-center gap-1.5 h-[36px] px-3 bg-white border border-gray-300 rounded-lg text-[13px] text-gray-700 font-medium hover:border-[#D35219] focus:outline-none focus:border-[#D35219] transition-colors whitespace-nowrap cursor-pointer"
      >
        <Calendar size={14} className="text-[#D35219]" />
        {btnLabel}
        <ChevronDown size={12} className="text-gray-400 ml-0.5" />
      </button>

      {open && (
        <div className="absolute left-0 top-[42px] z-50 bg-white rounded-2xl shadow-2xl border border-gray-200 w-[320px] overflow-hidden">

          {/* FROM / TO header */}
          <div className="flex border-b border-gray-100">
            <div className="flex-1 px-4 py-3 text-center">
              <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-0.5">From</p>
              <p className={`text-[13px] font-bold ${fromDate ? "text-[#7A2E0E]" : "text-gray-300"}`}>
                {fromDate ? fullLabel(fromDate) : "—"}
              </p>
            </div>
            <div className="w-px bg-gray-100 my-2" />
            <div className="flex-1 px-4 py-3 text-center">
              <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-0.5">To</p>
              <p className={`text-[13px] font-bold ${toDate ? "text-[#7A2E0E]" : "text-gray-300"}`}>
                {toDate ? fullLabel(toDate) : "—"}
              </p>
            </div>
          </div>

          {/* Nav bar: ‹ [Title ↑/↓] › */}
          <div className="flex items-center justify-between px-4 py-3">
            <button type="button" onClick={prevNav}
              className="w-8 h-8 flex items-center justify-center rounded-full border border-gray-200 hover:bg-gray-100 transition cursor-pointer">
              <ChevronLeft size={15} className="text-gray-600" />
            </button>
            <button type="button" onClick={handleTitleClick}
              className="flex items-center gap-1 text-[14px] font-bold text-[#7A2E0E] hover:opacity-80 transition cursor-pointer">
              {navTitle}
              <ChevronDown size={13} className={`text-[#7A2E0E] transition-transform ${pickerView !== "calendar" ? "rotate-180" : ""}`} />
            </button>
            <button type="button" onClick={nextNav}
              className="w-8 h-8 flex items-center justify-center rounded-full border border-gray-200 hover:bg-gray-100 transition cursor-pointer">
              <ChevronRight size={15} className="text-gray-600" />
            </button>
          </div>

          {/* ── MONTH VIEW ── */}
          {pickerView === "month" && (
            <div className="px-5 pb-4">
              <div className="grid grid-cols-3 gap-2">
                {MONTHS.map((m, idx) => {
                  const active = idx === viewMonth && pickerYear === viewYear;
                  return (
                    <button key={m} type="button"
                      onClick={() => {
                        setViewMonth(idx);
                        setViewYear(pickerYear);
                        setPickerView("calendar");
                      }}
                      className={`h-11 rounded-xl text-[13px] font-semibold transition cursor-pointer
                        ${active ? "bg-[#7A2E0E] text-white shadow-md" : "text-[#7A2E0E] hover:bg-[#FDF2E9]"}`}>
                      {m.slice(0, 3)}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* ── YEAR VIEW ── */}
          {pickerView === "year" && (
            <div className="px-5 pb-4">
              <div className="grid grid-cols-3 gap-2">
                {yearGrid.map(yr => {
                  const active = yr === viewYear;
                  return (
                    <button key={yr} type="button"
                      onClick={() => {
                        setPickerYear(yr);
                        setPickerView("month");
                      }}
                      className={`h-11 rounded-xl text-[13px] font-semibold transition cursor-pointer
                        ${active ? "bg-[#7A2E0E] text-white shadow-md" : "text-[#7A2E0E] hover:bg-[#FDF2E9]"}`}>
                      {yr}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* ── CALENDAR VIEW ── */}
          {pickerView === "calendar" && (
            <div className="px-3 pb-3">
              {/* Weekday headers */}
              <div className="grid grid-cols-7 mb-1">
                {DAYS.map(d => (
                  <div key={d} className="text-[11px] font-bold text-[#7A2E0E] text-center py-1">{d}</div>
                ))}
              </div>
              {/* 6 rows */}
              {Array.from({ length: 6 }, (_, row) => (
                <div key={row} className="grid grid-cols-7">
                  {grid.slice(row * 7, row * 7 + 7).map(({ date: dateObj, overflow }, col) => {
                    const isFrom = sameDay(dateObj, fromDate);
                    const isTo = isEffectiveTo(dateObj);
                    const isMid = inRange(dateObj);
                    const isToday = !overflow && sameDay(dateObj, today);
                    const hasRange = !!(fromDate && effectiveTo);
                    const effToTime = effectiveTo ? effectiveTo.getTime() : null;
                    const fromTime = fromDate ? fromDate.getTime() : null;
                    const isLow = hasRange && fromTime <= effToTime ? isFrom : isTo;
                    const isHigh = hasRange && fromTime <= effToTime ? isTo : isFrom;

                    let wrapStyle = {};
                    if (isMid) wrapStyle = { background: "#FDF2E9" };
                    else if (hasRange && isLow) wrapStyle = { background: "linear-gradient(to right, transparent 50%, #FDF2E9 50%)" };
                    else if (hasRange && isHigh) wrapStyle = { background: "linear-gradient(to left,  transparent 50%, #FDF2E9 50%)" };

                    const btnCls = [
                      "relative z-10 w-8 h-8 flex items-center justify-center text-[13px] rounded-full transition-all select-none cursor-pointer font-medium",
                      isFrom || (isTo && to) ? "bg-[#7A2E0E] text-white font-bold shadow-md"
                        : isTo && !to && pickingTo ? "bg-[#7A2E0E] text-white font-bold shadow-md opacity-80"
                          : overflow ? "text-gray-300 cursor-default"
                            : isMid ? "text-[#7A2E0E] font-semibold"
                              : isToday ? "border border-[#D35219] text-[#D35219] hover:bg-[#FDF2E9]"
                                : "text-gray-700 hover:bg-[#FDF2E9] hover:text-[#D35219]"
                    ].join(" ");

                    return (
                      <div key={col} style={wrapStyle} className="relative flex items-center justify-center h-9">
                        <button type="button"
                          onClick={() => handleDayClick(dateObj)}
                          onMouseEnter={() => { if (pickingTo && !overflow) setHoverDate(dateObj); }}
                          onMouseLeave={() => { if (pickingTo) setHoverDate(null); }}
                          className={btnCls}>
                          {dateObj.getDate()}
                        </button>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          )}

          {/* Pill Cancel / Apply */}
          <div className="flex items-center gap-3 px-5 py-4 border-t border-gray-100">
            <button type="button" onClick={handleCancel}
              className="flex-1 h-[40px] rounded-full border border-gray-300 text-[13px] font-semibold text-gray-700 hover:bg-gray-50 transition cursor-pointer">
              Cancel
            </button>
            <button type="button" onClick={handleApply} disabled={!from || !to}
              className="flex-1 h-[40px] rounded-full bg-[#7A2E0E] text-white text-[13px] font-semibold hover:bg-[#6B2509] transition disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer">
              Apply
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function CouponTracking() {
  // Page state
  const [summary, setSummary] = useState({
    foodBankCoupons: 0,
    walletCoupons: 0,
    specialCoupons: 0,
    redeemedCoupons: 0
  });
  const [couponList, setCouponList] = useState([]);
  const [selectedCoupon, setSelectedCoupon] = useState(null);
  const [couponDetails, setCouponDetails] = useState(null);
  const [searchValue, setSearchValue] = useState("");
  const [filters, setFilters] = useState({
    status: "",
    type: "",
    facility: "",
    programCenter: "",
    startDate: "",
    endDate: ""
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [pageSize] = useState(5);
  const [totalItems, setTotalItems] = useState(0);

  // Modal State
  const [showDetailsModal, setShowDetailsModal] = useState(false);

  // Notification Toast state
  const [notification, setNotification] = useState(null);

  const showNotification = (message, type = "success") => {
    setNotification({ message, type });
    setTimeout(() => {
      setNotification(null);
    }, 4000);
  };

  // 1. Fetch Summary KPIs
  const fetchSummary = useCallback(async () => {
    try {
      const summaryData = await getCouponTrackingSummary();
      setSummary(summaryData);
    } catch (err) {
      const msg = err.response?.data?.detail || "Failed to fetch summary card metrics.";
      setError(msg);
    }
  }, []);

  // 2. Fetch Coupon List
  const fetchCoupons = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await getCouponTrackingList(
        currentPage,
        pageSize,
        searchValue,
        filters.status,
        filters.type,
        filters.facility,
        filters.programCenter,
        filters.startDate,
        filters.endDate
      );
      setCouponList(result.data || []);
      setTotalPages(result.totalPages || 1);
      setTotalItems(result.total || 0);
    } catch (err) {
      const msg = err.response?.data?.detail || "Failed to fetch coupon tracking records.";
      setError(msg);
      showNotification(msg, "warning");
    } finally {
      setLoading(false);
    }
  }, [currentPage, pageSize, searchValue, filters]);

  // Initial load
  useEffect(() => {
    fetchSummary();
  }, [fetchSummary]);

  useEffect(() => {
    fetchCoupons();
  }, [fetchCoupons]);

  // 3. Search coupon
  const handleSearch = (e) => {
    if (e) e.preventDefault();
    setCurrentPage(1);
    fetchCoupons();
  };

  // 4. Apply filters
  const handleApplyFilters = () => {
    setCurrentPage(1);
    fetchCoupons();
    showNotification("Filters applied successfully.", "success");
  };

  // 5. Reset filters
  const handleResetFilters = () => {
    setFilters({
      status: "",
      type: "",
      facility: "",
      programCenter: "",
      startDate: "",
      endDate: ""
    });
    setSearchValue("");
    setCurrentPage(1);
    showNotification("Filters reset.", "info");
  };

  // 6. View Details modal
  const handleViewDetails = async (coupon) => {
    try {
      setSelectedCoupon(coupon);
      const details = await getCouponTrackingDetails(coupon.id);
      setCouponDetails(details);
      setShowDetailsModal(true);
    } catch (err) {
      const msg = err.response?.data?.detail || "Failed to fetch coupon details.";
      showNotification(msg, "warning");
    }
  };

  return (
    <div className="flex-1 px-4 md:px-5 bg-[#F8F3F0] py-4 max-w-7xl mx-auto w-full space-y-4">
      {/* Toast Notification — positioned below the fixed header, under user profile */}
      {notification && (
        <div
          className={`fixed top-[72px] right-4 z-[9999] flex items-center gap-2.5 px-4 py-2.5 rounded-xl border text-sm font-semibold shadow-md transition-all duration-300 ${notification.type === "success"
              ? "bg-[#FDF2E9] border-[#D35219]/30 text-[#7A2E0E]"
              : notification.type === "warning"
                ? "bg-[#FEF0E7] border-[#C0392B]/30 text-[#7B241C]"
                : "bg-[#FEF6EE] border-[#E67E22]/30 text-[#784212]"
            }`}
        >
          <Sparkles className="w-4 h-4 flex-shrink-0 text-[#D35219]" />
          <span>{notification.message}</span>
        </div>
      )}

      {/* Breadcrumb & Header Row */}
      <div className="flex flex-row items-center justify-between gap-3 pt-2 text-left">
        <div className="w-fit">
          <h1 className="text-[31px] font-bold text-[#D35219] leading-none select-none kpi-title-header-320">
            Coupon Tracking / Coupon History
          </h1>
          <div className="h-[4px] w-full bg-[#D35219] mt-3 rounded-full mb-1.5" />
          <p className="text-[12.5px] text-gray-500 font-semibold select-none">
            Dashboard &gt; Coupon Tracking
          </p>
        </div>
      </div>

      {/* Stat KPI Cards — same style as SponsorDashboard */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 select-none">
        {[
          { id: 'foodbank', label: 'Food Bank Coupons', value: summary.foodBankCoupons, icon: Building2 },
          { id: 'wallet', label: 'Wallet Coupons', value: summary.walletCoupons, icon: Wallet },
          { id: 'special', label: 'Special Coupons', value: summary.specialCoupons, icon: Star },
          { id: 'referral', label: 'Referral / Redeemed', value: summary.redeemedCoupons, icon: Gift },
        ].map(card => {
          const Icon = card.icon;
          return (
            <article
              key={card.id}
              className="rounded-xl bg-white border border-[#e8ddd8] border-t-[3px] border-t-[#D35219] shadow-[0_2px_6px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_24px_rgba(211,82,25,0.1)] hover:-translate-y-0.5 transition-all duration-[250ms] ease-out p-4 flex flex-col justify-between cursor-default"
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[28px] font-bold leading-tight text-[#D35219]">{card.value}</span>
                  <h2 className="text-[13px] font-bold text-[#4A2E2B] mt-1 leading-snug">{card.label}</h2>
                </div>
                <div className="w-[34px] h-[34px] rounded-full bg-[#FDF2E9] flex items-center justify-center shrink-0">
                  <Icon size={16} className="text-[#D35219]" />
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Main Consolidated White Panel */}
      <div className="bg-white rounded-2xl p-5 shadow-md space-y-4">
        {/* Filters — single no-wrap row */}
        <div className="flex items-center gap-2.5 bg-gray-50 px-4 py-3 rounded-xl border border-gray-200">

          {/* Type */}
          <div className="relative flex-1 min-w-0">
            <select
              value={filters.type}
              onChange={(e) => {
                const t = e.target.value;
                setFilters(f => ({ ...f, type: t, status: t === "Special" ? "" : f.status }));
              }}
              className="w-full appearance-none bg-white border border-gray-300 rounded-lg pl-3 pr-7 text-[13px] text-gray-700 h-[40px] cursor-pointer focus:border-[#D35219] focus:outline-none font-medium"
            >
              <option value="">All Types</option>
              <option value="Food Bank">Food Bank</option>
              <option value="Wallet">Wallet</option>
              <option value="Special">Special</option>
              <option value="Redeemed/Referral">Redeemed/Referral</option>
            </select>
            <ChevronDown size={13} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
          </div>

          {/* Status */}
          <div className="relative flex-1 min-w-0">
            <select
              value={filters.status}
              disabled={filters.type === "Special"}
              onChange={(e) => setFilters(f => ({ ...f, status: e.target.value }))}
              className="w-full appearance-none bg-white border border-gray-300 rounded-lg pl-3 pr-7 text-[13px] text-gray-700 h-[40px] cursor-pointer focus:border-[#D35219] focus:outline-none disabled:bg-gray-100 disabled:text-gray-400 disabled:cursor-not-allowed font-medium"
            >
              <option value="">All Statuses</option>
              <option value="Active">Active</option>
              <option value="Transferred">Transferred</option>
              <option value="Expired">Expired</option>
              <option value="Redeemed">Redeemed</option>
            </select>
            <ChevronDown size={13} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
          </div>

          {/* Program Center */}
          <div className="relative flex-1 min-w-0">
            <select
              value={filters.programCenter}
              onChange={(e) => setFilters(f => ({ ...f, programCenter: e.target.value }))}
              className="w-full appearance-none bg-white border border-gray-300 rounded-lg pl-3 pr-7 text-[13px] text-gray-700 h-[40px] cursor-pointer focus:border-[#D35219] focus:outline-none font-medium"
            >
              <option value="">All Programs</option>
              <option value="DIVINE FOOD ARMY">DIVINE FOOD ARMY</option>
              <option value="SABARIMALA">SABARIMALA</option>
              <option value="TIRUPATI">TIRUPATI</option>
              <option value="AYYAPPAN'S FOOD ARMY">AYYAPPAN'S FOOD ARMY</option>
            </select>
            <ChevronDown size={13} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
          </div>

          {/* Facility Center */}
          <div className="relative flex-1 min-w-0">
            <select
              value={filters.facility}
              onChange={(e) => setFilters(f => ({ ...f, facility: e.target.value }))}
              className="w-full appearance-none bg-white border border-gray-300 rounded-lg pl-3 pr-7 text-[13px] text-gray-700 h-[40px] cursor-pointer focus:border-[#D35219] focus:outline-none font-medium"
            >
              <option value="">All Facilities</option>
              <option value="Tirupati Center">Tirupati Center</option>
              <option value="Sabarimala Center">Sabarimala Center</option>
              <option value="Vijayawada Center">Vijayawada Center</option>
              <option value="Hyderabad Center">Hyderabad Center</option>
              <option value="Srisailam Center">Srisailam Center</option>
            </select>
            <ChevronDown size={13} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
          </div>

          {/* Date Range */}
          <DateRangePicker
            startDate={filters.startDate}
            endDate={filters.endDate}
            onChange={({ startDate, endDate }) =>
              setFilters(f => ({ ...f, startDate, endDate }))
            }
          />

          {/* Reset — icon only, tooltip on hover */}
          <button
            type="button"
            onClick={handleResetFilters}
            title="Reset filters"
            className="h-[40px] w-[40px] flex items-center justify-center border border-gray-300 text-gray-500 bg-white rounded-lg hover:bg-gray-100 hover:text-[#D35219] hover:border-[#D35219] cursor-pointer transition-colors shrink-0"
          >
            <RotateCcw size={15} />
          </button>

          {/* Apply */}
          <button
            type="button"
            onClick={handleApplyFilters}
            className="h-[40px] px-5 bg-[#D35219] text-white rounded-lg text-[13px] font-semibold hover:bg-[#C84B1A] cursor-pointer transition-colors whitespace-nowrap shrink-0"
          >
            Apply
          </button>
        </div>

        {/* Table Results */}
        <div className="space-y-4">
          <div className="bg-white rounded-md overflow-hidden border border-gray-300 w-full shadow-xs">
            <div className="overflow-x-auto w-full">
              <table className="w-full text-left border-collapse table-auto min-w-[900px]">
                <thead>
                  <tr className="bg-[#D35219] border-b border-[#EBEBEB]">
                    <th className="py-2.5 px-4 text-[13.5px] font-bold text-white border-r border-white/20 w-[6%]">S.No</th>
                    <th className="py-2.5 px-4 text-[13.5px] font-bold text-white border-r border-white/20 w-[14%]">Coupon ID</th>
                    <th className="py-2.5 px-4 text-[13.5px] font-bold text-white border-r border-white/20 w-[18%]">Program Center</th>
                    <th className="py-2.5 px-4 text-[13.5px] font-bold text-white border-r border-white/20 w-[18%]">Facility Center</th>
                    <th className="py-2.5 px-4 text-[13.5px] font-bold text-white border-r border-white/20 w-[12%]">Date</th>
                    <th className="py-2.5 px-4 text-[13.5px] font-bold text-white border-r border-white/20 w-[12%]">Type</th>
                    <th className="py-2.5 px-4 text-[13.5px] font-bold text-white border-r border-white/20 w-[12%]">Current Status</th>
                    <th className="py-2.5 px-4 text-[13.5px] font-bold text-white w-[8%]">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EBEBEB]">
                  {loading ? (
                    <tr>
                      <td colSpan={8} className="py-12 text-center">
                        <div className="flex flex-col items-center justify-center gap-2">
                          <div className="w-8 h-8 border-4 border-[#D35219] border-t-transparent rounded-full animate-spin"></div>
                          <span className="text-xs text-gray-500 font-semibold mt-2">Loading coupon history...</span>
                        </div>
                      </td>
                    </tr>
                  ) : error ? (
                    <tr>
                      <td colSpan={8} className="py-12 text-center">
                        <div className="max-w-xs mx-auto flex flex-col items-center justify-center gap-2 text-red-600">
                          <AlertCircle size={24} />
                          <span className="text-xs font-semibold">{error}</span>
                        </div>
                      </td>
                    </tr>
                  ) : couponList.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="py-12 text-center">
                        <span className="text-xs text-gray-500 font-medium">No coupon history records found.</span>
                      </td>
                    </tr>
                  ) : (
                    couponList.map((row, index) => (
                      <tr
                        key={row.id}
                        className={`${index % 2 === 0 ? 'bg-[#F8F3F0]' : 'bg-white'} hover:bg-[#F6944B]/15 transition-colors`}
                      >
                        <td className="py-2.5 px-4 text-[13.5px] text-[#5F5F5F] font-semibold border-r border-gray-300">
                          {((currentPage - 1) * pageSize) + index + 1}
                        </td>
                        <td className="py-2.5 px-4 text-[13.5px] text-[#5F5F5F] font-mono border-r border-gray-300 font-semibold select-all">
                          {row.coupon_id}
                        </td>
                        <td className="py-2.5 px-4 text-[13.5px] text-[#5F5F5F] border-r border-gray-300 font-normal">
                          {row.program_center || "-"}
                        </td>
                        <td className="py-2.5 px-4 text-[13.5px] text-[#5F5F5F] border-r border-gray-300 font-normal">
                          {row.facility_center || "-"}
                        </td>
                        <td className="py-2.5 px-4 text-[13.5px] text-[#5F5F5F] border-r border-gray-300 font-normal font-mono">
                          {row.purchased_date || "-"}
                        </td>
                        <td className="py-2.5 px-4 text-[13.5px] text-[#5F5F5F] border-r border-gray-300 font-normal">
                          {row.coupon_type}
                        </td>
                        <td className="py-2.5 px-4 text-[13.5px] border-r border-gray-300 text-center font-normal">
                          {row.coupon_status ? (
                            <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-bold ${["available", "active", "unused"].includes(row.coupon_status.toLowerCase())
                                ? "bg-green-50 text-green-700 border border-green-200"
                                : row.coupon_status.toLowerCase() === "transferred"
                                  ? "bg-blue-50 text-blue-700 border border-blue-200"
                                  : row.coupon_status.toLowerCase() === "redeemed"
                                    ? "bg-orange-50 text-[#D35219] border border-orange-200"
                                    : "bg-red-50 text-red-700 border border-red-200"
                              }`}>
                              {row.coupon_status}
                            </span>
                          ) : (
                            <span className="text-gray-400 font-medium">-</span>
                          )}
                        </td>
                        <td className="py-2.5 px-4 text-[13.5px] text-center font-normal">
                          <button
                            onClick={() => handleViewDetails(row)}
                            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#D35219] hover:text-[#C84B1A] transition-colors border border-orange-200 rounded-lg px-2.5 py-1 hover:bg-orange-50/50 cursor-pointer"
                          >
                            <Eye size={12} />
                            View Details
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Table Footer: Info & Pagination */}
          {!loading && !error && couponList.length > 0 && (
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 pt-1 text-left">
              <div className="text-[13px] text-gray-600 font-medium">
                Showing <span className="font-semibold text-gray-800">{((currentPage - 1) * pageSize) + 1}</span> to{" "}
                <span className="font-semibold text-gray-800">
                  {Math.min(currentPage * pageSize, totalItems)}
                </span>{" "}
                of <span className="font-semibold text-gray-800">{totalItems}</span> entries
              </div>

              <div className="flex items-center gap-1 self-center">
                <button
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className="p-1.5 rounded-lg border border-gray-300 text-gray-500 bg-white hover:bg-gray-50 transition disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                >
                  <ChevronLeft size={16} />
                </button>

                <span className="text-[13px] font-semibold text-gray-700 px-3">
                  Page {currentPage} of {totalPages}
                </span>

                <button
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className="p-1.5 rounded-lg border border-gray-300 text-gray-500 bg-white hover:bg-gray-50 transition disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* View Details Modal */}
      {showDetailsModal && couponDetails && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <div className="w-full max-w-lg bg-white rounded-2xl overflow-hidden shadow-2xl border border-gray-200 animate-slide-in text-left">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-gray-100 bg-[#F8F3F0] px-6 py-4">
              <div className="flex items-center gap-2">
                <Ticket className="text-[#D35219]" size={20} />
                <h3 className="text-[16px] font-bold text-gray-800">Coupon Details - {couponDetails.coupon_id || "-"}</h3>
              </div>
              <button
                onClick={() => setShowDetailsModal(false)}
                className="text-gray-500 hover:text-gray-800 transition-colors p-1 hover:bg-gray-100 rounded-full cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-0.5">
                  <span className="text-xs font-bold text-gray-400 uppercase">Coupon ID</span>
                  <p className="text-[14px] text-gray-700 font-semibold">{couponDetails.coupon_id || "-"}</p>
                </div>
                <div className="space-y-0.5">
                  <span className="text-xs font-bold text-gray-400 uppercase">Type</span>
                  <p className="text-[14px] text-gray-700 font-semibold">{couponDetails.coupon_type || "-"}</p>
                </div>
                <div className="space-y-0.5">
                  <span className="text-xs font-bold text-gray-400 uppercase">Source</span>
                  <p className="text-[14px] text-gray-700 font-semibold">{couponDetails.coupon_source || "-"}</p>
                </div>
                <div className="space-y-0.5">
                  <span className="text-xs font-bold text-gray-400 uppercase">Program Center</span>
                  <p className="text-[14px] text-gray-700 font-semibold">{couponDetails.program_center || "-"}</p>
                </div>
                <div className="space-y-0.5">
                  <span className="text-xs font-bold text-gray-400 uppercase">Facility Center</span>
                  <p className="text-[14px] text-gray-700 font-semibold">{couponDetails.facility_center || "-"}</p>
                </div>
                <div className="space-y-0.5">
                  <span className="text-xs font-bold text-gray-400 uppercase">Purchased Date</span>
                  <p className="text-[14px] text-gray-700 font-semibold">{couponDetails.purchased_date || "-"}</p>
                </div>
                {couponDetails.expiry_date && (
                  <div className="space-y-0.5">
                    <span className="text-xs font-bold text-gray-400 uppercase">Expiry Date</span>
                    <p className="text-[14px] text-gray-700 font-semibold">{couponDetails.expiry_date}</p>
                  </div>
                )}
                {couponDetails.occasion_type && (
                  <div className="space-y-0.5">
                    <span className="text-xs font-bold text-gray-400 uppercase">Occasion</span>
                    <p className="text-[14px] text-gray-700 font-semibold">{couponDetails.occasion_type}</p>
                  </div>
                )}
                {couponDetails.occasion_date && (
                  <div className="space-y-0.5">
                    <span className="text-xs font-bold text-gray-400 uppercase">Occasion Date</span>
                    <p className="text-[14px] text-gray-700 font-semibold">{couponDetails.occasion_date}</p>
                  </div>
                )}
                {couponDetails.coupon_status && (
                  <div className="space-y-0.5">
                    <span className="text-xs font-bold text-gray-400 uppercase">Current Status</span>
                    <div className="mt-1">
                      <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-bold ${["available", "active", "unused"].includes(couponDetails.coupon_status.toLowerCase())
                          ? "bg-green-50 text-green-700 border border-green-200"
                          : couponDetails.coupon_status.toLowerCase() === "transferred"
                            ? "bg-blue-50 text-blue-700 border border-blue-200"
                            : couponDetails.coupon_status.toLowerCase() === "redeemed"
                              ? "bg-orange-50 text-[#D35219] border border-orange-200"
                              : "bg-red-50 text-red-700 border border-red-200"
                        }`}>
                        {couponDetails.coupon_status}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* Modal Footer */}
              <div className="flex justify-end border-t border-gray-100 pt-4 mt-2">
                <button
                  type="button"
                  onClick={() => setShowDetailsModal(false)}
                  className="px-5 py-2 bg-[#D35219] text-white rounded-xl font-semibold hover:bg-[#C84B1A] transition text-sm cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
