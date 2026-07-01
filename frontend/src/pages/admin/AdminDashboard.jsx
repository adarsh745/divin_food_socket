import { useState, useMemo } from "react";
import Sidebar, { sidebarMenu } from "./sidebar";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  Outlet,
  useLocation,
  useNavigate,
  useOutletContext,
} from "react-router-dom";
import {
  ArrowRight,
  BarChart3,
  Building,
  Building2,
  Calendar,
  CalendarDays,
  ChevronDown,
  LineChart,
  Menu,
  PieChart,
  Repeat,
  ShoppingCart,
  Ticket,
  User,
  UserCircle2,
  X,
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
import { DayPicker } from "react-day-picker";
import "react-day-picker/dist/style.css";


/* ============================================================
   DUMMY DATA
   ============================================================ */

const statCardsData = [
  { id: "programme-centers", value: 8, label: "Programme Centers", icon: Building2, path: "/programme-center" },
  { id: "facility-centers", value: 8, label: "Facility Centers", icon: Building, path: "/facility-center" },
  { id: "users", value: 3947, label: "Users", icon: User, path: "/users" },
  { id: "coupons-available", value: 29772, label: "Coupons Available", icon: PieChart, path: "/coupons-available" },
  { id: "coupons-used", value: 23230, label: "Coupons Used", icon: BarChart3, path: "/coupons-used" },
  { id: "coupons-used-today", value: 0, label: "Coupons Used Today", icon: CalendarDays, path: "/coupons-used-today" },
  { id: "foodbank-coupon", value: 18760, label: "Foodbank Coupon", icon: Ticket, path: "/foodbank-coupon" },
  { id: "sponsor-coupons", value: 11012, label: "Sponsor Coupons", icon: UserCircle2, path: "/sponsor-coupons" },
];

const quickActionsData = [
  { id: "coupon-purchase", label: "Coupon Purchase", icon: ShoppingCart },
  { id: "transfer-coupons", label: "Transfer Coupons", icon: Repeat },
  { id: "add-facility", label: "Add Facility", icon: Building2 },
  { id: "view-reports", label: "View Reports", icon: LineChart },
];

const standalonePageTitles = {
  "/users": "Users",
  "/coupons-available": "Coupons Available",
  "/coupons-used": "Coupons Used",
  "/coupons-used-today": "Coupons Used Today",
  "/foodbank-coupon": "Foodbank Coupon",
  "/sponsor-coupons": "Sponsor Coupons",
};

function formatNumber(value) {
  return value.toLocaleString();
}

/* ============================================================
   DYNAMIC CHART DATA GENERATOR
   ============================================================ */

function generateCouponOverviewData(selectedDate) {
  const year = selectedDate.getFullYear();
  const month = selectedDate.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const monthName = selectedDate.toLocaleDateString("en-US", { month: "short" });

  const sampleDays = [1, 3, 6, 8, 11, 13, 16, 18, 21, 23, 24, 27, 29, 31];

  return sampleDays
    .filter((day) => day <= daysInMonth)
    .map((day) => {
      const seed = (day * 37 + month * 13 + year) % 100;
      const coupons = 8000 + seed * 320;
      return { date: `${monthName} ${day}`, coupons };
    });
}

/* ============================================================
   DATE PICKER
   ============================================================ */

function DatePicker({ selectedDate, onChange }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex items-center gap-2 self-start rounded-xl border border-[#E7E5E4] bg-white px-3.5 py-2 shadow-sm transition-shadow hover:shadow-md"
      >
        <Calendar size={16} className="text-[#D35219]" />
        <span className="text-[14px] font-medium text-[#2D2D2D]">
          {selectedDate.toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          })}
        </span>
        <ChevronDown size={15} className="text-[#6B7280]" />
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
          <div className="absolute right-0 z-50 mt-2 rounded-2xl border border-[#E7E5E4] bg-white p-2 shadow-xl [--rdp-accent-color:#D35219] [--rdp-background-color:#F6944B]">
            <DayPicker
              mode="single"
              selected={selectedDate}
              onSelect={(date) => {
                if (date) {
                  onChange(date);
                  setIsOpen(false);
                }
              }}
              captionLayout="dropdown"
              startMonth={new Date(2000, 0)}
              endMonth={new Date(2035, 11)}
              className="[--rdp-dropdown-gap:0.375rem]"
              classNames={{
                dropdowns: "flex items-center gap-1.5",
                month_caption: "flex items-center justify-center px-1 pb-2",
              }}
              styles={{
                select: {
                  color: "#D35219",
                  fontWeight: 600,
                  fontSize: "13px",
                  border: "1px solid #E7E5E4",
                  borderRadius: "8px",
                  padding: "4px 6px",
                  backgroundColor: "#FCFAF8",
                },
              }}
            />
          </div>
        </>
      )}
    </div>
  );
}

