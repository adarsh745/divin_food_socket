import { useState, useMemo, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  BarChart3,
  Building,
  Building2,
  Calendar,
  CalendarDays,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  LineChart,
  PieChart,
  Repeat,
  ShoppingCart,
  Ticket,
  User,
  UserCircle2,
} from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const DAYS   = ['Su','Mo','Tu','We','Th','Fr','Sa'];
const CAL_SIDEBAR  = '#691E0B';
const CAL_ICON_BG  = '#FDE9D9';
const CAL_BEIGE    = '#F5DDD4';
const CAL_MUTED    = '#6B5750';

function getDaysInMonth(y, m)    { return new Date(y, m + 1, 0).getDate(); }
function getFirstDayOfWeek(y, m) { return new Date(y, m, 1).getDay(); }

/* ─── Responsive helper ─────────────────────────────────────────────── */

function useWindowWidth() {
  const [width, setWidth] = useState(typeof window !== "undefined" ? window.innerWidth : 1280);
  useEffect(() => {
    const handler = () => setWidth(window.innerWidth);
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);
  return width;
}

/* ─── Calendar Dropdown ─────────────────────────────────────────────── */

function CalendarDropdown({ selected, onSelect, onClose, buttonRef }) {
  const today = new Date();
  const [viewYear,  setViewYear]  = useState(selected.getFullYear());
  const [viewMonth, setViewMonth] = useState(selected.getMonth());
  const [view,      setView]      = useState('days');
  const [yearBase,  setYearBase]  = useState(Math.floor(selected.getFullYear() / 12) * 12);
  const [dropPos,   setDropPos]   = useState({ top: 60, right: 16 });

  useEffect(() => {
    if (buttonRef?.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      setDropPos({ top: rect.bottom + 8, right: Math.max(16, window.innerWidth - rect.right) });
    }
  }, [buttonRef]);

  const daysInMonth  = getDaysInMonth(viewYear, viewMonth);
  const firstWeekDay = getFirstDayOfWeek(viewYear, viewMonth);
  const cells = [];
  for (let i = 0; i < firstWeekDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  const prevMonth = () => { if (viewMonth===0){setViewMonth(11);setViewYear(y=>y-1);}else setViewMonth(m=>m-1); };
  const nextMonth = () => { if (viewMonth===11){setViewMonth(0);setViewYear(y=>y+1);}else setViewMonth(m=>m+1); };
  const isSelected = d => d && selected.getDate()===d && selected.getMonth()===viewMonth && selected.getFullYear()===viewYear;
  const isToday    = d => d && today.getDate()===d && today.getMonth()===viewMonth && today.getFullYear()===viewYear;

  const btnBase = { background:'none', border:'none', cursor:'pointer', color:CAL_SIDEBAR, padding:4, borderRadius:8, display:'flex', alignItems:'center' };
  const years   = Array.from({ length:12 }, (_, i) => yearBase + i);

  return (
    <div style={{ position:'fixed', top:dropPos.top, right:dropPos.right, zIndex:9999, backgroundColor:'#fff', border:`1.5px solid ${BRAND}`, borderRadius:16, boxShadow:'0 12px 40px rgba(105,30,11,0.18)', padding:16, width:Math.min(280, window.innerWidth - 32) }}>
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:12 }}>
        <button onClick={() => { if(view==='days') prevMonth(); else if(view==='years') setYearBase(y=>y-12); }} style={btnBase}><ChevronLeft size={18}/></button>
        <div style={{ display:'flex', gap:4 }}>
          <button onClick={() => setView(v=>v==='months'?'days':'months')} style={{ ...btnBase, fontWeight:700, fontSize:15, padding:'2px 8px', backgroundColor:view==='months'?CAL_ICON_BG:'transparent' }}>{MONTHS[viewMonth]}</button>
          <button onClick={() => setView(v=>v==='years'?'days':'years')}   style={{ ...btnBase, fontWeight:700, fontSize:15, padding:'2px 8px', backgroundColor:view==='years'?CAL_ICON_BG:'transparent' }}>{viewYear}</button>
        </div>
        <button onClick={() => { if(view==='days') nextMonth(); else if(view==='years') setYearBase(y=>y+12); }} style={btnBase}><ChevronRight size={18}/></button>
      </div>
      {view==='months' && (
        <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:6, marginBottom:8 }}>
          {MONTHS.map((m,i) => (
            <button key={m} onClick={() => { setViewMonth(i); setView('days'); }}
              style={{ border:'none', borderRadius:10, padding:'8px 4px', fontSize:13, fontWeight:viewMonth===i?700:400, cursor:'pointer', background:viewMonth===i?CAL_SIDEBAR:'transparent', color:viewMonth===i?'#fff':CAL_SIDEBAR }}
              onMouseEnter={e=>{ if(viewMonth!==i) e.currentTarget.style.background=CAL_BEIGE; }}
              onMouseLeave={e=>{ if(viewMonth!==i) e.currentTarget.style.background='transparent'; }}
            >{m.slice(0,3)}</button>
          ))}
        </div>
      )}
      {view==='years' && (
        <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:6, marginBottom:8 }}>
          {years.map(y => (
            <button key={y} onClick={() => { setViewYear(y); setView('months'); }}
              style={{ border:'none', borderRadius:10, padding:'8px 4px', fontSize:13, fontWeight:viewYear===y?700:400, cursor:'pointer', background:viewYear===y?CAL_SIDEBAR:'transparent', color:viewYear===y?'#fff':CAL_SIDEBAR }}
              onMouseEnter={e=>{ if(viewYear!==y) e.currentTarget.style.background=CAL_BEIGE; }}
              onMouseLeave={e=>{ if(viewYear!==y) e.currentTarget.style.background='transparent'; }}
            >{y}</button>
          ))}
        </div>
      )}
      {view==='days' && (
        <>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(7,1fr)', gap:2, marginBottom:4 }}>
            {DAYS.map(d => <div key={d} style={{ textAlign:'center', fontSize:11, fontWeight:600, color:CAL_MUTED, padding:'2px 0' }}>{d}</div>)}
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(7,1fr)', gap:2 }}>
            {cells.map((d,i) => (
              <button key={i} disabled={!d}
                onClick={() => { if(d){ onSelect(new Date(viewYear,viewMonth,d)); onClose(); } }}
                style={{ width:'100%', aspectRatio:'1', border:'none', borderRadius:8, cursor:d?'pointer':'default', fontSize:13, fontWeight:isSelected(d)?700:400, background:isSelected(d)?CAL_SIDEBAR:isToday(d)?CAL_ICON_BG:'transparent', color:isSelected(d)?'#fff':isToday(d)?BRAND:d?CAL_SIDEBAR:'transparent' }}
                onMouseEnter={e=>{ if(d&&!isSelected(d)) e.currentTarget.style.background=CAL_BEIGE; }}
                onMouseLeave={e=>{ if(d&&!isSelected(d)) e.currentTarget.style.background='transparent'; }}
              >{d||''}</button>
            ))}
          </div>
        </>
      )}
      <div style={{ marginTop:12, textAlign:'center' }}>
        <button onClick={() => { onSelect(today); onClose(); }}
          style={{ fontSize:12, fontWeight:600, color:BRAND, background:CAL_ICON_BG, border:'none', borderRadius:8, padding:'4px 14px', cursor:'pointer' }}
        >Today</button>
      </div>
    </div>
  );
}

