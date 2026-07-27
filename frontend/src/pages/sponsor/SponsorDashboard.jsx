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
  Heart,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { DataTable } from '../../components/DataTable';
import api from '../../services/api';
import { useNavigate } from 'react-router-dom';


const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const MOCK_SUMMARY = {
  totalPurchased: '12,500',
  foodBankAllocated: '8,750',
  sponsorWalletCoupons: '3,750',
  specialOccasionPurchased: '2,350',
  specialOccasionRedeemed: '1,800',
  redeemedSponsor: '1,200',
  redeemedFoodBank: '5,500',
  totalRedeemed: '8,500'
};

const MOCK_COUPONS = [
  {
    sNo: 1,
    noOfCoupons: 5,
    couponIds: 'CP0001-CP0005',
    date: '25/05/26',
    purchaseType: 'Regular',
    center: "AYYAPPAN'S FOOD ARMY",
    foodBank: 3,
    sponsorWallet: 2,
    payment: 'Offline',
  },
  {
    sNo: 2,
    noOfCoupons: 5,
    couponIds: 'CP0006-CP0010',
    date: '26/05/26',
    purchaseType: 'Special',
    center: 'DIVINE FOOD ARMY SABARIMALA',
    foodBank: 5,
    sponsorWallet: 0,
    payment: 'Online',
  },
  {
    sNo: 3,
    noOfCoupons: 10,
    couponIds: 'CP0011-CP0020',
    date: '27/05/26',
    purchaseType: 'Regular',
    center: "AYYAPPAN'S FOOD ARMY",
    foodBank: 7,
    sponsorWallet: 3,
    payment: 'Online',
  },
  {
    sNo: 4,
    noOfCoupons: 5,
    couponIds: 'CP0021-CP0025',
    date: '28/05/26',
    purchaseType: 'Special',
    center: 'DIVINE FOOD ARMY SABARIMALA',
    foodBank: 5,
    sponsorWallet: 0,
    payment: 'Offline',
  },
  {
    sNo: 5,
    noOfCoupons: 8,
    couponIds: 'CP0026-CP0033',
    date: '29/05/26',
    purchaseType: 'Regular',
    center: "AYYAPPAN'S FOOD ARMY",
    foodBank: 5,
    sponsorWallet: 3,
    payment: 'Online',
  },
];

// Fallback shown when the API returns no live events (empty DB during dev)
const MOCK_SPONSORSHIP_EVENTS = [
  {
    id: 1,
    title: 'Tirupati — Sri Venkateswara',
    location: 'Tirupati, Andhra Pradesh',
    tag: 'Temple',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/A_View_of_Tirumala_Venkateswara_Temple.JPG/1280px-A_View_of_Tirumala_Venkateswara_Temple.JPG',
    description: "Tirumala's Nitya Annadanam feeds over a lakh pilgrims every single day. Your sponsorship funds free meals for devotees making the climb to Sri Venkateswara Swamy.",
    fundedPercent: 62,
    buttonText: 'Sponsor a Meal — Tirupati',
    navigateTo: '/buy-coupons'
  },
  {
    id: 2,
    title: 'Sabarimala — Ayyappan Temple',
    location: 'Pathanamthitta, Kerala',
    tag: 'Sacred Site',
    image: 'https://upload.wikimedia.org/wikipedia/commons/6/62/Sabarimala_2.jpg',
    description: 'Serving hot Annadanam meals to hundreds of thousands of pilgrims trekking through holy Neelimala during Mandala Kalam and Makaravilakku.',
    fundedPercent: 84,
    buttonText: 'Sponsor a Meal — Sabarimala',
    navigateTo: '/buy-coupons'
  },
  {
    id: 3,
    title: 'Golden Temple — Sri Harmandir Sahib',
    location: 'Amritsar, Punjab',
    tag: 'Langar Seva',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Hamandir_Sahib_%28Golden_Temple%29.jpg/1280px-Hamandir_Sahib_%28Golden_Temple%29.jpg',
    description: 'The world-famous Guru Ram Das Langar serves round-the-clock hot wholesome vegetarian food to over 100,000 devotees daily regardless of background.',
    fundedPercent: 75,
    buttonText: 'Sponsor a Meal — Amritsar',
    navigateTo: '/buy-coupons'
  },
  {
    id: 4,
    title: 'Kashi Vishwanath — Annapurna Seva',
    location: 'Varanasi, Uttar Pradesh',
    tag: 'Ghat Kitchen',
    image: 'https://upload.wikimedia.org/wikipedia/commons/6/64/20220519159L2022071406593520220714082601.jpg',
    description: 'Distributing Mahaprasadam and evening meals to thousands of sadhus, pilgrims and underserved families along the ancient banks of the holy Ganges.',
    fundedPercent: 90,
    buttonText: 'Sponsor a Meal — Varanasi',
    navigateTo: '/buy-coupons'
  },
  {
    id: 5,
    title: 'Jagannath Temple — Anandamaharasa',
    location: 'Puri, Odisha',
    tag: 'Mahaprasad',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/Shri_Jagannath_temple.jpg/1280px-Shri_Jagannath_temple.jpg',
    description: 'Preparing sacred Mahaprasad in traditional earthen pots in the world\'s largest temple kitchen, providing pure sanctified food to all pilgrims.',
    fundedPercent: 68,
    buttonText: 'Sponsor a Meal — Puri',
    navigateTo: '/buy-coupons'
  }
];