/* ============================================================
   HEADER
   ============================================================ */

function Header({ title, subtitle, selectedDate, onDateChange, onMobileMenuClick }) {
  return (
    <div className="mb-3 flex flex-shrink-0 flex-col gap-3 md:flex-row md:items-center md:justify-between lg:mb-4">
      <div className="flex items-center gap-3">
        <button onClick={onMobileMenuClick} className="text-[#2D2D2D] md:hidden">
          <Menu size={24} />
        </button>
        <div>
          <h1 className="text-[24px] font-bold leading-tight text-[#D35219] sm:text-[28px] lg:text-[32px]">
            {title}
          </h1>
          {subtitle && <p className="mt-0.5 text-[13px] text-[#6B7280]">{subtitle}</p>}
          <div className="mt-2 h-1 w-10 rounded-full bg-[#D35219]" />
        </div>
      </div>

      <DatePicker selectedDate={selectedDate} onChange={onDateChange} />
    </div>
  );
}

/* ============================================================
   STAT CARDS
   ============================================================ */

function StatCard({ value, label, icon: Icon }) {
  return (
    <div className="relative flex flex-col overflow-hidden rounded-[14px] border border-[#E7E5E4] bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md cursor-pointer">
      <div className="h-1.5 bg-[#D35219]" />
      <div className="flex flex-1 flex-col p-3.5 lg:p-4">
        <div className="flex items-start justify-between gap-2">
          <span className="text-[24px] font-bold leading-none text-[#D35219] lg:text-[28px]">
            {formatNumber(value)}
          </span>
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F6944B]/20 lg:h-10 lg:w-10">
            <Icon size={18} className="text-[#D35219]" />
          </div>
        </div>
        <h3 className="mt-2 text-[13px] font-semibold text-[#2D2D2D] lg:text-[14px]">{label}</h3>
        <div className="mt-auto flex items-center gap-1 pt-2 text-[12px] font-medium text-[#D35219]">
          View details
          <ArrowRight size={12} />
        </div>
      </div>
    </div>
  );
}

function StatCardsGrid() {
  return (
    <div className="mb-3 grid flex-shrink-0 grid-cols-2 gap-3 sm:grid-cols-2 lg:mb-4 lg:grid-cols-4 lg:gap-4">
      {statCardsData.map((card) => (
        <StatCard
          key={card.id}
          value={card.value}
          label={card.label}
          icon={card.icon}
          path={card.path}
        />
      ))}
    </div>
  );
}

/* ============================================================
   CHART
   ============================================================ */

function CustomTooltip({ active, payload, label }) {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-lg border border-[#E7E5E4] bg-white px-3 py-2 shadow-md">
        <p className="text-[12px] font-medium text-[#6B7280]">{label}</p>
        <div className="mt-1 flex items-center gap-1">
          <span className="h-2 w-2 rounded-full bg-[#D35219]" />
          <span className="text-[13px] font-semibold text-[#2D2D2D]">
            {payload[0].value.toLocaleString()}
          </span>
        </div>
      </div>
    );
  }
  return null;
}