/* ─── Constants ─────────────────────────────────────────────────────── */

const BRAND     = "#C84A14";
const BRAND_BG  = "#FEF2EC";

/* ─── Data ──────────────────────────────────────────────────────────── */

const statCardsData = [
  { id: "programme-centers",  value: 8,     label: "Pragramme Centers",   icon: Building2,    path: "/programme-center"    },
  { id: "facility-centers",   value: 8,     label: "Facility Centers",    icon: Building,     path: "/facility-center"     },
  { id: "users",              value: 3947,  label: "Users",               icon: User,         path: "/users"               },
  { id: "coupons-available",  value: 29772, label: "Coupons Available",   icon: PieChart,     path: "/coupons-available"   },
  { id: "coupons-used",       value: 23230, label: "Coupons Used",        icon: BarChart3,    path: "/coupons-used"        },
  { id: "coupons-used-today", value: 0,     label: "Coupons Used Today",  icon: CalendarDays, path: "/coupons-used-today"  },
  { id: "foodbank-coupon",    value: 18760, label: "Foodbank Coupon",     icon: Ticket,       path: "/foodbank-coupon"     },
  { id: "sponsor-coupons",    value: 11012, label: "Sponsor Coupons",     icon: UserCircle2,  path: "/sponsor-coupons"     },
];

