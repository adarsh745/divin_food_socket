import React, { useState, useRef, useEffect } from "react";
import {
    Search,
    Plus,
    ArrowUpDown,
    ChevronLeft,
    ChevronRight,
    ChevronDown,
    Calendar,
} from "lucide-react";

// ─── Mock Data ────────────────────────────────────────────────────────────────
const DATA = [
    { id: 1, sponsor: "Srinivas", couponsBought: 1, amount: 105, paymentType: "Cash", transactionId: "TX123", receiptNo: "T1qeVtJfbRikTO", date: "2026-06-15", pilgrimCenter: "Tirupati", state: "Andhra Pradesh", district: "Chittoor" },
    { id: 2, sponsor: "Raghunathareddy", couponsBought: 1, amount: 105, paymentType: "Online", transactionId: "TX124", receiptNo: "T1JmK0S8hfKz29C", date: "2026-06-15", pilgrimCenter: "Vijayawada", state: "Andhra Pradesh", district: "NTR" },
    { id: 3, sponsor: "V Naresh", couponsBought: 1, amount: 105, paymentType: "Cash", transactionId: "TX125", receiptNo: "T0ddwFmC8MAjN", date: "2026-06-12", pilgrimCenter: "Tirupati", state: "Andhra Pradesh", district: "Chittoor" },
    { id: 4, sponsor: "Ashok", couponsBought: 1, amount: 105, paymentType: "Card", transactionId: "TX126", receiptNo: "SzGGHVvGWiLRvJ", date: "2026-06-08", pilgrimCenter: "Hyderabad", state: "Telangana", district: "Hyderabad" },
    { id: 5, sponsor: "Amit jain", couponsBought: 1, amount: 105, paymentType: "Online", transactionId: "TX127", receiptNo: "SwQC5lcwGI8P01", date: "2026-06-01", pilgrimCenter: "Srisailam", state: "Andhra Pradesh", district: "Nandyal" },
    { id: 6, sponsor: "Jampala Raju", couponsBought: 11, amount: 1155, paymentType: "Cash", transactionId: "TX128", receiptNo: "SwO8gMZd6VgeV0k", date: "2026-06-01", pilgrimCenter: "Tirupati", state: "Andhra Pradesh", district: "Chittoor" },
    { id: 7, sponsor: "Jampala Raju", couponsBought: 21, amount: 2205, paymentType: "Card", transactionId: "TX129", receiptNo: "SwNzgOfEPLkp39", date: "2026-06-01", pilgrimCenter: "Tirupati", state: "Andhra Pradesh", district: "Chittoor" },
    { id: 8, sponsor: "Narasimha illuru", couponsBought: 1, amount: 105, paymentType: "Online", transactionId: "TX130", receiptNo: "SpEDVDvITeJg", date: "2025-05-14", pilgrimCenter: "Vijayawada", state: "Andhra Pradesh", district: "NTR" },
    { id: 9, sponsor: "B Rmanjaneyulu", couponsBought: 2, amount: 210, paymentType: "Online", transactionId: "TX131", receiptNo: "31647a", date: "2026-05-10", pilgrimCenter: "Srisailam", state: "Andhra Pradesh", district: "Nandyal" },
    { id: 10, sponsor: "G Jagadeeswara reddy", couponsBought: 10, amount: 1050, paymentType: "Cash", transactionId: "TX132", receiptNo: "31647", date: "2026-05-10", pilgrimCenter: "Hyderabad", state: "Telangana", district: "Hyderabad" },
    { id: 11, sponsor: "Srinivas", couponsBought: 1, amount: 105, paymentType: "Cash", transactionId: "TX123", receiptNo: "T1qeVtJfbRikTO", date: "2026-06-15", pilgrimCenter: "Tirupati", state: "Andhra Pradesh", district: "Chittoor" },
    { id: 12, sponsor: "Raghunathareddy", couponsBought: 1, amount: 105, paymentType: "Online", transactionId: "TX124", receiptNo: "T1JmK0S8hfKz29C", date: "2026-06-15", pilgrimCenter: "Vijayawada", state: "Andhra Pradesh", district: "NTR" },
    { id: 13, sponsor: "Raghunathareddy", couponsBought: 1, amount: 105, paymentType: "Online", transactionId: "TX124", receiptNo: "T1JmK0S8hfKz29C", date: "2026-06-15", pilgrimCenter: "Vijayawada", state: "Andhra Pradesh", district: "NTR" },
    { id: 14, sponsor: "Raghunathareddy", couponsBought: 1, amount: 105, paymentType: "Online", transactionId: "TX124", receiptNo: "T1JmK0S8hfKz29C", date: "2026-06-15", pilgrimCenter: "Vijayawada", state: "Andhra Pradesh", district: "NTR" },
    { id: 15, sponsor: "Raghunathareddy", couponsBought: 1, amount: 105, paymentType: "Online", transactionId: "TX124", receiptNo: "T1JmK0S8hfKz29C", date: "2026-06-15", pilgrimCenter: "Vijayawada", state: "Andhra Pradesh", district: "NTR" },
    { id: 16, sponsor: "Raghunathareddy", couponsBought: 1, amount: 105, paymentType: "Online", transactionId: "TX124", receiptNo: "T1JmK0S8hfKz29C", date: "2026-06-15", pilgrimCenter: "Vijayawada", state: "Andhra Pradesh", district: "NTR" },
    { id: 17, sponsor: "Raghunathareddy", couponsBought: 1, amount: 105, paymentType: "Online", transactionId: "TX124", receiptNo: "T1JmK0S8hfKz29C", date: "2026-06-15", pilgrimCenter: "Vijayawada", state: "Andhra Pradesh", district: "NTR" },
    { id: 18, sponsor: "Raghunathareddy", couponsBought: 1, amount: 105, paymentType: "Online", transactionId: "TX124", receiptNo: "T1JmK0S8hfKz29C", date: "2026-06-15", pilgrimCenter: "Vijayawada", state: "Andhra Pradesh", district: "NTR" },
    { id: 19, sponsor: "Raghunathareddy", couponsBought: 1, amount: 105, paymentType: "Online", transactionId: "TX124", receiptNo: "T1JmK0S8hfKz29C", date: "2026-06-15", pilgrimCenter: "Vijayawada", state: "Andhra Pradesh", district: "NTR" },
    { id: 20, sponsor: "Raghunathareddy", couponsBought: 1, amount: 105, paymentType: "Online", transactionId: "TX124", receiptNo: "T1JmK0S8hfKz29C", date: "2026-06-15", pilgrimCenter: "Vijayawada", state: "Andhra Pradesh", district: "NTR" },
    { id: 21, sponsor: "Raghunathareddy", couponsBought: 1, amount: 105, paymentType: "Online", transactionId: "TX124", receiptNo: "T1JmK0S8hfKz29C", date: "2026-06-15", pilgrimCenter: "Vijayawada", state: "Andhra Pradesh", district: "NTR" },
    { id: 22, sponsor: "Raghunathareddy", couponsBought: 1, amount: 105, paymentType: "Online", transactionId: "TX124", receiptNo: "T1JmK0S8hfKz29C", date: "2026-06-15", pilgrimCenter: "Vijayawada", state: "Andhra Pradesh", district: "NTR" },
];

