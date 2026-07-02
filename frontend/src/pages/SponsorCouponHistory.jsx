import { useState, useMemo, useRef, useEffect, useLayoutEffect } from "react";
import { createPortal } from "react-dom";
import { Search, ChevronLeft, ChevronRight, ChevronUp, ChevronDown, MoreVertical, X } from "lucide-react";

/* ─── Data ──────────────────────────────────────────────────────────── */

const initialSponsorData = [
  { id: 1,  name: "Srinivas", sponsorId: "SYD986701",  phone: "9865647890", programmeCenter: "DIVINE FOOD ARMY", purchaseCoupon: 1, totalFoodbankCoupon: 1, usedFoodbankCoupons: 0, remainingFoodbankCoupons: 1, totalSponsorCoupons: 0 },
  { id: 2,  name: "Tinku",    sponsorId: "SYD986702",  phone: "9086757659", programmeCenter: "DIVINE FOOD ARMY", purchaseCoupon: 1, totalFoodbankCoupon: 1, usedFoodbankCoupons: 0, remainingFoodbankCoupons: 1, totalSponsorCoupons: 0 },
  { id: 3,  name: "Dileep",   sponsorId: "SYD986703",  phone: "9865647890", programmeCenter: "DIVINE FOOD ARMY", purchaseCoupon: 1, totalFoodbankCoupon: 1, usedFoodbankCoupons: 0, remainingFoodbankCoupons: 1, totalSponsorCoupons: 0 },
  { id: 4,  name: "Praveen",  sponsorId: "SYD986704",  phone: "9078967542", programmeCenter: "DIVINE FOOD ARMY", purchaseCoupon: 1, totalFoodbankCoupon: 1, usedFoodbankCoupons: 0, remainingFoodbankCoupons: 1, totalSponsorCoupons: 0 },
  { id: 5,  name: "Suresh",   sponsorId: "SYD986705",  phone: "9879290876", programmeCenter: "DIVINE FOOD ARMY", purchaseCoupon: 1, totalFoodbankCoupon: 1, usedFoodbankCoupons: 0, remainingFoodbankCoupons: 1, totalSponsorCoupons: 0 },
  { id: 6,  name: "Likhith",  sponsorId: "SYD986706",  phone: "9876543120", programmeCenter: "DIVINE FOOD ARMY", purchaseCoupon: 1, totalFoodbankCoupon: 1, usedFoodbankCoupons: 0, remainingFoodbankCoupons: 1, totalSponsorCoupons: 0 },
  { id: 7,  name: "Eshwar",   sponsorId: "SYD986707",  phone: "9786222098", programmeCenter: "DIVINE FOOD ARMY", purchaseCoupon: 1, totalFoodbankCoupon: 1, usedFoodbankCoupons: 0, remainingFoodbankCoupons: 1, totalSponsorCoupons: 0 },
  { id: 8,  name: "Bhanu",    sponsorId: "SYD986708",  phone: "9087654232", programmeCenter: "DIVINE FOOD ARMY", purchaseCoupon: 1, totalFoodbankCoupon: 1, usedFoodbankCoupons: 0, remainingFoodbankCoupons: 1, totalSponsorCoupons: 0 },
  { id: 9,  name: "Sanjay",   sponsorId: "SYD986709",  phone: "9865647089", programmeCenter: "DIVINE FOOD ARMY", purchaseCoupon: 1, totalFoodbankCoupon: 1, usedFoodbankCoupons: 0, remainingFoodbankCoupons: 1, totalSponsorCoupons: 0 },
  { id: 10, name: "Sunny",    sponsorId: "SYD9867011", phone: "9868711789", programmeCenter: "DIVINE FOOD ARMY", purchaseCoupon: 1, totalFoodbankCoupon: 1, usedFoodbankCoupons: 0, remainingFoodbankCoupons: 1, totalSponsorCoupons: 0 },
  { id: 11, name: "Ramesh",   sponsorId: "SYD9867012", phone: "9876512340", programmeCenter: "DIVINE FOOD ARMY", purchaseCoupon: 1, totalFoodbankCoupon: 1, usedFoodbankCoupons: 0, remainingFoodbankCoupons: 1, totalSponsorCoupons: 0 },
  { id: 12, name: "Geetha",   sponsorId: "SYD9867013", phone: "9876512341", programmeCenter: "DIVINE FOOD ARMY", purchaseCoupon: 1, totalFoodbankCoupon: 1, usedFoodbankCoupons: 0, remainingFoodbankCoupons: 1, totalSponsorCoupons: 0 },
  { id: 13, name: "Anil",     sponsorId: "SYD9867014", phone: "9876512342", programmeCenter: "DIVINE FOOD ARMY", purchaseCoupon: 1, totalFoodbankCoupon: 1, usedFoodbankCoupons: 0, remainingFoodbankCoupons: 1, totalSponsorCoupons: 0 },
  { id: 14, name: "Vinod",    sponsorId: "SYD9867015", phone: "9876512343", programmeCenter: "DIVINE FOOD ARMY", purchaseCoupon: 1, totalFoodbankCoupon: 1, usedFoodbankCoupons: 0, remainingFoodbankCoupons: 1, totalSponsorCoupons: 0 },
];