function getDaysInMonth(y, m) { return new Date(y, m + 1, 0).getDate(); }
function getFirstDayOfWeek(y, m) { return new Date(y, m, 1).getDay(); }

export default function SponsorDashboard() {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showCalendar, setShowCalendar] = useState(false);
  const [hoveredCard, setHoveredCard] = useState(null);

  //KPI cards n TableCoupons store States 
  const [summary, setSummary] = useState({});
  const [coupons, setCoupons] = useState([]);
  const [viewingCoupon, setViewingCoupon] = useState(null);

  // Load auth details
  const userStr = typeof window !== 'undefined' ? localStorage.getItem("auth_user") : null;
  let userObj = null;
  if (userStr && userStr !== "undefined") {
    try {
      userObj = JSON.parse(userStr);
    } catch (e) {
      console.error("Failed to parse auth_user", e);
    }
  }
  const initialSponsorId = userObj?.id || (userObj?.sponsor_id ? parseInt(String(userObj.sponsor_id).replace(/\D/g, ''), 10) : 2);
  const [currentSponsorId] = useState(initialSponsorId || 2);
  const sponsorCode = summary?.sponsor_code || userObj?.sponsor_id || userObj?.sponsor_code || `SPN-2026-${String(currentSponsorId).padStart(5, '0')}`;

  // Sponsorship Events — live from API, falls back to mock when DB is empty
  const [events, setEvents] = useState(MOCK_SPONSORSHIP_EVENTS);

  const getValue = (camelKey, snakeKey) => {
    if (summary && summary[snakeKey] !== undefined && summary[snakeKey] !== null) {
      return typeof summary[snakeKey] === 'number' ? summary[snakeKey].toLocaleString() : summary[snakeKey];
    }
    if (summary && summary[camelKey] !== undefined && summary[camelKey] !== null) {
      return typeof summary[camelKey] === 'number' ? summary[camelKey].toLocaleString() : summary[camelKey];
    }
    if (MOCK_SUMMARY && MOCK_SUMMARY[camelKey] !== undefined) return MOCK_SUMMARY[camelKey];
    return "0";
  };

  const statCards = [
    { id: 'purchased', label: 'Total Purchased', value: getValue('totalPurchased', 'total_purchased'), icon: ShoppingCart, subtitle: 'Coupons' },
    { id: 'total_redeemed', label: 'Total Redeemed', value: getValue('totalRedeemed', 'total_redeemed'), icon: CheckCircle, subtitle: 'Coupons' },
    { id: 'foodbank', label: 'Food Bank Allocated', value: getValue('foodBankAllocated', 'food_bank_allocated'), icon: Building2, subtitle: 'Coupons' },
    { id: 'redeemed_foodbank', label: 'Food Bank Redeemed', value: getValue('redeemedFoodBank', 'food_bank_redeemed'), icon: CheckCircle, subtitle: 'Coupons' },
    { id: 'special_purchased', label: 'Special Occasion Purchased', value: getValue('specialOccasionPurchased', 'special_occasion_purchased'), icon: Gift, subtitle: 'Coupons' },
    { id: 'special_redeemed', label: 'Special Occasion Redeemed', value: getValue('specialOccasionRedeemed', 'special_occasion_redeemed'), icon: Gift, subtitle: 'Coupons' },
    { id: 'wallet', label: 'Sponsor Wallet', value: getValue('sponsorWalletCoupons', 'sponsor_wallet_coupons'), icon: Wallet, subtitle: 'Coupons' },
    { id: 'redeemed_sponsor', label: 'Sponsor Wallet Redeemed', value: getValue('redeemedSponsor', 'sponsor_wallet_redeemed'), icon: CheckCircle, subtitle: 'Coupons' },
  ];

  const columns = [
    { key: "sNo", title: "S.No", sortable: false, align: "center" },
    {
      key: "noOfCoupons",
      title: "No. of Coupons",
      sortable: false,
      align: "center",
      render: (val) => (
        <span className="inline-block text-center font-bold text-[#4A2E2B] w-full">
          {val}
        </span>
      )
    },
    {
      key: "couponIds",
      title: "Coupon IDs",
      sortable: false,
      render: (val) => (
        <span className="whitespace-nowrap font-semibold text-[#4A2E2B]">
          {val}
        </span>
      )
    },
    { key: "date", title: "Purchased Date", sortable: false },
    {
      key: "center",
      title: "Facility Centre / Program Centre",
      sortable: false,
      render: (val, row) => (
        <span className="font-semibold text-[#4A2E2B]">
          {val}
          <span className="ml-1.5 text-[10px] font-bold uppercase tracking-wide text-[#D35219] opacity-70">
            ({row.purchaseType === 'Regular' ? 'Facility' : 'Program'})
          </span>
        </span>
      )
    },
    {
      key: "purchaseType",
      title: "Coupon Type",
      sortable: false,
      render: (val) => {
        const isSpecial = val === "Special";
        const bg = isSpecial
          ? "bg-[#D6EAF8] text-[#1F618D] border-[#AED6F1]"
          : "bg-[#D4EFDF] text-[#196F3D] border-[#A9DFBF]";
        return (
          <span className={`px-2.5 py-1 rounded-md text-xs font-bold border ${bg}`}>
            {val}
          </span>
        );
      }
    },
    { key: "foodBank", title: "Food Bank", sortable: false, align: "center" },
    { key: "sponsorWallet", title: "Sponsor Wallet", sortable: false, align: "center" },
    {
      key: "payment",
      title: "Payment",
      sortable: false,
      render: (val) => {
        const isOnline = val === "Online";
        const bg = isOnline
          ? "bg-[#D4EFDF] text-[#196F3D] border-[#A9DFBF]"
          : "bg-[#FCF3CF] text-[#B7950B] border-[#F9E79F]";
        return (
          <span className={`px-2.5 py-1 rounded-md text-xs font-bold border ${bg}`}>
            {val}
          </span>
        );
      }
    },
  ];




  // Calendar view states
  const [viewYear, setViewYear] = useState(selectedDate.getFullYear());
  const [viewMonth, setViewMonth] = useState(selectedDate.getMonth());
  const [calView, setCalView] = useState('days'); // 'days' | 'months' | 'years'
  const [yearBase, setYearBase] = useState(Math.floor(selectedDate.getFullYear() / 12) * 12);

  const calendarRef = useRef(null);
  const dateButtonRef = useRef(null);
  const carouselRef = useRef(null);

  const [activeCardIndex, setActiveCardIndex] = useState(0);

  const handleCarouselScroll = () => {
    if (carouselRef.current) {
      const scrollPosition = carouselRef.current.scrollLeft;
      const cardWidth = 340;
      const index = Math.round(scrollPosition / cardWidth);
      setActiveCardIndex(Math.min(Math.max(index, 0), events.length - 1));
    }
  };

  const scrollToCard = (index) => {
    if (carouselRef.current) {
      carouselRef.current.scrollTo({
        left: index * 340,
        behavior: 'smooth'
      });
      setActiveCardIndex(index);
    }
  };

  const scrollCarousel = (dir) => {
    const nextIndex = Math.min(Math.max(activeCardIndex + dir, 0), events.length - 1);
    scrollToCard(nextIndex);
  };
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1024);

  //for get KPI fetchDashboardSummary
  const fetchDashboardSummary = async (sponsorIdToFetch = currentSponsorId) => {
    try {
      console.log("sp id :", sponsorIdToFetch)
      const res = await api.get(`/sponsor/dashboard/${sponsorIdToFetch}`);
      const data = res.data;
      console.log("Summary data", data)
      setSummary(data || {});
    } catch (err) {
      console.error("Error fetching dashboard summary:", err);
      setSummary({});
    }
  };

  //for get the Sponsor Coupon Data 
  const fetchCouponHistory = async (sponsorIdToFetch = currentSponsorId) => {
    try {
      const res = await api.get(`/sponsor/coupon-history/${sponsorIdToFetch}`);
      const data = res.data;
      console.log("coupon", data)
      const records = Array.isArray(data) ? data : (data.data || []);
      setCoupons(records);
    } catch (err) {
      console.error("Error fetching coupon history:", err);
    }
  };

  // Fetch live sponsorship events from the backend (date-filtered)
  const fetchSponsorshipEvents = async () => {
    try {
      const res = await api.get("/sponsor/sponsorship-events/active");
      const data = res.data;
      const live = Array.isArray(data) ? data : [];
      // Use API data when available; keep mock fallback when DB is empty
      setEvents(live.length > 0 ? live : MOCK_SPONSORSHIP_EVENTS);
    } catch (err) {
      console.error("Error fetching sponsorship events:", err);
      setEvents(MOCK_SPONSORSHIP_EVENTS);
    }
  };

  //combine useEffect for KPI, CouponHistory and Sponsorship Events
  useEffect(() => {
    fetchDashboardSummary(currentSponsorId);
    fetchCouponHistory(currentSponsorId);
    fetchSponsorshipEvents();
  }, [currentSponsorId]);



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
          <p className="mt-1 text-sm text-black font-medium flex flex-wrap items-center gap-2 text-left">
            <span>Welcome back! Here's what's happening today.</span>
            <span className="bg-orange-100 text-[#D35219] font-mono font-bold px-2 py-0.5 rounded text-xs border border-[#D35219]/30 inline-flex items-center">
              Sponsor ID: {sponsorCode}
            </span>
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
                >Today
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ── Stat Cards Grid ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {statCards.map(card => {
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

      {/* ── p Events Carousel ── */}
      <div className="mb-8">
        <div className="flex items-end justify-between mb-4">
          <div>
            <h3 className="text-3xl font-bold text-[#D35219] m-0">Sponsorship Events</h3>
            <p className="text-sm text-black-600 font-medium m-0 mt-0.5">
              See what your sponsorship supports at each sacred site.
            </p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => scrollCarousel(-1)}
              className="w-9 h-9 rounded-full border border-[#e8ddd8] bg-white flex items-center justify-center hover:bg-[#FDF2E9] hover:border-[#D35219] transition-all duration-200 cursor-pointer shadow-xs"
              aria-label="Scroll left"
            >
              <ChevronLeft size={18} className="text-[#691E0B]" />
            </button>
            <button
              onClick={() => scrollCarousel(1)}
              className="w-9 h-9 rounded-full border border-[#e8ddd8] bg-white flex items-center justify-center hover:bg-[#FDF2E9] hover:border-[#D35219] transition-all duration-200 cursor-pointer shadow-xs"
              aria-label="Scroll right"
            >
              <ChevronRight size={18} className="text-[#691E0B]" />
            </button>
          </div>
        </div>

        <div
          ref={carouselRef}
          onScroll={handleCarouselScroll}
          className="flex gap-5 overflow-x-auto scroll-smooth pb-3 pt-1"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {events.map((event) => (
            <div
              key={event.id}
              className="flex-none w-[310px] sm:w-[330px] rounded-2xl bg-white border border-[#e8ddd8] shadow-[0_4px_16px_rgba(105,30,11,0.06)] overflow-hidden flex flex-col justify-between hover:shadow-[0_8px_24px_rgba(211,82,25,0.12)] transition-all duration-300 group"
            >
              {/* Card Header Image */}
              <div className="relative h-[185px] w-full overflow-hidden bg-gray-900">
                <img
                  src={event.image_url || event.image}
                  alt={event.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                />

                {/* Tag Badge Top Right */}
                <span className="absolute top-3 right-3 bg-black/60 backdrop-blur-md text-white text-[11px] font-bold px-2.5 py-1 rounded-full border border-white/20 flex items-center gap-1">
                  <Sparkles size={11} className="text-amber-300" />
                  {event.tag}
                </span>

                {/* Gradient Overlay for Text */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-4 text-left">
                  <h4 className="text-base sm:text-lg font-extrabold text-white leading-snug m-0 drop-shadow-sm">
                    {event.title}
                  </h4>
                  <p className="text-xs text-amber-200 font-semibold flex items-center gap-1 mt-1 m-0">
                    <MapPin size={12} className="shrink-0 text-amber-400" />
                    {event.location}
                  </p>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-4 sm:p-5 flex flex-col justify-between flex-1 text-left bg-white">
                <p className="text-xs text-gray-600 leading-relaxed m-0 mb-4 min-h-[50px]">
                  {event.description}
                </p>

                <div>
                  {/* Funding Progress Bar */}
                  <div className="mb-4">
                    <div className="w-full h-2 bg-amber-100/80 rounded-full overflow-hidden mb-1.5">
                      <div
                        className="bg-gradient-to-r from-[#D35219] to-[#E8793A] h-full rounded-full transition-all duration-500"
                        style={{ width: `${event.funded_percent ?? event.fundedPercent ?? 0}%` }}
                      />
                    </div>
                    <span className="text-[11px] font-bold text-[#D35219]">
                      {event.funded_percent ?? event.fundedPercent ?? 0}% funded today
                    </span>
                  </div>

                  {/* Action Button */}
                  <button
                    onClick={() => navigate(event.navigate_to || event.navigateTo || '/buy-coupons')}
                    className="w-full py-2.5 px-4 bg-[#D35219] hover:bg-[#A03D12] active:scale-[0.98] text-white font-bold text-xs sm:text-sm rounded-xl shadow-xs transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer border-0"
                  >
                    <Heart size={15} className="fill-white" />
                    <span>{event.button_text || event.buttonText}</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Carousel Pagination Dots */}
        <div className="flex justify-center items-center gap-2 mt-4">
          {events.map((_, i) => (
            <button
              key={i}
              onClick={() => scrollToCard(i)}
              className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer border-0 p-0 ${activeCardIndex === i ? 'w-8 bg-[#D35219]' : 'w-2.5 bg-[#e8ddd8] hover:bg-[#D35219]/40'
                }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>

      {/* ── Coupons Data Table ── */}
      <div className="mb-8 mt-10 bg-white rounded-2xl border border-[#e8ddd8] shadow-[0_2px_8px_rgba(0,0,0,0.04)] overflow-hidden">
        {/* Card Header */}
        <div className="px-6 pt-5 pb-4">
          <h3 className="text-lg font-bold text-[#D35219] m-0">Coupon Purchase History</h3>
        </div>
        <DataTable
          columns={columns}
          data={coupons && coupons.length > 0 ? coupons : MOCK_COUPONS}
          showSearch={false}
          showPagination={false}
          showToggle={false}
          showActions={false}
          showEntriesDropdown={false}
          headerRowClassName="bg-[#C84B1A]"
          headerCellClassName="text-white border-white/20 hover:bg-white/10 select-none text-[15px] font-bold"
          cellClassName="px-4 py-2"
        />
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