// ─── Column definitions ────────────────────────────────────────────────────────
const COLS = [
    { key: "id", label: "#", sortable: true },
    { key: "sponsor", label: "Sponsor", sortable: true },
    { key: "couponsBought", label: "Coupons Bought", sortable: true },
    { key: "amount", label: "Amount", sortable: true },
    { key: "paymentType", label: "Payment Type", sortable: true },
    { key: "transactionId", label: "Transaction ID", sortable: true },
    { key: "receiptNo", label: "Receipt No", sortable: true },
    { key: "date", label: "Receipt No", sortable: true },
];

// ─── Filter label ─────────────────────────────────────────────────────────────
function FL({ children }) {
    return (
        <label className="block text-[14px] font-bold text-gray-700 mb-1.5">
            {children}
        </label>
    );
}

// ─── FilterSelect ─────────────────────────────────────────────────────────────
function FilterSelect({ label, value, onChange, options, placeholder }) {
    return (
        <div>
            <FL>{label}</FL>
            <div className="relative">
                <select
                    value={value}
                    onChange={onChange}
                    className="w-full appearance-none border border-gray-200 rounded-md px-3 pr-8 bg-[#FAF0E6] min-h-[38px] text-[14px] text-gray-700 outline-none cursor-pointer focus:border-[#D35219] transition-colors"
                >
                    <option value="">{placeholder}</option>
                    {options.map(o => <option key={o} value={o}>{o}</option>)}
                </select>
                <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
            </div>
        </div>
    );
}