const ENTRIES_OPTIONS = [10, 25, 50, 100];
const PROGRAMME_CENTERS = ["DIVINE FOOD ARMY"];

const BD = "1px solid #d1d5db";        // shared cell border colour
const BRAND = "#C84A14";               // burnt-orange brand colour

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

/* ─── Action Menu (portal-based) ───────────────────────────────────── */

function RowActionMenu({ rowId, onView, onEdit, onDelete }) {
  const [open, setOpen] = useState(false);
  const btnRef          = useRef(null);
  const [pos, setPos]   = useState({ top: 0, left: 0 });

  const calcPos = () => {
    if (!btnRef.current) return;
    const r = btnRef.current.getBoundingClientRect();
    setPos({ top: r.bottom + window.scrollY + 2, left: r.right + window.scrollX });
  };

  useLayoutEffect(() => {
    if (!open) return;
    calcPos();
    window.addEventListener("scroll", calcPos, true);
    window.addEventListener("resize",  calcPos);
    return () => {
      window.removeEventListener("scroll", calcPos, true);
      window.removeEventListener("resize",  calcPos);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handler = (e) => {
      if (btnRef.current?.contains(e.target)) return;
      if (e.target.closest("[data-sponsor-menu]")) return;
      setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);

  const menu = open ? createPortal(
    <div
      data-sponsor-menu
      style={{
        position: "absolute",
        top: pos.top,
        left: pos.left,
        transform: "translateX(-100%)",
        zIndex: 9999,
        background: "#fff",
        border: "1px solid #e5e7eb",
        borderRadius: 8,
        boxShadow: "0 4px 16px rgba(0,0,0,0.10)",
        minWidth: 120,
        padding: "4px 0",
      }}
    >
      {[
        { label: "View",   color: "#374151", fn: onView   },
        { label: "Edit",   color: BRAND,     fn: onEdit   },
        { label: "Delete", color: "#DC2626", fn: onDelete },
      ].map(({ label, color, fn }) => (
        <button
          key={label}
          onClick={() => { fn(); setOpen(false); }}
          style={{
            display: "block", width: "100%", padding: "7px 16px",
            background: "none", border: "none", cursor: "pointer",
            fontSize: 13, fontWeight: 500, color, textAlign: "left",
          }}
          onMouseEnter={e => e.currentTarget.style.background = "#FEF2EC"}
          onMouseLeave={e => e.currentTarget.style.background = "none"}
        >
          {label}
        </button>
      ))}
    </div>,
    document.body
  ) : null;

  return (
    <>
      <button
        ref={btnRef}
        onClick={() => setOpen(p => !p)}
        style={{
          background: "none", border: "none", cursor: "pointer",
          padding: "2px 4px", borderRadius: 4,
          color: BRAND, display: "flex", alignItems: "center",
        }}
        onMouseEnter={e => e.currentTarget.style.color = "#A83A0E"}
        onMouseLeave={e => e.currentTarget.style.color = BRAND}
      >
        <MoreVertical size={18} />
      </button>
      {menu}
    </>
  );
}

/* ─── Pagination ────────────────────────────────────────────────────── */

function getPages(current, total) {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const set = new Set([1, total, current]);
  if (current > 1) set.add(current - 1);
  if (current < total) set.add(current + 1);
  return [...set].sort((a, b) => a - b);
}

function Pagination({ currentPage, totalPages, onPageChange, isMobile }) {
  const pages = getPages(currentPage, totalPages);
  let prev = null;

  const size = isMobile ? 26 : 28;

  const pageBtn = (label, onClick, active, disabled) => (
    <button
      key={typeof label === "number" ? label : String(label)}
      onClick={onClick}
      disabled={disabled}
      style={{
        minWidth: size, height: size, padding: "0 6px",
        display: "flex", alignItems: "center", justifyContent: "center",
        border: `1px solid ${active ? BRAND : "#d1d5db"}`,
        borderRadius: 4,
        background: active ? BRAND : "#fff",
        color: active ? "#fff" : disabled ? "#d1d5db" : "#374151",
        fontSize: 13, fontWeight: active ? 600 : 400,
        cursor: disabled ? "not-allowed" : "pointer",
        transition: "all 0.15s",
        flexShrink: 0,
      }}
    >
      {label}
    </button>
  );

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 3, flexWrap: "wrap" }}>
      {pageBtn(<ChevronLeft size={13} />, () => onPageChange(Math.max(1, currentPage - 1)), false, currentPage === 1)}
      {pages.map((p) => {
        const gap = prev !== null && p - prev > 1;
        prev = p;
        return (
          <span key={p} style={{ display: "flex", alignItems: "center", gap: 3 }}>
            {gap && <span style={{ color: "#9ca3af", fontSize: 13, padding: "0 2px" }}>…</span>}
            {pageBtn(p, () => onPageChange(p), p === currentPage, false)}
          </span>
        );
      })}
      {pageBtn(<ChevronRight size={13} />, () => onPageChange(Math.min(totalPages, currentPage + 1)), false, currentPage === totalPages)}
    </div>
  );
}