const quickActionsData = [
  { id: "coupon-purchase",   label: "Coupon Purchase",  icon: ShoppingCart, path: "/transfer-coupons"       },
  { id: "transfer-coupons",  label: "Transfer Coupons", icon: Repeat,       path: "/transfer-coupons-list"  },
  { id: "add-facility",      label: "Add Facility",     icon: Building2,    path: "/facility-center"        },
  { id: "view-reports",      label: "View Reports",     icon: LineChart,    path: "/reports/coupon-purchased"},
];

function fmt(n) { return n.toLocaleString(); }

/* ─── Chart Data ────────────────────────────────────────────────────── */

function generateChartData(date) {
  const year  = date.getFullYear();
  const month = date.getMonth();
  const days  = new Date(year, month + 1, 0).getDate();
  const mName = date.toLocaleDateString("en-US", { month: "short" });
  return [1,3,6,8,11,13,16,18,21,23,24,27,29,31]
    .filter(d => d <= days)
    .map(d => {
      const seed    = (d * 37 + month * 13 + year) % 100;
      const coupons = 8000 + seed * 320;
      return { date: `${mName} ${d}`, coupons };
    });
}

/* ─── Date Picker ───────────────────────────────────────────────────── */

function DatePickerBtn({ selectedDate, onChange, isMobile }) {
  const [showCal, setShowCal] = useState(false);
  const calRef    = useRef(null);
  const btnRef    = useRef(null);
  const dateLabel = selectedDate.toLocaleDateString('en-US', { month:'short', day:'numeric', year:'numeric' });

  useEffect(() => {
    const handler = e => { if (calRef.current && !calRef.current.contains(e.target)) setShowCal(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <div style={{ position:'relative', flexShrink:0, width: isMobile ? '100%' : 'auto' }} ref={calRef}>
      <button
        ref={btnRef}
        onClick={() => setShowCal(v => !v)}
        style={{
          display:'flex', alignItems:'center', gap:8,
          padding: isMobile ? '10px 14px' : '8px 16px',
          borderRadius:12, fontSize:14, fontWeight:500,
          border:`1.5px solid ${CAL_SIDEBAR}`, backgroundColor:'#fff', color:CAL_SIDEBAR,
          cursor:'pointer', whiteSpace:'nowrap', transition:'background 200ms',
          width: isMobile ? '100%' : 'auto', justifyContent: isMobile ? 'space-between' : 'flex-start',
        }}
        onMouseEnter={e => e.currentTarget.style.backgroundColor = CAL_ICON_BG}
        onMouseLeave={e => e.currentTarget.style.backgroundColor = '#fff'}
      >
        <span style={{ display:'flex', alignItems:'center', gap:8 }}>
          <Calendar size={15} style={{ color:CAL_SIDEBAR, flexShrink:0 }}/>
          <span>{dateLabel}</span>
        </span>
        <ChevronDown size={13} style={{ color:CAL_SIDEBAR, transform:showCal?'rotate(180deg)':'rotate(0)', transition:'transform 200ms', flexShrink:0 }}/>
      </button>
      {showCal && (
        <CalendarDropdown selected={selectedDate} onSelect={d => { onChange(d); setShowCal(false); }} onClose={() => setShowCal(false)} buttonRef={btnRef} />
      )}
    </div>
  );
}

/* ─── Stat Card ─────────────────────────────────────────────────────── */

function StatCard({ value, label, icon: Icon, isMobile }) {
  return (
    <div
      style={{
        background: "#fff",
        borderRadius: 12,
        border: "1px solid #e5e7eb",
        boxShadow: "0 1px 6px rgba(0,0,0,0.06)",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        cursor: "pointer",
        transition: "transform 0.2s, box-shadow 0.2s",
      }}
      onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 6px 20px rgba(200,74,20,0.12)"; }}
      onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 1px 6px rgba(0,0,0,0.06)"; }}
    >
      {/* Top accent bar */}
      <div style={{ height: 5, background: BRAND }} />

      <div style={{ padding: isMobile ? "12px 14px" : "14px 16px 14px 16px", flex: 1, display: "flex", flexDirection: "column" }}>
        {/* Value + Icon row */}
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 8 }}>
          <span style={{ fontSize: isMobile ? 22 : 28, fontWeight: 700, color: BRAND, lineHeight: 1.1 }}>
            {fmt(value)}
          </span>
          <div style={{
            width: isMobile ? 32 : 38, height: isMobile ? 32 : 38, borderRadius: "50%",
            background: BRAND_BG,
            display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
          }}>
            <Icon size={isMobile ? 14 : 17} style={{ color: BRAND }} />
          </div>
        </div>

        {/* Label */}
        <p style={{ margin: "8px 0 0 0", fontSize: isMobile ? 12 : 13, fontWeight: 600, color: "#374151" }}>
          {label}
        </p>

        {/* View details */}
        <div style={{ marginTop: "auto", paddingTop: 10, display: "flex", alignItems: "center", gap: 4, fontSize: 12, fontWeight: 500, color: BRAND }}>
          View details
          <ArrowRight size={11} />
        </div>
      </div>
    </div>
  );
}

/* ─── Chart Tooltip ─────────────────────────────────────────────────── */

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 8, padding: "8px 12px", boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}>
      <p style={{ margin: 0, fontSize: 11, color: "#6b7280" }}>{label}</p>
      <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 4 }}>
        <span style={{ width: 8, height: 8, borderRadius: "50%", background: BRAND, display: "inline-block" }} />
        <span style={{ fontSize: 13, fontWeight: 600, color: "#1e293b" }}>{payload[0].value.toLocaleString()}</span>
      </div>
    </div>
  );
}