function CouponOverviewChart({ selectedDate }) {
  const couponOverviewData = useMemo(() => generateCouponOverviewData(selectedDate), [
    selectedDate.getFullYear(),
    selectedDate.getMonth(),
  ]);

  const monthLabel = selectedDate.toLocaleDateString("en-US", { month: "long", year: "numeric" });

  return (
    <div className="flex h-[280px] flex-col rounded-[18px] border border-[#E7E5E4] bg-white p-4 shadow-[0_10px_30px_rgba(105,30,11,0.06)] md:h-auto md:min-h-0 md:flex-1 lg:p-5">
      <div className="mb-2 flex flex-shrink-0 items-center justify-between">
        <h2 className="text-[15px] font-semibold text-[#2D2D2D] lg:text-[16px]">Coupon Overview</h2>
        <span className="text-[12px] font-medium text-[#6B7280]">{monthLabel}</span>
      </div>
      <div className="min-h-0 flex-1">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={couponOverviewData}>
            <defs>
              <linearGradient id="couponGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#D35219" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#D35219" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} stroke="#E7E5E4" strokeDasharray="3 3" />
            <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "#6B7280" }} />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11, fill: "#6B7280" }}
              tickFormatter={(value) => `${value / 1000}k`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area type="natural" dataKey="coupons" stroke="#D35219" strokeWidth={2.5} fill="url(#couponGradient)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

/* ============================================================
   QUICK ACTIONS
   ============================================================ */

function QuickActionCard({ icon: Icon, label, onClick }) {
  return (
    <button
      onClick={onClick}
      className="flex h-full min-h-[56px] items-center gap-2.5 rounded-[14px] border border-[#E7E5E4] bg-[#FCFAF8] px-3.5 py-3 text-left shadow-[0_8px_24px_rgba(105,30,11,0.04)] transition-all duration-200 hover:-translate-y-1 hover:border-[#D35219] hover:bg-[#F6944B]/10 hover:shadow-[0_12px_30px_rgba(211,82,25,0.12)] lg:min-h-[64px]"
    >
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F6944B]/20 lg:h-10 lg:w-10">
        <Icon size={16} className="text-[#D35219]" />
      </div>
      <span className="text-[13px] font-semibold leading-tight text-[#2D2D2D] lg:text-[14px]">
        {label}
      </span>
    </button>
  );
}

function QuickActions() {
  return (
    <div className="flex w-full flex-col rounded-[18px] border border-[#E7E5E4] bg-white p-4 shadow-[0_10px_30px_rgba(105,30,11,0.06)] lg:w-[320px] lg:flex-none lg:p-5 xl:w-[360px]">
      <div className="mb-3 flex-shrink-0">
        <h2 className="text-[15px] font-semibold text-[#2D2D2D] lg:text-[16px]">Quick Actions</h2>
        <p className="mt-0.5 text-[12px] text-[#6B7280]">Common tasks for daily admin work</p>
      </div>

      <div className="grid flex-1 grid-cols-2 items-stretch gap-2.5 lg:grid-cols-1 lg:gap-3 xl:grid-cols-2">
        {quickActionsData.map((action) => (
          <QuickActionCard
            key={action.id}
            icon={action.icon}
            label={action.label}
            onClick={() => console.log(`${action.label} clicked`)}
          />
        ))}
      </div>
    </div>
  );
}

/* ============================================================
   MODALS
   ============================================================ */

function ConfirmModal({ title, message, confirmLabel, onCancel, onConfirm, danger }) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 px-4">
      <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl">
        <h3 className="text-[20px] font-bold text-[#2D2D2D]">{title}</h3>
        <p className="mt-2 text-[14px] text-[#6B7280]">{message}</p>

        <div className="mt-6 flex justify-end gap-3">
          <button
            onClick={onCancel}
            className="rounded-xl border border-[#E7E5E4] px-4 py-2.5 text-[14px] font-medium text-[#2D2D2D] transition-colors hover:bg-[#F8F3F0]"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className={`rounded-xl px-4 py-2.5 text-[14px] font-medium text-white transition-colors ${
              danger ? "bg-[#DC2626] hover:bg-red-700" : "bg-[#D35219] hover:bg-[#F6944B]"
            }`}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   PAGES
   ============================================================ */

function DashboardPage() {
  const { selectedDate, onDateChange, onMobileMenuClick } = useOutletContext();

  return (
    <div className="flex min-h-full flex-col md:h-full">
      <Header
        title="Dashboard"
        subtitle="Welcome back, Admin! Here's what's happening today."
        selectedDate={selectedDate}
        onDateChange={onDateChange}
        onMobileMenuClick={onMobileMenuClick}
      />
      <StatCardsGrid />
      <div className="flex flex-col gap-3 md:min-h-0 md:flex-1 lg:flex-row lg:items-stretch lg:gap-4">
        <CouponOverviewChart selectedDate={selectedDate} />
        <QuickActions />
      </div>
    </div>
  );
}