// ─── FilterDate (Custom Calendar) ─────────────────────────────────────────────
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const DAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
const CAL_SIDEBAR = '#691E0B';
const CAL_ICON_BG = '#FDE9D9';
const CAL_BEIGE = '#F5DDD4';

function getDaysInMonth(y, m) { return new Date(y, m + 1, 0).getDate(); }
function getFirstDayOfWeek(y, m) { return new Date(y, m, 1).getDay(); }

function CalendarDropdown({ selected, onSelect, onClose, buttonRef }) {
    const today = new Date();
    const [viewYear, setViewYear] = useState(selected.getFullYear());
    const [viewMonth, setViewMonth] = useState(selected.getMonth());
    const [view, setView] = useState('days');
    const [yearBase, setYearBase] = useState(Math.floor(selected.getFullYear() / 12) * 12);
    const [dropPos, setDropPos] = useState({ top: 60, left: 16, width: 280 });

    useEffect(() => {
        if (buttonRef?.current) {
            const rect = buttonRef.current.getBoundingClientRect();
            const calWidth = Math.min(280, window.innerWidth - 32);
            let leftPos = rect.left;
            
            // Constrain to right edge
            if (leftPos + calWidth > window.innerWidth - 16) {
                leftPos = window.innerWidth - calWidth - 16;
            }
            // Constrain to left edge
            if (leftPos < 16) {
                leftPos = 16;
            }

            setDropPos({ top: rect.bottom + 8, left: leftPos, width: calWidth });
        }
    }, [buttonRef]);

    const daysInMonth = getDaysInMonth(viewYear, viewMonth);
    const firstWeekDay = getFirstDayOfWeek(viewYear, viewMonth);
    const cells = [];
    for (let i = 0; i < firstWeekDay; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) cells.push(d);

    const prevMonth = () => { if (viewMonth === 0) { setViewMonth(11); setViewYear(y => y - 1); } else setViewMonth(m => m - 1); };
    const nextMonth = () => { if (viewMonth === 11) { setViewMonth(0); setViewYear(y => y + 1); } else setViewMonth(m => m + 1); };
    const isSelected = d => d && selected.getDate() === d && selected.getMonth() === viewMonth && selected.getFullYear() === viewYear;
    const isToday = d => d && today.getDate() === d && today.getMonth() === viewMonth && today.getFullYear() === viewYear;

    const years = Array.from({ length: 12 }, (_, i) => yearBase + i);

    return (
        <div
            className="fixed z-[9999] bg-white rounded-2xl p-4 shadow-[0_12px_40px_rgba(105,30,11,0.18)]"
            style={{ top: dropPos.top, left: dropPos.left, width: dropPos.width, border: '1.5px solid #D35219' }}
        >
            {/* Header */}
            <div className="flex items-center justify-between mb-3">
                <button type="button" onClick={() => { if (view === 'days') prevMonth(); else if (view === 'years') setYearBase(y => y - 12); }}
                    className="p-1 rounded-lg flex items-center cursor-pointer bg-transparent border-none" style={{ color: CAL_SIDEBAR }}>
                    <ChevronLeft size={18} />
                </button>
                <div className="flex gap-1">
                    <button type="button" onClick={() => setView(v => v === 'months' ? 'days' : 'months')}
                        className="font-bold text-[15px] px-2 py-0.5 rounded-lg border-none cursor-pointer"
                        style={{ backgroundColor: view === 'months' ? CAL_ICON_BG : 'transparent', color: CAL_SIDEBAR }}>
                        {MONTHS[viewMonth]}
                    </button>
                    <button type="button" onClick={() => setView(v => v === 'years' ? 'days' : 'years')}
                        className="font-bold text-[15px] px-2 py-0.5 rounded-lg border-none cursor-pointer"
                        style={{ backgroundColor: view === 'years' ? CAL_ICON_BG : 'transparent', color: CAL_SIDEBAR }}>
                        {viewYear}
                    </button>
                </div>
                <button type="button" onClick={() => { if (view === 'days') nextMonth(); else if (view === 'years') setYearBase(y => y + 12); }}
                    className="p-1 rounded-lg flex items-center cursor-pointer bg-transparent border-none" style={{ color: CAL_SIDEBAR }}>
                    <ChevronRight size={18} />
                </button>
            </div>

            {/* Month picker */}
            {view === 'months' && (
                <div className="grid grid-cols-3 gap-1.5 mb-2">
                    {MONTHS.map((m, i) => (
                        <button type="button" key={m} onClick={() => { setViewMonth(i); setView('days'); }}
                            className="border-none rounded-[10px] py-2 px-1 text-[13px] cursor-pointer transition-colors"
                            style={{ fontWeight: viewMonth === i ? 700 : 400, background: viewMonth === i ? CAL_SIDEBAR : 'transparent', color: viewMonth === i ? '#fff' : CAL_SIDEBAR }}
                            onMouseEnter={e => { if (viewMonth !== i) e.currentTarget.style.background = CAL_BEIGE; }}
                            onMouseLeave={e => { if (viewMonth !== i) e.currentTarget.style.background = 'transparent'; }}
                        >{m.slice(0, 3)}</button>
                    ))}
                </div>
            )}

            {/* Year picker */}
            {view === 'years' && (
                <div className="grid grid-cols-4 gap-1.5 mb-2">
                    {years.map(y => (
                        <button type="button" key={y} onClick={() => { setViewYear(y); setView('months'); }}
                            className="border-none rounded-[10px] py-2 px-1 text-[13px] cursor-pointer transition-colors"
                            style={{ fontWeight: viewYear === y ? 700 : 400, background: viewYear === y ? CAL_SIDEBAR : 'transparent', color: viewYear === y ? '#fff' : CAL_SIDEBAR }}
                            onMouseEnter={e => { if (viewYear !== y) e.currentTarget.style.background = CAL_BEIGE; }}
                            onMouseLeave={e => { if (viewYear !== y) e.currentTarget.style.background = 'transparent'; }}
                        >{y}</button>
                    ))}
                </div>
            )}

            {/* Day picker */}
            {view === 'days' && (
                <>
                    <div className="grid grid-cols-7 gap-0.5 mb-1">
                        {DAYS.map(d => <div key={d} className="text-center text-[11px] font-semibold py-0.5" style={{ color: '#6B5750' }}>{d}</div>)}
                    </div>
                    <div className="grid grid-cols-7 gap-0.5">
                        {cells.map((d, i) => (
                            <button type="button" key={i} disabled={!d}
                                onClick={() => { if (d) { onSelect(new Date(viewYear, viewMonth, d)); onClose(); } }}
                                className="w-full aspect-square border-none rounded-lg text-[13px] cursor-pointer transition-colors"
                                style={{
                                    fontWeight: isSelected(d) ? 700 : 400,
                                    background: isSelected(d) ? CAL_SIDEBAR : isToday(d) ? CAL_ICON_BG : 'transparent',
                                    color: isSelected(d) ? '#fff' : isToday(d) ? '#D35219' : d ? CAL_SIDEBAR : 'transparent',
                                    cursor: d ? 'pointer' : 'default',
                                }}
                                onMouseEnter={e => { if (d && !isSelected(d)) e.currentTarget.style.background = CAL_BEIGE; }}
                                onMouseLeave={e => { if (d && !isSelected(d)) e.currentTarget.style.background = 'transparent'; }}
                            >{d || ''}</button>
                        ))}
                    </div>
                </>
            )}

            <div className="mt-3 text-center">
                <button type="button" onClick={() => { onSelect(today); onClose(); }}
                    className="text-[12px] font-semibold text-[#D35219] border-none rounded-lg px-3.5 py-1 cursor-pointer"
                    style={{ background: CAL_ICON_BG }}
                >Today</button>
            </div>
        </div>
    );
}

