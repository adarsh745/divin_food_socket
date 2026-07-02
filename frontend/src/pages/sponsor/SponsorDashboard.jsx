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
} from 'lucide-react';

const MONTHS = [
  'January','February','March','April','May','June',
  'July','August','September','October','November','December',
];
const DAYS = ['Su','Mo','Tu','We','Th','Fr','Sa'];

const STATS_CARDS = [
  { id: 'purchased',       label: 'Purchased Coupon',       value: 1, icon: Ticket,          subtitle: 'Foodbank : 1  Sponsor : 0' },
  { id: 'transferred',     label: 'Transferred Coupon',     value: 1, icon: ArrowRightLeft,   subtitle: '' },
  { id: 'redeemed-sponsor',label: 'Redeemed Sponsor Coupon',value: 0, icon: Store,            subtitle: '' },
  { id: 'redeemed-foodbank',label:'Redeemed Foodbank Coupon',value: 0, icon: Building2,       subtitle: '' },
  { id: 'sponsor-coupon',  label: 'Sponsor Coupon',         value: 0, icon: CircleDollarSign, subtitle: '' },
  { id: 'foodbank-coupon', label: 'Foodbank Coupon',        value: 1, icon: Package,          subtitle: '' },
];

function getDaysInMonth(y, m)    { return new Date(y, m + 1, 0).getDate(); }
function getFirstDayOfWeek(y, m) { return new Date(y, m, 1).getDay(); }

export default function SponsorDashboard() {
  const [selectedDate, setSelectedDate] = useState(new Date('2025-05-24'));
  const [showCalendar, setShowCalendar] = useState(false);
  const [hoveredCard,  setHoveredCard]  = useState(null);

  // Calendar view states
  const [viewYear,  setViewYear]  = useState(selectedDate.getFullYear());
  const [viewMonth, setViewMonth] = useState(selectedDate.getMonth());
  const [calView,   setCalView]   = useState('days'); // 'days' | 'months' | 'years'
  const [yearBase,  setYearBase]  = useState(Math.floor(selectedDate.getFullYear() / 12) * 12);

  const calendarRef   = useRef(null);
  const dateButtonRef = useRef(null);
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1024);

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
                      className={`py-2 px-1 rounded-lg text-[13px] transition-colors cursor-pointer ${
                        viewMonth === i ? 'bg-[#691E0B] text-white font-bold' : 'text-[#691E0B] hover:bg-[#F5DDD4]'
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
                      className={`py-2 px-1 rounded-lg text-[13px] transition-colors cursor-pointer ${
                        viewYear === y ? 'bg-[#691E0B] text-white font-bold' : 'text-[#691E0B] hover:bg-[#F5DDD4]'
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
                        className={`aspect-square w-full rounded-lg text-[13px] transition-colors ${
                          d ? 'cursor-pointer' : 'cursor-default text-transparent'
                        } ${
                          isSelected(d)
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
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {STATS_CARDS.map(card => {
          const Icon = card.icon;
          return (
            <article
              key={card.id}
              onMouseEnter={() => setHoveredCard(card.id)}
              onMouseLeave={() => setHoveredCard(null)}
              aria-label={card.label}
              className={`rounded-2xl bg-white border border-[#e8ddd8] border-t-[3px] border-t-[#D35219] cursor-default transition-all duration-[250ms] ease-out ${
                hoveredCard === card.id
                  ? 'shadow-[0_10px_32px_rgba(211,82,25,0.16),0_4px_12px_rgba(0,0,0,0.07)] -translate-y-1'
                  : 'shadow-[0_2px_8px_rgba(0,0,0,0.05)] translate-y-0'
              }`}
            >
              <div className="px-5 pt-[18px] pb-4">
                {/* Value + Icon */}
                <div className="flex items-start justify-between mb-2.5">
                  <span className="text-[44px] font-bold leading-none text-[#D35219]">
                    {card.value}
                  </span>
                  <div className="w-[42px] h-[42px] rounded-full bg-[#FEE8D8] flex items-center justify-center shrink-0">
                    <Icon size={20} className="text-[#D35219]" />
                  </div>
                </div>

                {/* Label */}
                <h2 className="text-base font-semibold text-[#691E0B] m-0 mb-1 leading-snug">
                  {card.label}
                </h2>

                {/* Subtitle */}
                {card.subtitle && (
                  <p className="text-xs text-[#D35219] m-0 font-medium">
                    {card.subtitle}
                  </p>
                )}

                {/* Divider */}
                <div className="h-px bg-[#F0E8E4] my-3" />

                {/* More Info Link */}
                <button
                  className="text-[13px] font-medium text-[#C06030] hover:text-[#E07840] bg-transparent border-none cursor-pointer flex items-center gap-1 p-0 transition-colors"
                >
                  <span>More Info</span>
                  <ArrowRight size={13} />
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}