/* ─── Sponsor Form Modal ────────────────────────────────────────────── */

function SponsorFormModal({ mode, initialData, onClose, onSave, isMobile }) {
  const isReadOnly = mode === "view";
  const [form, setForm] = useState(
    initialData || { name: "", sponsorId: "", phone: "", constituency: "", occupation: "", coupons: "" }
  );

  const handleChange = (field) => (e) => setForm(p => ({ ...p, [field]: e.target.value }));
  const handleSubmit = (e) => {
    e.preventDefault();
    if (isReadOnly) return;
    if (!form.name.trim() || !form.sponsorId.trim() || !form.phone.trim()) return;
    onSave({ ...form, coupons: Number(form.coupons) || 0 });
  };

  const fields = [
    { key: "name",         label: "Name",                  placeholder: "e.g. Ravi Kumar",   required: true },
    { key: "sponsorId",    label: "Sponsor ID",            placeholder: "e.g. SYD986712",    required: true },
    { key: "phone",        label: "Phone",                 placeholder: "e.g. 9876543210",   required: true },
    { key: "constituency", label: "Assembly Constituency", placeholder: "Optional" },
    { key: "occupation",   label: "Occupation",            placeholder: "Optional" },
    { key: "coupons",      label: "Purchased Coupon",      placeholder: "e.g. 5",            type: "number" },
  ];

  const titles = { add: "Add New Sponsor", edit: "Edit Sponsor", view: "Sponsor Details" };

  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 99999,
      background: "rgba(0,0,0,0.45)",
      display: "flex", alignItems: isMobile ? "flex-end" : "center", justifyContent: "center",
      padding: isMobile ? 0 : 16,
    }}>
      <div style={{
        background: "#fff",
        borderRadius: isMobile ? "16px 16px 0 0" : 12,
        width: "100%",
        maxWidth: isMobile ? "100%" : 460,
        maxHeight: isMobile ? "92vh" : "90vh",
        overflowY: "auto",
        boxShadow: "0 20px 60px rgba(0,0,0,0.2)",
        boxSizing: "border-box",
      }}>
        {/* Header */}
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: isMobile ? "14px 18px" : "16px 24px", borderBottom: BD,
          position: "sticky", top: 0, background: "#fff", zIndex: 1,
        }}>
          <h3 style={{ margin: 0, fontSize: isMobile ? 16 : 17, fontWeight: 700, color: BRAND }}>{titles[mode]}</h3>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", color: "#94a3b8", padding: 4, borderRadius: 6 }}>
            <X size={18} />
          </button>
        </div>

        

        {/* Form */}
        <form onSubmit={handleSubmit} style={{ padding: isMobile ? "16px 18px" : "20px 24px", display: "flex", flexDirection: "column", gap: 14 }}>
          {fields.map(field => (
            <div key={field.key}>
              <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "#374151", marginBottom: 4 }}>
                {field.label}
                {field.required && !isReadOnly && <span style={{ color: BRAND }}> *</span>}
              </label>
              <input
                type={field.type || "text"}
                value={form[field.key]}
                onChange={handleChange(field.key)}
                placeholder={isReadOnly ? "—" : field.placeholder}
                required={field.required && !isReadOnly}
                readOnly={isReadOnly}
                style={{
                  width: "100%", padding: "8px 10px", fontSize: 13,
                  border: BD, borderRadius: 6, outline: "none",
                  background: isReadOnly ? "#f8fafc" : "#fff",
                  color: "#1e293b", boxSizing: "border-box",
                }}
                onFocus={e => !isReadOnly && (e.target.style.borderColor = BRAND)}
                onBlur={e => e.target.style.borderColor = "#d1d5db"}
              />
            </div>
          ))}

          <div style={{ display: "flex", justifyContent: "flex-end", gap: 10, marginTop: 6, flexWrap: "wrap" }}>
            <button type="button" onClick={onClose} style={{ flex: isMobile ? "1 1 auto" : "0 0 auto", padding: "8px 18px", fontSize: 13, fontWeight: 600, border: BD, borderRadius: 8, background: "#fff", cursor: "pointer", color: "#475569" }}>
              {isReadOnly ? "Close" : "Cancel"}
            </button>
            {!isReadOnly && (
              <button type="submit" style={{ flex: isMobile ? "1 1 auto" : "0 0 auto", padding: "8px 18px", fontSize: 13, fontWeight: 600, border: "none", borderRadius: 8, background: BRAND, color: "#fff", cursor: "pointer" }}>
                {mode === "edit" ? "Save Changes" : "Add Sponsor"}
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}

/* ─── Main Page ─────────────────────────────────────────────────────── */

export default function SponsorCouponHistory() {
  const [sponsors, setSponsors] = useState(initialSponsorData);
  const [entriesPerPage, setEntriesPerPage] = useState(10);
  const [searchTerm, setSearchTerm]     = useState("");
  const [filterCenter, setFilterCenter] = useState("All");
  const [currentPage, setCurrentPage]   = useState(1);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingSponsor, setEditingSponsor] = useState(null);
  const [viewingSponsor, setViewingSponsor] = useState(null);

  const width = useWindowWidth();
  const isMobile = width < 640;
  const isTablet = width >= 640 && width < 1024;
  const isCompact = isMobile || isTablet; // shared small-screen adjustments

  /* Filter */
  const filtered = useMemo(() => {
    const t = searchTerm.toLowerCase().trim();
    return sponsors.filter(s => {
      const matchesSearch = !t || s.name.toLowerCase().includes(t) || s.sponsorId.toLowerCase().includes(t) || s.phone.includes(t);
      const matchesCenter = filterCenter === "All" || s.programmeCenter === filterCenter;
      return matchesSearch && matchesCenter;
    });
  }, [searchTerm, sponsors, filterCenter]);

  /* Pagination */
  const totalEntries = filtered.length;
  const totalPages   = Math.max(1, Math.ceil(totalEntries / entriesPerPage));
  const startIndex   = (currentPage - 1) * entriesPerPage;
  const pageRows     = filtered.slice(startIndex, startIndex + entriesPerPage);
  const showStart    = totalEntries === 0 ? 0 : startIndex + 1;
  const showEnd      = Math.min(startIndex + entriesPerPage, totalEntries);

  /* Handlers */
  const handleAdd = (data) => {
    setSponsors(prev => [{ id: Date.now(), ...data }, ...prev]);
    setShowAddModal(false);
    setCurrentPage(1);
  };

  const handleUpdate = (data) => {
    if (!editingSponsor) return;
    setSponsors(prev => prev.map(s => s.id === editingSponsor.id ? { ...s, ...data } : s));
    setEditingSponsor(null);
  };

  const handleDelete = (id) => {
    setSponsors(prev => prev.filter(s => s.id !== id));
  };

  const handleExport = () => {
    const headers = [
      "Sl.No",
      "Sponsor Name",
      "Sponsor ID",
      "Programme Center",
      "Purchase Coupon",
      "Total Foodbank Coupon",
      "Used Foodbank Coupons",
      "RemainingFoodbank Coupons",
      "Total Sponsor Coupons",
    ];

    const rows = filtered.map((sponsor, index) => [
      index + 1,
      sponsor.name,
      sponsor.sponsorId,
      sponsor.programmeCenter,
      sponsor.purchaseCoupon,
      sponsor.totalFoodbankCoupon,
      sponsor.usedFoodbankCoupons,
      sponsor.remainingFoodbankCoupons,
      sponsor.totalSponsorCoupons,
    ]);

    const csv = [headers, ...rows]
      .map(row => row.map(value => `"${String(value).replace(/"/g, '""')}"`).join(","))
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "transaction-sponsor-history.csv";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  /* Column definitions */
  const COLS = [
    { label: "Sl.No",                     align: "center", w: 64 },
    { label: "Sponsor Name",              align: "left",   w: null },
    { label: "Sponsor ID",                align: "left",   w: null },
    { label: "Programme Center",          align: "left",   w: 180 },
    { label: "Purchase Coupon",           align: "center", w: 140 },
    { label: "Total Foodbank Coupon",     align: "center", w: 160 },
    { label: "Used Foodbank Coupons",     align: "center", w: 170 },
    { label: "RemainingFoodbank Coupons", align: "center", w: 200 },
    { label: "Total Sponsor Coupons",     align: "center", w: 170 },
  ];

  return (
    <div style={{
      fontFamily: "'Inter','Segoe UI',system-ui,sans-serif",
      padding: "0 12px 16px",
      minHeight: "100%",
    }}>

      {/* ── Page Header ── */}
      <div style={{
        display: "flex",
        alignItems: "center",
        flexDirection: isMobile ? "column" : "row",
        justifyContent: isMobile ? "flex-start" : "space-between",
        flexWrap: "wrap", gap: 2, marginBottom: 2,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
          <h1 style={{ margin: 0, fontSize: isMobile ? 22 : 28, fontWeight: 700, color: BRAND }}>
            Transaction Sponsor History
          </h1>
          {isMobile && (
            <p style={{ margin: "4px 0 0", fontSize: 13, color: "#6b7280" }}>
              <span style={{ color: BRAND, fontWeight: 600 }}>Home</span>
              {" / Reports / Transaction Sponsor History"}
            </p>
          )}
        </div>

        {/* Desktop: breadcrumb to the far right */}
        {!isMobile && (
          <div style={{ marginLeft: "auto" }}>
            <p style={{ margin: 0, fontSize: 14, color: "#6b7280" }}>
              <span style={{ color: BRAND, fontWeight: 600 }}>Home</span>
              {" / Reports / Transaction Sponsor History"}
            </p>
          </div>
        )}
      </div>

      {/* ── Card ── */}
      <div style={{ background: "#fff", borderRadius: 10, boxShadow: "0 1px 8px rgba(0,0,0,0.08)", overflow: "hidden" }}>

        {/* ── Toolbar ── */}
        <div>
          {/* Filter row */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, padding: isMobile ? "14px 16px" : "16px 18px", borderBottom: BD }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
              <label style={{ fontSize: 13, fontWeight: 600, color: BRAND, whiteSpace: "nowrap" }}>
                Filter by programme Center
              </label>
              <select
                value={filterCenter}
                onChange={e => { setFilterCenter(e.target.value); setCurrentPage(1); }}
                style={{ border: BD, borderRadius: 4, padding: "6px 10px", fontSize: 13, color: "#1e293b", background: "#fff", outline: "none", minWidth: 220 }}
              >
                <option value="All">Choose programme center</option>
                {PROGRAMME_CENTERS.map(center => (
                  <option key={center} value={center}>{center}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Controls row: entries (left) and search+export (right). On mobile entries are shown above the table instead. */}
          <div style={{ display: isMobile ? "flex" : "flex", flexDirection: isMobile ? "column" : "row", alignItems: isMobile ? "stretch" : "center", justifyContent: "space-between", gap: 12, padding: isMobile ? "12px 16px" : "12px 18px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              {!isMobile && (
                <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, fontWeight: 600, color: BRAND }}>
                  <span>Show</span>
                  <input
                    type="number"
                    min="1"
                    max="500"
                    value={entriesPerPage}
                    onChange={e => {
                      const val = Math.max(1, parseInt(e.target.value, 10) || 1);
                      setEntriesPerPage(val);
                      setCurrentPage(1);
                    }}
                    style={{ border: BD, borderRadius: 4, padding: "3px 6px", fontSize: 13, color: "#1e293b", background: "#fff", outline: "none", width: 64, textAlign: "center" }}
                  />
                  <span>entries</span>
                </div>
              )}
            </div>

            <div style={{ display: "flex", alignItems: isMobile ? "stretch" : "center", gap: 10, width: isMobile ? "100%" : "auto", flexWrap: "wrap" }}>
              <div style={{ position: "relative", width: isMobile ? "100%" : 260 }}>
                <input
                  type="text"
                  value={searchTerm}
                  onChange={e => { setSearchTerm(e.target.value); setCurrentPage(1); }}
                  placeholder="Search by sponsor name or ID..."
                  aria-label="Search sponsors"
                  style={{
                    height: 36, width: "100%", paddingLeft: 12, paddingRight: 34,
                    border: BD, borderRadius: 8, fontSize: 13, color: "black",
                    outline: "none", background: "#fff", boxSizing: "border-box",
                  }}
                  onFocus={e => e.target.style.borderColor = BRAND}
                  onBlur={e => e.target.style.borderColor = "#d1d5db"}
                />
                <Search size={14} style={{ position: "absolute", right: 10, top: "50%", transform: "translateY(-50%)", color: "#9ca3af", pointerEvents: "none" }} />
              </div>

              <button
                type="button"
                onClick={handleExport}
                style={{
                  padding: "10px 18px", borderRadius: 8, border: "none", background: "#D99070",
                  color: "#fff", fontSize: 13, fontWeight: 600, cursor: "pointer",
                  minWidth: isMobile ? "100%" : "auto",
                }}
                onMouseEnter={e => e.currentTarget.style.background = "#F5B078"}
                onMouseLeave={e => e.currentTarget.style.background = "#d35219"}
              >
                Export Excel
              </button>
            </div>
          </div>

          {/* Mobile: entries control above the table (kept separate to ensure visual separation) */}
          {isMobile && (
            <div style={{ padding: "12px 16px", borderBottom: BD, display: "flex", justifyContent: "flex-start", gap: 10 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, fontWeight: 600, color: BRAND }}>
                <span>Show</span>
                <input
                  type="number"
                  min="1"
                  max="500"
                  value={entriesPerPage}
                  onChange={e => {
                    const val = Math.max(1, parseInt(e.target.value, 10) || 1);
                    setEntriesPerPage(val);
                    setCurrentPage(1);
                  }}
                  style={{ border: BD, borderRadius: 4, padding: "3px 6px", fontSize: 13, color: "#1e293b", background: "#fff", outline: "none", width: 84, textAlign: "center" }}
                />
                <span>entries</span>
              </div>
            </div>
          )}
        </div>

        {/* ── Table ── */}
        {/*
          On mobile/tablet, the table is wider than the viewport (it has
          several text columns), so we let it scroll horizontally inside
          the card rather than squeezing/wrapping cells, which would break
          the table's readability. A min-width is set on the table so
          columns keep a sane width while scrolling.
        */}
        <div style={{ overflowX: "auto", WebkitOverflowScrolling: "touch" }}>
          <table style={{
            width: "100%",
            minWidth: isCompact ? 760 : undefined,
            borderCollapse: "collapse",
            fontSize: isMobile ? 12.5 : 13,
          }}>
            <thead>
              <tr style={{ background: BRAND }}>
                {COLS.map((col, i) => (
                  <th
                    key={col.label || "action"}
                    style={{
                      padding: isMobile ? "9px 10px" : "11px 14px",
                      textAlign: col.align,
                      fontWeight: 600,
                      fontSize: isMobile ? 12 : 13,
                      color: "#fff",
                      whiteSpace: "nowrap",
                      width: col.w || undefined,
                      borderRight: i < COLS.length - 1 ? "1px solid rgba(255,255,255,0.25)" : "none",
                    }}
                  >
                    {col.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {pageRows.length === 0 ? (
                <tr>
                  <td colSpan={COLS.length} style={{ padding: "48px 16px", textAlign: "center", color: "#9ca3af", fontSize: 14 }}>
                    No sponsors found.
                  </td>
                </tr>
              ) : pageRows.map((sponsor, idx) => {
                const rowNum = startIndex + idx + 1;
                const bg     = idx % 2 === 0 ? "#FDEBD0" : "#fff";
                const cellPad = isMobile ? "10px 10px" : "10px 14px";

                return (
                  <tr key={sponsor.id} style={{ background: bg }}>
                    <td style={{ padding: cellPad, textAlign: "center", borderRight: BD, borderBottom: BD, color: "#374151", fontWeight: 500 }}>
                      {rowNum}
                    </td>
                    <td style={{ padding: cellPad, borderRight: BD, borderBottom: BD, color: "#1e293b", fontWeight: 600, minWidth: 120 }}>
                      {sponsor.name}
                    </td>
                    <td style={{ padding: cellPad, borderRight: BD, borderBottom: BD, color: "#1e293b", fontWeight: 600, minWidth: 120 }}>
                      {sponsor.sponsorId}
                    </td>
                    <td style={{ padding: cellPad, borderRight: BD, borderBottom: BD, color: "#374151", minWidth: 160 }}>
                      {sponsor.programmeCenter}
                    </td>
                    <td style={{ padding: cellPad, textAlign: "center", borderRight: BD, borderBottom: BD, color: "#1e293b", fontWeight: 600 }}>
                      {sponsor.purchaseCoupon}
                    </td>
                    <td style={{ padding: cellPad, textAlign: "center", borderRight: BD, borderBottom: BD, color: "#1e293b", fontWeight: 600 }}>
                      {sponsor.totalFoodbankCoupon}
                    </td>
                    <td style={{ padding: cellPad, textAlign: "center", borderRight: BD, borderBottom: BD, color: "#1e293b", fontWeight: 600 }}>
                      {sponsor.usedFoodbankCoupons}
                    </td>
                    <td style={{ padding: cellPad, textAlign: "center", borderRight: BD, borderBottom: BD, color: "#1e293b", fontWeight: 600 }}>
                      {sponsor.remainingFoodbankCoupons}
                    </td>
                    <td style={{ padding: cellPad, textAlign: "center", borderBottom: BD, color: "#1e293b", fontWeight: 600 }}>
                      {sponsor.totalSponsorCoupons}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* ── Footer ── */}
        <div style={{
          display: "flex",
          alignItems: isMobile ? "flex-start" : "center",
          flexDirection: isMobile ? "column" : "row",
          justifyContent: "space-between",
          flexWrap: "wrap", gap: 10,
          padding: isMobile ? "12px 14px" : "12px 16px", borderTop: BD,
          fontSize: 13, color: "#6b7280",
        }}>
          <span>
            {totalEntries > 0
              ? `Showing ${showStart} to ${showEnd} of ${totalEntries} entries`
              : "No entries to show"}
          </span>
          <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} isMobile={isMobile} />
        </div>
      </div>

      {/* ── Modals ── */}
      {showAddModal && (
        <SponsorFormModal mode="add" onClose={() => setShowAddModal(false)} onSave={handleAdd} isMobile={isMobile} />
      )}
      {editingSponsor && (
        <SponsorFormModal mode="edit" initialData={editingSponsor} onClose={() => setEditingSponsor(null)} onSave={handleUpdate} isMobile={isMobile} />
      )}
      {viewingSponsor && (
        <SponsorFormModal mode="view" initialData={viewingSponsor} onClose={() => setViewingSponsor(null)} onSave={() => {}} isMobile={isMobile} />
      )}
    </div>
  );
}