import { useState, useEffect, useRef } from 'react';
import {
  Ticket,
  ArrowRightLeft,
  CircleDollarSign,
  Building2,
  Calendar,
  Package,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Store,
  ArrowRight,
  ShoppingCart,
  CheckCircle,
  Wallet,
  Star,
  Users,
  Home,
  Gift,
  Activity,
  User,
  X,
} from 'lucide-react';
import { DataTable } from '../../components/DataTable';
import api from '../../services/api';
import { useNavigate } from 'react-router-dom';


const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];
const DAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

const STATS_CARDS = [
  { id: 'purchased', label: 'Total Purchased', value: '12,500', icon: ShoppingCart, subtitle: 'Coupons' },
  { id: 'redeemed', label: 'Total Redeemed', value: '8,500', icon: CheckCircle, subtitle: 'Coupons' },
  { id: 'foodbank', label: 'Remaining in Food Bank', value: '2,350', icon: Building2, subtitle: 'Coupons' },
  { id: 'wallet', label: 'Remaining in Sponsor Wallet', value: '1,800', icon: Wallet, subtitle: 'Coupons' },
  { id: 'points', label: 'Reward Points Balance', value: '7,450', icon: Star, subtitle: 'Points' },
  { id: 'referral', label: 'Referral Count', value: '28', icon: Users, subtitle: 'Friends' },
  { id: 'balance', label: 'Sponsor Wallet Balance', value: '24,560', icon: Home, subtitle: 'Friends' },
  { id: 'conversion', label: 'Coupons Earned via Reward Conversion', value: '1,250', icon: Gift, subtitle: 'Coupons' },
];



const MOCK_COUPONS = Array.from({ length: 25 }, (_, idx) => {
  const num = String(idx + 1).padStart(6, '0');
  const statuses = ["Redeemed", "Transferred", "Assigned", "In Wallet"];
  const status = statuses[idx % statuses.length];

  return {
    id: `CPN-24-${num}`,
    couponType: idx % 3 === 0 ? "₹100 Meal Coupon" : "₹50 Meal Coupon",
    purchasedOn: `${20 + (idx % 10)} May 2024`,
    assignedTo: status === "In Wallet" ? "" : (idx % 2 === 0 ? "Hope" : "Bright Future"),
    transferredTo: status === "Redeemed" || status === "Transferred" ? (idx % 2 === 0 ? "City Care" : "Kind Hearts") : "",
    redeemedOn: status === "Redeemed" ? `${22 + (idx % 5)} May 2024` : "",
    status: status,
    utilisation: status === "Redeemed" ? "1 / 1" : "0 / 1"
  };
});

const QUICK_ACTIONS = [
  { label: 'Buy Coupons', icon: ShoppingCart, navigateTo: '/buy-coupons' },
  { label: 'My Coupons', icon: Ticket, navigateTo: '/my-coupons' },
  { label: 'Coupon Tracking', icon: Activity, navigateTo: '/coupon-tracking' },
  { label: 'Transfer Coupons', icon: ArrowRightLeft, navigateTo: '/transfer-coupons' },
  { label: 'Referral & Reward Points', icon: Star, navigateTo: '/referral-points' },
  { label: 'Profile', icon: User, navigateTo: '/profile' },
  { label: 'Special Occasion Coupons', icon: Gift },
];

function getDaysInMonth(y, m) { return new Date(y, m + 1, 0).getDate(); }
function getFirstDayOfWeek(y, m) { return new Date(y, m, 1).getDay(); }