/* ─── Quick Action Button ───────────────────────────────────────────── */

function QuickActionBtn({ icon: Icon, label, onClick, isMobile }) {
  return (
    <button
      onClick={onClick}
      style={{
        display: "flex", alignItems: "center", gap: 10,
        padding: isMobile ? "12px 14px" : "14px 16px", borderRadius: 12,
        border: "1px solid #e5e7eb", background: "#fafaf9",
        cursor: "pointer", textAlign: "left", width: "100%",
        transition: "all 0.2s",
      }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = BRAND; e.currentTarget.style.background = BRAND_BG; e.currentTarget.style.transform = "translateY(-2px)"; }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = "#e5e7eb"; e.currentTarget.style.background = "#fafaf9"; e.currentTarget.style.transform = "translateY(0)"; }}
    >
      <div style={{ width: isMobile ? 32 : 36, height: isMobile ? 32 : 36, borderRadius: 10, background: BRAND_BG, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
        <Icon size={isMobile ? 14 : 16} style={{ color: BRAND }} />
      </div>
      <span style={{ fontSize: isMobile ? 12 : 13, fontWeight: 600, color: "#374151" }}>{label}</span>
    </button>
  );
}

/* ─── Main Page ─────────────────────────────────────────────────────── */

export default function DashboardPage() {
  const [selectedDate, setSelectedDate] = useState(new Date(2025, 4, 24)); // May 24 2025
  const navigate = useNavigate();
  const width = useWindowWidth();

  const isMobile = width < 640;
  const isTablet = width >= 640 && width < 1024;

  const chartData  = useMemo(() => generateChartData(selectedDate), [selectedDate.getFullYear(), selectedDate.getMonth()]);
  const monthLabel = selectedDate.toLocaleDateString("en-US", { month: "long", year: "numeric" });

  // Stat cards: 2 cols mobile/tablet, 4 cols desktop
  const statColumns = isMobile ? "repeat(2, 1fr)" : isTablet ? "repeat(2, 1fr)" : "repeat(4, 1fr)";

  // Quick actions: 1 col on very small screens, 2 cols otherwise
  const quickActionColumns = isMobile ? "1fr" : "1fr 1fr";

  // IMPORTANT: fixed pixel height for the chart on mobile/tablet, since
  // ResponsiveContainer cannot resolve a percentage height when its
  // flex-column ancestor has no explicit height (this was why the chart
  // disappeared once the layout switched to column/stacked mode).
  const chartWrapperHeight = isMobile ? 240 : isTablet ? 280 : undefined;

  return (
    <div style={{
      fontFamily: "'Inter','Segoe UI',system-ui,sans-serif",
      padding: isMobile ? "16px 12px" : isTablet ? "18px 18px" : "20px 24px",
      minHeight: "100%",
    }}>

      {/* ── Page Header ── */}
      <div style={{
        display: "flex",
        alignItems: isMobile ? "stretch" : "flex-start",
        justifyContent: "space-between",
        flexDirection: isMobile ? "column" : "row",
        flexWrap: "wrap", gap: 12, marginBottom: 20,
      }}>
        <div>
          <h1 style={{ margin: 0, fontSize: isMobile ? 22 : 30, fontWeight: 700, color: BRAND, lineHeight: 1.2 }}>
            Dashboard
          </h1>
          <p style={{ margin: "4px 0 0 0", fontSize: 13, color: "#6b7280" }}>
            Welcome back, Admin! Here's what's happening today.
          </p>
          <div style={{ marginTop: 8, height: 4, width: 40, borderRadius: 99, background: BRAND }} />
        </div>
        <DatePickerBtn selectedDate={selectedDate} onChange={setSelectedDate} isMobile={isMobile} />
      </div>

      {/* ── Stat Cards ── */}
      <div style={{
        display: "grid",
        gridTemplateColumns: statColumns,
        gap: isMobile ? 10 : 14,
        marginBottom: 20,
      }}>
        {statCardsData.map(card => (
          <StatCard key={card.id} value={card.value} label={card.label} icon={card.icon} isMobile={isMobile} />
        ))}
      </div>

      {/* ── Bottom Row: Chart + Quick Actions ── */}
      <div style={{
        display: "flex",
        flexDirection: isMobile || isTablet ? "column" : "row",
        gap: 16,
        flexWrap: "wrap",
        alignItems: "stretch",
      }}>

        {/* Chart */}
        <div style={{
          flex: isMobile || isTablet ? "1 1 auto" : "1 1 400px",
          width: "100%",
          background: "#fff",
          borderRadius: 14,
          border: "1px solid #e5e7eb",
          padding: isMobile ? "14px 14px" : "18px 20px",
          boxShadow: "0 2px 12px rgba(0,0,0,0.05)",
          minHeight: isMobile ? 300 : isTablet ? 340 : 300,
          display: "flex",
          flexDirection: "column",
          boxSizing: "border-box",
        }}>
          <div style={{
            display: "flex",
            alignItems: isMobile ? "flex-start" : "center",
            flexDirection: isMobile ? "column" : "row",
            gap: isMobile ? 4 : 0,
            justifyContent: "space-between",
            marginBottom: 14,
          }}>
            <h2 style={{ margin: 0, fontSize: isMobile ? 14 : 15, fontWeight: 600, color: "#1e293b" }}>Coupon Overview</h2>
            <span style={{ fontSize: 12, color: "#9ca3af" }}>{monthLabel}</span>
          </div>

          {/*
            Chart wrapper: on desktop we keep flex:1 (parent has a real
            height because the row is height:stretch). On mobile/tablet,
            where the layout stacks into a column, we give an explicit
            pixel height so ResponsiveContainer has something concrete
            to measure against — otherwise it renders at 0 height.
          */}
          <div style={
            chartWrapperHeight
              ? { height: chartWrapperHeight, width: "100%" }
              : { flex: 1, minHeight: 240, width: "100%" }
          }>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 4, right: 4, left: isMobile ? -20 : -10, bottom: 0 }}>
                <defs>
                  <linearGradient id="couponGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%"   stopColor={BRAND} stopOpacity={0.30} />
                    <stop offset="100%" stopColor={BRAND} stopOpacity={0}    />
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} stroke="#f0f0f0" strokeDasharray="3 3" />
                <XAxis
                  dataKey="date"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: isMobile ? 9 : 10, fill: "#9ca3af" }}
                  interval={isMobile ? 1 : 0}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: isMobile ? 9 : 10, fill: "#9ca3af" }}
                  tickFormatter={v => `${v/1000}k`}
                  width={isMobile ? 30 : 40}
                />
                <Tooltip content={<CustomTooltip />} />
                <Area type="natural" dataKey="coupons" stroke={BRAND} strokeWidth={2} fill="url(#couponGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Quick Actions */}
        <div style={{
          flex: isMobile || isTablet ? "1 1 auto" : "0 1 340px",
          width: "100%",
          background: "#fff",
          borderRadius: 14,
          border: "1px solid #e5e7eb",
          padding: isMobile ? "14px 14px" : "18px 20px",
          boxShadow: "0 2px 12px rgba(0,0,0,0.05)",
          display: "flex",
          flexDirection: "column",
          boxSizing: "border-box",
        }}>
          <div style={{ marginBottom: 16 }}>
            <h2 style={{ margin: 0, fontSize: isMobile ? 14 : 15, fontWeight: 600, color: "#1e293b" }}>Quick Actions</h2>
          </div>

          {/* 2×2 grid (1 col on mobile) */}
          <div style={{
            display: "grid",
            gridTemplateColumns: quickActionColumns,
            gap: 10,
            flex: 1,
          }}>
            {quickActionsData.map(action => (
              <QuickActionBtn
                key={action.id}
                icon={action.icon}
                label={action.label}
                onClick={() => navigate(action.path)}
                isMobile={isMobile}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}