function FilterDate({ label, value, onChange }) {
    const [showCal, setShowCal] = useState(false);
    const calRef = useRef(null);
    const btnRef = useRef(null);

    const dateObj = value ? new Date(value) : new Date();
    const dateLabel = value ? dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'Select Date';

    useEffect(() => {
        const handler = e => { if (calRef.current && !calRef.current.contains(e.target)) setShowCal(false); };
        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, []);

    const handleSelect = (d) => {
        const yyyy = d.getFullYear();
        const mm = String(d.getMonth() + 1).padStart(2, '0');
        const dd = String(d.getDate()).padStart(2, '0');
        onChange({ target: { value: `${yyyy}-${mm}-${dd}` } });
        setShowCal(false);
    };

    return (
        <div ref={calRef}>
            <FL>{label}</FL>
            <div className="relative">
                <button
                    ref={btnRef}
                    type="button"
                    onClick={() => setShowCal(v => !v)}
                    className={`w-full flex items-center justify-between border border-gray-200 rounded-md px-3 bg-[#FAF0E6] min-h-[38px] text-[14px] outline-none cursor-pointer focus:border-[#D35219] transition-colors ${value ? 'text-gray-700' : 'text-gray-500'}`}
                >
                    <span>{dateLabel}</span>
                    <Calendar size={14} className="text-gray-500" />
                </button>
                {showCal && (
                    <CalendarDropdown
                        selected={dateObj}
                        onSelect={handleSelect}
                        onClose={() => setShowCal(false)}
                        buttonRef={btnRef}
                    />
                )}
            </div>
        </div>
    );
}

// Fixed rows per page — never changes
const PAGE_SIZE = 10;

// ─── Page Component ───────────────────────────────────────────────────────────
export default function CouponPurchasedReport() {
    // totalToShow: admin-entered number of total records to display across all pages
    const [totalToShow, setTotalToShow] = useState(10);
    const [search, setSearch] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [sortKey, setSortKey] = useState("");
    const [sortDir, setSortDir] = useState("asc");

    const [filterDate, setFilterDate] = useState("");
    const [filterSponsor, setFilterSponsor] = useState("");
    const [filterPilgrim, setFilterPilgrim] = useState("");
    const [filterState, setFilterState] = useState("");
    const [filterDistrict, setFilterDistrict] = useState("");

    // Unique dropdown options
    const sponsorsList = [...new Set(DATA.map(r => r.sponsor))];
    const pilgrimList = [...new Set(DATA.map(r => r.pilgrimCenter))];
    const stateList = [...new Set(DATA.map(r => r.state))];
    const districtList = [...new Set(DATA.map(r => r.district))];

    // Helper: reset page on filter change
    const mkChange = setter => e => { setter(e.target.value); setCurrentPage(1); };

    // Filter
    const filtered = DATA.filter(r => {
        const q = search.toLowerCase();
        if (q && !r.sponsor.toLowerCase().includes(q) && !r.receiptNo.toLowerCase().includes(q)) return false;
        if (filterDate && r.date !== filterDate) return false;
        if (filterSponsor && r.sponsor !== filterSponsor) return false;
        if (filterPilgrim && r.pilgrimCenter !== filterPilgrim) return false;
        if (filterState && r.state !== filterState) return false;
        if (filterDistrict && r.district !== filterDistrict) return false;
        return true;
    });

    // Sort
    const sorted = [...filtered].sort((a, b) => {
        if (!sortKey) return 0;
        const va = a[sortKey] ?? ""; const vb = b[sortKey] ?? "";
        if (va < vb) return sortDir === "asc" ? -1 : 1;
        if (va > vb) return sortDir === "asc" ? 1 : -1;
        return 0;
    });

    // Limit total records shown to what admin typed, then paginate by PAGE_SIZE=10
    const capped = sorted.slice(0, Math.max(1, totalToShow));
    const totalPages = Math.max(1, Math.ceil(capped.length / PAGE_SIZE));
    const paged = capped.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

    const handleSort = key => {
        if (sortKey === key) setSortDir(d => d === "asc" ? "desc" : "asc");
        else { setSortKey(key); setSortDir("asc"); }
    };

    const startEntry = capped.length === 0 ? 0 : (currentPage - 1) * PAGE_SIZE + 1;
    const endEntry = Math.min(currentPage * PAGE_SIZE, capped.length);

    return (
        <>
            {/* Page title */}
            <div className="mb-5 px-4 sm:px-0">
                <h1 className="m-0 text-[24px] sm:text-[28px] font-bold text-[#D35219] leading-tight">
                    Coupon Purchased Report
                </h1>
                <div className="mt-2 h-1 w-[72px] rounded-full bg-[#D35219]" />
            </div>

            {/* ════════════════════════════════════════════
          SINGLE COMBINED WHITE CARD
      ════════════════════════════════════════════ */}
            <div className="bg-white rounded-[10px] border border-gray-200 shadow-sm overflow-hidden">

                {/* ── Filter Row 1 : Date | Sponsor ── */}
                <div className="grid grid-cols-1 sm:grid-cols-[1fr_2fr] gap-4 sm:gap-5 px-4 sm:px-6 pt-4 sm:pt-5 pb-3">
                    <FilterDate
                        label="Filter by Date"
                        value={filterDate}
                        onChange={e => { setFilterDate(e.target.value); setCurrentPage(1); }}
                    />
                    <FilterSelect
                        label="Filter by Sponsor"
                        value={filterSponsor}
                        onChange={mkChange(setFilterSponsor)}
                        options={sponsorsList}
                        placeholder="Sponsor"
                    />
                </div>

                {/* ── Filter Row 2 : Pilgrim | State | District | +New ── */}
                <div className="flex flex-col md:flex-row md:items-end gap-4 px-4 sm:px-6 pb-4 sm:pb-[18px]">
                    <div className="flex-1">
                        <FilterSelect
                            label="Filter by Pilgrim Center"
                            value={filterPilgrim}
                            onChange={mkChange(setFilterPilgrim)}
                            options={pilgrimList}
                            placeholder="Pilgrim Center"
                        />
                    </div>
                    <div className="flex-1">
                        <FilterSelect
                            label="Filter by State"
                            value={filterState}
                            onChange={mkChange(setFilterState)}
                            options={stateList}
                            placeholder="State"
                        />
                    </div>
                    <div className="flex-1">
                        <FilterSelect
                            label="Filter by District"
                            value={filterDistrict}
                            onChange={mkChange(setFilterDistrict)}
                            options={districtList}
                            placeholder="District"
                        />
                    </div>
                    {/* + New button — sits to the right of row 2, aligned to bottom */}
                    <button
                        className="w-full md:w-auto inline-flex justify-center items-center gap-1.5 px-[18px] h-[38px] bg-[#D35219] hover:bg-[#B8451A] text-white border-none rounded-lg text-[14px] font-semibold cursor-pointer transition-colors shrink-0 whitespace-nowrap"
                    >
                        <Plus size={14} />
                        New
                    </button>
                </div>

                {/* ── Divider ── */}
                <div className="border-t border-gray-200" />

                {/* ── Toolbar : Show N entries | Search ── */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 px-4 sm:px-6 py-2.5">
                    {/* Show entries select */}
                    <div className="flex items-center gap-1.5 text-[14px]">
                        <span className="font-semibold text-[#D35219]">Show</span>
                        <div className="relative inline-block">
                            <select
                                value={totalToShow}
                                onChange={e => { setTotalToShow(Number(e.target.value)); setCurrentPage(1); }}
                                className="appearance-none bg-white border border-gray-300 rounded-[4px] pl-2.5 pr-7 py-1 text-xs font-semibold text-gray-700 focus:outline-hidden focus:border-[#D35219] cursor-pointer"
                            >
                                <option value={10}>10</option>
                                <option value={25}>25</option>
                                <option value={50}>50</option>
                                <option value={100}>100</option>
                            </select>
                            <svg className="absolute right-1.5 top-1/2 -translate-y-1/2 w-3 h-3 text-gray-400 pointer-events-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M8 9l4-4 4 4M8 15l4 4 4-4"/></svg>
                        </div>
                        <span className="font-semibold text-[#D35219]">entries</span>
                    </div>

                    {/* Search input */}
                    <div className="relative w-full sm:w-60">
                        <input
                            value={search}
                            onChange={e => { setSearch(e.target.value); setCurrentPage(1); }}
                            placeholder="Search"
                            className="w-full bg-white border border-gray-300 rounded-[4px] pl-3 pr-8 py-1.5 text-[13px] focus:outline-hidden focus:border-[#D35219] h-[32px]"
                        />
                        <Search className="absolute right-2.5 top-[9px] w-3.5 h-3.5 text-gray-400" />
                    </div>
                </div>

                {/* ── Table ── */}
                <div className="bg-white rounded-md overflow-hidden border border-gray-500 mx-4 sm:mx-6 mb-4">
                    <div className="overflow-x-auto w-full">
                        <table className="w-full text-left border-collapse table-auto min-w-[950px]">
                            <thead>
                                <tr className="bg-[#FAF0E6]/30 border-b border-gray-400">
                                    {COLS.map(col => (
                                        <th
                                            key={col.key}
                                            onClick={() => col.sortable && handleSort(col.key)}
                                            className="py-2 px-3 text-[13px] font-bold text-gray-700 border-r border-gray-200 last:border-r-0 cursor-pointer select-none hover:bg-gray-50/50 transition-colors"
                                        >
                                            <div className="flex items-center justify-between gap-1">
                                                <span>{col.label}</span>
                                                <ArrowUpDown
                                                    size={12}
                                                    className={sortKey === col.key ? "text-[#D35219] shrink-0" : "text-gray-300 shrink-0"}
                                                    style={{ opacity: sortKey === col.key ? 1 : 0.5 }}
                                                />
                                            </div>
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-300">
                                {paged.length === 0 ? (
                                    <tr>
                                        <td colSpan={COLS.length} className="py-12 text-center">
                                            <div className="max-w-xs mx-auto flex flex-col items-center gap-2 px-4">
                                                <div className="w-10 h-10 rounded-full bg-[#FAF0E6] flex items-center justify-center text-[#D35219]">
                                                    <Search className="w-5 h-5" />
                                                </div>
                                                <h3 className="font-semibold text-gray-800 text-[13.5px]">No Records Found</h3>
                                                <p className="text-xs text-gray-500">Try adjusting your filters or search keywords.</p>
                                            </div>
                                        </td>
                                    </tr>
                                ) : (
                                    paged.map((row, idx) => (
                                        <tr
                                            key={row.id}
                                            className={`${idx % 2 === 0 ? 'bg-[#FAF0E6]' : 'bg-white'} hover:bg-orange-100`}
                                        >
                                            <td className="py-2.5 px-3 text-[13px] text-gray-600 border-r border-gray-200 last:border-r-0 font-medium">{row.id}</td>
                                            <td className="py-2.5 px-3 text-[13px] text-gray-800 border-r border-gray-200 last:border-r-0 font-medium break-words">{row.sponsor}</td>
                                            <td className="py-2.5 px-3 text-[13px] text-gray-600 border-r border-gray-200 last:border-r-0 text-center font-semibold">{row.couponsBought}</td>
                                            <td className="py-2.5 px-3 text-[13px] text-gray-600 border-r border-gray-200 last:border-r-0 font-mono">{row.amount}</td>
                                            <td className="py-2.5 px-3 text-[13px] text-gray-600 border-r border-gray-200 last:border-r-0">{row.paymentType}</td>
                                            <td className="py-2.5 px-3 text-[13px] text-gray-600 border-r border-gray-200 last:border-r-0">{row.transactionId}</td>
                                            <td className="py-2.5 px-3 text-[13px] text-gray-600 border-r border-gray-200 last:border-r-0">{row.receiptNo}</td>
                                            <td className="py-2.5 px-3 text-[13px] text-gray-600 border-r border-gray-200 last:border-r-0">{row.date}</td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* ── Pagination footer ── */}
                {capped.length > 0 && (
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 px-4 sm:px-6 py-2.5 mb-2">
                        <div className="text-[13px] text-gray-600 font-medium text-center sm:text-left">
                            Showing {startEntry} to {endEntry} of {sorted.length} entries
                        </div>
                        <div className="flex items-center gap-1 self-end sm:self-auto">
                            <button
                                disabled={currentPage === 1}
                                onClick={() => setCurrentPage(p => Math.max(p - 1, 1))}
                                className="p-1 bg-white border border-gray-300 rounded-[4px] hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-gray-600"
                                aria-label="Previous page"
                            >
                                <ChevronLeft className="w-4 h-4" />
                            </button>

                            {Array.from({ length: totalPages }).map((_, index) => {
                                const pageNum = index + 1;
                                return (
                                    <button
                                        key={pageNum}
                                        onClick={() => setCurrentPage(pageNum)}
                                        className={`w-7 h-7 text-[12.5px] font-semibold flex items-center justify-center rounded-[4px] border transition-all ${
                                            currentPage === pageNum
                                                ? 'bg-[#D35219] border-[#D35219] text-white shadow-xs'
                                                : 'bg-white border-gray-300 hover:bg-gray-50 text-gray-600'
                                        }`}
                                    >
                                        {pageNum}
                                    </button>
                                );
                            })}

                            <button
                                disabled={currentPage === totalPages}
                                onClick={() => setCurrentPage(p => Math.min(p + 1, totalPages))}
                                className="p-1 bg-white border border-gray-300 rounded-[4px] hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-gray-600"
                                aria-label="Next page"
                            >
                                <ChevronRight className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                )}

            </div>
            {/* end single white card */}
        </>
    );
}