export default function SponsorDashboard() {
  const [selectedDate, setSelectedDate] = useState(new Date('2025-05-24'));
  const [showCalendar, setShowCalendar] = useState(false);
  const [hoveredCard, setHoveredCard] = useState(null);

  //KPI cards n TableCoupons store States 
  const [summary, setSummary] = useState([]);
  const [coupons, setCoupons] = useState([]);
  const [viewingCoupon, setViewingCoupon] = useState(null);

  const columns = [
    { key: "id", title: "Coupon ID", sortable: true, render: (val) => val },
    { key: "couponType", title: "Coupon Type", sortable: true },
    { key: "purchasedOn", title: "Purchased On", sortable: true },
    { key: "assignedTo", title: "Assigned To", sortable: true, render: (val) => val || <span className="text-black-300">-</span> },
    { key: "transferredTo", title: "Transferred To", sortable: true, render: (val) => val || <span className="text-black-300">-</span> },
    { key: "redeemedOn", title: "Redeemed On", sortable: true, render: (val) => val || <span className="text-black-300 ">-</span> },
    {
      key: "status",
      title: "Status",
      sortable: true,
      render: (val) => {
        let bg = "bg-gray-100 text-gray-800 border-gray-200";
        if (val === "Redeemed") bg = "bg-[#D4EFDF] text-[#196F3D] border-[#A9DFBF]";
        else if (val === "Transferred") bg = "bg-[#D6EAF8] text-[#1F618D] border-[#AED6F1]";
        else if (val === "Assigned") bg = "bg-[#FCF3CF] text-[#B7950B] border-[#F9E79F]";
        else if (val === "In Wallet") bg = "bg-[#E5E7E9] text-[#5D6D7E] border-[#D5D8DC]";

        return (
          <span className={`px-2.5 py-1 rounded-md text-xs font-bold border ${bg}`}>
            {val}
          </span>
        );
      }
    },
    { key: "utilisation", title: "Utilisation", sortable: true },
    {
      key: "action",
      title: "Action",
      sortable: false,
      render: (_, row) => (
        <button
          onClick={() => setViewingCoupon(row)}
          className="text-[#D35219] hover:text-[#A03D12] text-sm font-semibold cursor-pointer border-none bg-transparent"
        >
          View Details
        </button>
      )
    }
  ];




  // Calendar view states
  const [viewYear, setViewYear] = useState(selectedDate.getFullYear());
  const [viewMonth, setViewMonth] = useState(selectedDate.getMonth());
  const [calView, setCalView] = useState('days'); // 'days' | 'months' | 'years'
  const [yearBase, setYearBase] = useState(Math.floor(selectedDate.getFullYear() / 12) * 12);

  const calendarRef = useRef(null);
  const dateButtonRef = useRef(null);
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1024);

  //for get KPI fetchDashboardSummary
  const fetchDashboardSummary = async () => {
    try {
      const res = await api.get("/dashboard/summary");
      setSummary(res.data);
    } catch (err) {
      console.error("Error fetching dashboard summary:", err);
    }
  };



  //for get the Sponcer Cuponse Data 
  const fetchCouponHistory = async () => {
    try {
      const res = await api.get("/coupon-history");

      setCoupons(res.data.data);
    } catch (err) {
      console.error("Error fetching coupon history:", err);
    }
  };

  //combine useEffect for KPI n CouponHistory 
  useEffect(() => {
    fetchDashboardSummary();
    fetchCouponHistory();
  }, []);



  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  /* Close calendar on outside click */
  useEffect(() => {
    const handler = e => {
      if (calendarRef.current && !calendarRef.current.contains(e.target)) {
        setShowCalendar(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const today = new Date();
  const daysCount = getDaysInMonth(viewYear, viewMonth);
  const firstWeekDay = getFirstDayOfWeek(viewYear, viewMonth);

  const cells = [];
  for (let i = 0; i < firstWeekDay; i++) cells.push(null);
  for (let d = 1; d <= daysCount; d++) cells.push(d);

  const years = Array.from({ length: 12 }, (_, i) => yearBase + i);

  const prevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear(y => y - 1);
    } else {
      setViewMonth(m => m - 1);
    }
  };

  const nextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear(y => y + 1);
    } else {
      setViewMonth(m => m + 1);
    }
  };

  const isSelected = d => d && selectedDate.getDate() === d && selectedDate.getMonth() === viewMonth && selectedDate.getFullYear() === viewYear;
  const isTodayDate = d => d && today.getDate() === d && today.getMonth() === viewMonth && today.getFullYear() === viewYear;

  const dateLabel = windowWidth < 360
    ? selectedDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    : selectedDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

  const navigate = useNavigate();

  return (
    <div className="-mt-2 min-h-full font-sans">
      {/* ── Page Header ── */}
      <div className="flex flex-row items-start justify-between gap-4 mb-6">
        <div className="flex-1 min-w-0 pr-2">
          <h1 className="text-2xl sm:text-[1.875rem] font-bold text-[#D35219] leading-tight m-0">
            Dashboard
          </h1>
          <p className="mt-1 text-sm text-black font-medium">
            Welcome back, Sponsor! Here's what's happening today.
          </p>
          <div className="mt-1.5 h-1 w-24 rounded-full bg-[#D35219]" />
        </div>

        {/* Date Picker */}
        <div className="relative shrink-0" ref={calendarRef}>
          <button
            ref={dateButtonRef}
            onClick={() => {
              setShowCalendar(v => !v);
              setCalView('days');
            }}
            aria-label="Select date"
            aria-expanded={showCalendar}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold border-[1.5px] border-[#691E0B] bg-white text-[#691E0B] hover:bg-[#FDE9D9] transition-colors duration-200 cursor-pointer whitespace-nowrap"
          >
            <Calendar size={15} className="text-[#691E0B] shrink-0" />
            <span>{dateLabel}</span>
            <ChevronDown size={13} className={`text-[#691E0B] transition-transform duration-200 shrink-0 ${showCalendar ? 'rotate-180' : ''}`} />
          </button>

          {showCalendar && (
            <div className="absolute right-0 mt-2 z-[9999] w-[270px] bg-white border-[1.5px] border-[#D35219] rounded-2xl shadow-[0_12px_40px_rgba(105,30,11,0.18)] p-4">
              {/* Calendar Header */}
              <div className="flex items-center justify-between mb-3">
                <button
                  onClick={() => {
                    if (calView === 'days') prevMonth();
                    else if (calView === 'years') setYearBase(y => y - 12);
                  }}
                  className="p-1 rounded-lg text-[#691E0B] hover:bg-[#F5DDD4] transition-colors cursor-pointer"
                  aria-label="Previous"
                >
                  <ChevronLeft size={18} />
                </button>
                <div className="flex gap-1">
                  <button
                    onClick={() => setCalView(v => v === 'months' ? 'days' : 'months')}
                    className={`px-2 py-0.5 rounded-lg text-[15px] font-bold text-[#691E0B] transition-colors cursor-pointer ${calView === 'months' ? 'bg-[#FDE9D9]' : 'hover:bg-[#F5DDD4]'}`}
                  >
                    {MONTHS[viewMonth].slice(0, 3)}
                  </button>
                  <button
                    onClick={() => setCalView(v => v === 'years' ? 'days' : 'years')}
                    className={`px-2 py-0.5 rounded-lg text-[15px] font-bold text-[#691E0B] transition-colors cursor-pointer ${calView === 'years' ? 'bg-[#FDE9D9]' : 'hover:bg-[#F5DDD4]'}`}
                  >
                    {viewYear}
                  </button>
                </div>
                <button
                  onClick={() => {
                    if (calView === 'days') nextMonth();
                    else if (calView === 'years') setYearBase(y => y + 12);
                  }}
                  className="p-1 rounded-lg text-[#691E0B] hover:bg-[#F5DDD4] transition-colors cursor-pointer"
                  aria-label="Next"
                >
                  <ChevronRight size={18} />
                </button>
              </div>

              {/* Month View */}
              {calView === 'months' && (
                <div className="grid grid-cols-3 gap-1.5 mb-2">
                  {MONTHS.map((m, i) => (
                    <button
                      key={m}
                      onClick={() => {
                        setViewMonth(i);
                        setCalView('days');
                      }}
                      className={`py-2 px-1 rounded-lg text-[13px] transition-colors cursor-pointer ${viewMonth === i ? 'bg-[#691E0B] text-white font-bold' : 'text-[#691E0B] hover:bg-[#F5DDD4]'
                        }`}
                    >
                      {m.slice(0, 3)}
                    </button>
                  ))}
                </div>
              )}

              {/* Year View */}
              {calView === 'years' && (
                <div className="grid grid-cols-4 gap-1.5 mb-2">
                  {years.map(y => (
                    <button
                      key={y}
                      onClick={() => {
                        setViewYear(y);
                        setCalView('months');
                      }}
                      className={`py-2 px-1 rounded-lg text-[13px] transition-colors cursor-pointer ${viewYear === y ? 'bg-[#691E0B] text-white font-bold' : 'text-[#691E0B] hover:bg-[#F5DDD4]'
                        }`}
                    >
                      {y}
                    </button>
                  ))}
                </div>
              )}

              {/* Days View */}
              {calView === 'days' && (
                <>
                  <div className="grid grid-cols-7 gap-0.5 mb-1">
                    {DAYS.map(d => (
                      <div key={d} className="text-center text-[11px] font-semibold text-[#6B5750] py-0.5">
                        {d}
                      </div>
                    ))}
                  </div>
                  <div className="grid grid-cols-7 gap-0.5">
                    {cells.map((d, i) => (
                      <button
                        key={i}
                        disabled={!d}
                        onClick={() => {
                          if (d) {
                            setSelectedDate(new Date(viewYear, viewMonth, d));
                            setShowCalendar(false);
                          }
                        }}
                        className={`aspect-square w-full rounded-lg text-[13px] transition-colors ${d ? 'cursor-pointer' : 'cursor-default text-transparent'
                          } ${isSelected(d)
                            ? 'bg-[#691E0B] text-white font-bold'
                            : isTodayDate(d)
                              ? 'bg-[#FDE9D9] text-[#D35219] font-semibold hover:bg-[#F5DDD4]'
                              : 'text-[#691E0B] hover:bg-[#F5DDD4]'
                          }`}
                      >
                        {d || ''}
                      </button>
                    ))}
                  </div>
                </>
              )}

              <div className="mt-3 text-center">
                <button
                  onClick={() => {
                    const todayDate = new Date();
                    setSelectedDate(todayDate);
                    setViewYear(todayDate.getFullYear());
                    setViewMonth(todayDate.getMonth());
                    setShowCalendar(false);
                  }}
                  className="text-[12px] font-semibold text-[#D35219] bg-[#FDE9D9] hover:bg-[#F5DDD4] border-none rounded-lg px-3.5 py-1 transition-colors cursor-pointer"
                >
                  Today
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ── Stat Cards Grid ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {STATS_CARDS.map(card => {
          const Icon = card.icon;
          return (
            <article
              key={card.id}
              onMouseEnter={() => setHoveredCard(card.id)}
              onMouseLeave={() => setHoveredCard(null)}
              aria-label={card.label}
              className={`rounded-xl bg-white border border-[#e8ddd8] border-t-[3px] border-t-[#D35219] cursor-default transition-all duration-[250ms] ease-out p-3.5 flex flex-col justify-between ${hoveredCard === card.id
                ? 'shadow-[0_8px_24px_rgba(211,82,25,0.1),0_2px_8px_rgba(0,0,0,0.04)] -translate-y-0.5'
                : 'shadow-[0_2px_6px_rgba(0,0,0,0.03)] translate-y-0'
                }`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[26px] font-bold leading-tight text-[#D35219]">
                    {card.value}
                  </span>
                  <h2 className="text-[13px] font-bold text-[#4A2E2B] mt-1 mb-0.5 leading-snug">
                    {card.label}
                  </h2>
                  <p className="text-[10px] text-[#D35219] m-0 font-semibold uppercase tracking-wider">
                    {card.subtitle}
                  </p>
                </div>
                <div className="w-[34px] h-[34px] rounded-full bg-[#FDF2E9] flex items-center justify-center shrink-0">
                  <Icon size={16} className="text-[#D35219]" />
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* ── Coupons Data Table ── */}
      <div className="mb-8">
        <DataTable
          columns={columns}
          data={MOCK_COUPONS}
          showSearch={true}
          showPagination={true}
          showToggle={false}
          showActions={false}
          headerRowClassName="bg-[#C84B1A]"
          headerCellClassName="text-white border-white/20 hover:bg-white/10 select-none text-[15px] font-bold"
          cellClassName="px-4 py-2"
        />
      </div>

      {/* ── Quick Actions Panel ── */}
      <div className="mt-8 bg-white rounded-2xl border border-[#e8ddd8] p-6 shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
        <h3 className="text-lg font-bold text-[#691E0B] mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {QUICK_ACTIONS.map((action, idx) => {
            const Icon = action.icon;
            return (
              <button
                key={idx}
                onClick={() => navigate(action.navigateTo)}
                className="flex items-center gap-4 p-4 bg-white border border-[#e8ddd8] rounded-xl hover:bg-[#FDF2E9] hover:border-[#D35219] transition-all duration-200 cursor-pointer group text-left w-full"
              >
                <div className="w-10 h-10 rounded-xl bg-[#FDF2E9] group-hover:bg-white flex items-center justify-center shrink-0 transition-colors">
                  <Icon className="w-5 h-5 text-[#D35219]" />
                </div>
                <span className="text-sm font-bold text-[#691E0B]">{action.label}</span>
              </button>
            );
          })}
        </div>
      </div>
      {/* ── Coupon Details Modal ── */}
      {viewingCoupon && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-xs z-[9999] flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.25)] w-full max-w-md overflow-hidden flex flex-col text-left animate-in fade-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-5 border-b border-gray-100">
              <div>
                <h3 className="text-lg font-bold text-[#691E0B] m-0">Coupon Details</h3>
                <p className="text-xs text-gray-500 m-0 mt-0.5 font-medium">Detailed information about the selected coupon</p>
              </div>
              <button
                onClick={() => setViewingCoupon(null)}
                className="text-gray-400 hover:text-gray-600 cursor-pointer border-none bg-transparent p-1.5 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-4">
              {/* Ticket View Graphic */}
              <div className="bg-gradient-to-br from-[#FFF5EE] to-[#FFFBF8] border border-orange-100 rounded-xl p-4 flex flex-col relative overflow-hidden">
                {/* Decorative cutouts */}
                <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-white border-r border-orange-100/50" />
                <div className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-white border-l border-orange-100/50" />

                <div className="flex justify-between items-start border-b border-dashed border-orange-200/60 pb-3 mb-3">
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-wider text-orange-600 bg-orange-50 px-2 py-0.5 rounded-md border border-orange-100">
                      Meal Ticket
                    </span>
                    <h4 className="text-base font-extrabold text-[#691E0B] mt-1.5 mb-0">
                      {viewingCoupon.couponType}
                    </h4>
                  </div>
                  <span className="text-xs font-bold text-[#4A2E2B] font-mono bg-white shadow-xs px-2 py-1 rounded-md border border-gray-100">
                    {viewingCoupon.id}
                  </span>
                </div>

                <div className="space-y-2">
                  <div className="grid grid-cols-[130px_1fr] items-start text-xs">
                    <span className="text-gray-400 font-semibold">Status:</span>
                    <div>
                      {(() => {
                        let bg = "bg-gray-100 text-gray-800 border-gray-200";
                        if (viewingCoupon.status === "Redeemed") bg = "bg-[#D4EFDF] text-[#196F3D] border-[#A9DFBF]";
                        else if (viewingCoupon.status === "Transferred") bg = "bg-[#D6EAF8] text-[#1F618D] border-[#AED6F1]";
                        else if (viewingCoupon.status === "Assigned") bg = "bg-[#FCF3CF] text-[#B7950B] border-[#F9E79F]";
                        else if (viewingCoupon.status === "In Wallet") bg = "bg-[#E5E7E9] text-[#5D6D7E] border-[#D5D8DC]";

                        return (
                          <span className={`px-2 py-0.5 rounded-md text-[11px] font-bold border ${bg}`}>
                            {viewingCoupon.status}
                          </span>
                        );
                      })()}
                    </div>
                  </div>

                  <div className="grid grid-cols-[130px_1fr] items-start text-xs">
                    <span className="text-gray-400 font-semibold">Purchased On:</span>
                    <span className="text-gray-800 font-bold">{viewingCoupon.purchasedOn}</span>
                  </div>

                  <div className="grid grid-cols-[130px_1fr] items-start text-xs">
                    <span className="text-gray-400 font-semibold">Utilisation:</span>
                    <span className="text-gray-800 font-bold">{viewingCoupon.utilisation}</span>
                  </div>

                  {viewingCoupon.assignedTo && (
                    <div className="grid grid-cols-[130px_1fr] items-start text-xs">
                      <span className="text-gray-400 font-semibold">Assigned To:</span>
                      <span className="text-gray-800 font-bold">{viewingCoupon.assignedTo}</span>
                    </div>
                  )}

                  {viewingCoupon.transferredTo && (
                    <div className="grid grid-cols-[130px_1fr] items-start text-xs">
                      <span className="text-gray-400 font-semibold">Transferred To:</span>
                      <span className="text-gray-800 font-bold">{viewingCoupon.transferredTo}</span>
                    </div>
                  )}

                  {viewingCoupon.redeemedOn && (
                    <div className="grid grid-cols-[130px_1fr] items-start text-xs">
                      <span className="text-gray-400 font-semibold">Redeemed On:</span>
                      <span className="text-gray-800 font-bold">{viewingCoupon.redeemedOn}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="bg-gray-50 px-5 py-4 flex justify-end gap-3 border-t border-gray-100">
              <button
                onClick={() => setViewingCoupon(null)}
                className="px-4 py-2 text-sm font-bold text-gray-700 bg-white border border-gray-200 hover:bg-gray-50 rounded-xl transition-all cursor-pointer shadow-xs"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}