function PlaceholderPage({ title }) {
  const { selectedDate, onDateChange, onMobileMenuClick } = useOutletContext();

  return (
    <div className="flex min-h-full flex-col">
      <Header
        title={title}
        selectedDate={selectedDate}
        onDateChange={onDateChange}
        onMobileMenuClick={onMobileMenuClick}
      />
      <div className="rounded-2xl border border-dashed border-[#E7E5E4] bg-white/50 p-12 text-center text-[14px] text-[#6B7280]">
        This page is under construction.
      </div>
    </div>
  );
}

function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F8F3F0]">
      <div className="w-full max-w-sm rounded-2xl border border-[#E7E5E4] bg-white p-8 text-center shadow-sm">
        <h1 className="text-[28px] font-bold text-[#D35219]">Login</h1>
        <p className="mt-2 text-[14px] text-[#6B7280]">This is a placeholder login page.</p>
        <Link
          to="/"
          className="mt-6 inline-block rounded-xl bg-[#D35219] px-5 py-2.5 text-[14px] font-medium text-white hover:bg-[#F6944B]"
        >
          Back to Dashboard
        </Link>
      </div>
    </div>
  );
}

/* ============================================================
   SHARED LAYOUT (Sidebar + Header persist; Outlet swaps content)
   ============================================================ */

function DashboardLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());

  const isDashboard = location.pathname === "/";
  const matchedMenuItem = sidebarMenu.find((item) => item.path === location.pathname);
  const activeId = matchedMenuItem ? matchedMenuItem.id : null;

  const confirmLogout = () => {
    setShowLogoutModal(false);
    navigate("/login");
  };

  const confirmDelete = () => {
    setShowDeleteModal(false);
    navigate("/login");
  };

  return (
    <div className="flex h-screen flex-col bg-[#F8F3F0] md:flex-row">
      <Sidebar
        activeId={activeId}
        isMobileOpen={isMobileOpen}
        onMobileClose={() => setIsMobileOpen(false)}
      />

      <main
        className={`flex-1 overflow-y-auto px-4 py-4 sm:px-6 sm:py-5 lg:px-7 lg:py-6 ${
          isDashboard ? "md:h-screen md:overflow-hidden" : ""
        }`}
      >
        <Outlet
          context={{
            selectedDate,
            onDateChange: setSelectedDate,
            onMobileMenuClick: () => setIsMobileOpen(true),
          }}
        />
      </main>

      {showLogoutModal && (
        <ConfirmModal
          title="Logout"
          message="Are you sure you want to logout?"
          confirmLabel="Logout"
          onCancel={() => setShowLogoutModal(false)}
          onConfirm={confirmLogout}
        />
      )}

      {showDeleteModal && (
        <ConfirmModal
          title="Delete Account"
          message="This action cannot be undone. Are you sure you want to delete your account?"
          confirmLabel="Delete"
          danger
          onCancel={() => setShowDeleteModal(false)}
          onConfirm={confirmDelete}
        />
      )}
    </div>
  );
}

/* ============================================================
   ROOT APP
   ============================================================ */

const placeholderRoutes = [
  "/programme-center",
  "/transfer-coupons",
  "/transfer-coupons-list",
  "/sponsor-list",
  "/sponsor-purchase",
  "/reports",
  "/sponsor-coupon-history",
  "/facility-center",
  "/facility-transaction",
  "/constituencies",
  "/temporary-data",
  "/print-pass",
  "/users",
  "/coupons-available",
  "/coupons-used",
  "/coupons-used-today",
  "/foodbank-coupon",
  "/sponsor-coupons",
];

function getPlaceholderTitle(path) {
  const menuMatch = sidebarMenu.find((item) => item.path === path);
  if (menuMatch) return menuMatch.label;
  return standalonePageTitles[path] || "Page";
}

function AdminDashboard() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route element={<DashboardLayout />}>
          <Route path="/" element={<DashboardPage />} />
          {placeholderRoutes.map((path) => (
            <Route key={path} path={path} element={<PlaceholderPage title={getPlaceholderTitle(path)} />} />
          ))}
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default AdminDashboard;