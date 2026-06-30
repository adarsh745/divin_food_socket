import React, { useState, useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import { createPortal } from 'react-dom';
import {
  Menu, Search, Plus, X, ChevronLeft, ChevronRight,
  MoreHorizontal, Eye, Pencil, Trash2
} from 'lucide-react';


const FACILITY_DATA = [
  { id: 1, name: "AYYAPPAN'S FOOD ARMY", code: 'AFA-01', programmeCenter: "AYYAPPAN'S FOOD ARMY", email: 'afa@sabarimala.com', active: true },
  { id: 2, name: 'DIVINE FOOD ARMY SABARIMALA', code: 'DFA-01', programmeCenter: 'DIVINE FOOD ARMY', email: 'dfa@sabarimala.com', active: true },
  { id: 3, name: 'AAD 32', code: 'AAD-32', programmeCenter: 'AAD-32 weeks', email: 'tptaad52@example.com', active: true },
  { id: 4, name: 'TIRUPATI MONTHLY', code: 'TM-01', programmeCenter: 'TIRUPATI', email: 'thirupathy@monthly.com', active: true },
  { id: 5, name: 'ANNAMAYYA PUREVEG TIRUPATI 1', code: 'APT-01', programmeCenter: 'TIRUPATI', email: 'tryandhelp.hob@gmail.com', active: true },
  { id: 6, name: 'ANNAMAYYA PURE VEG', code: 'APV-01', programmeCenter: 'SABARIMALA', email: 'sobhan1456@gmail.com', active: true },
  { id: 7, name: 'Annamaya Pure Veg Erumely', code: 'APV-02', programmeCenter: 'SABARIMALA', email: 'mywillwish@gmail.com', active: true },
  { id: 8, name: 'HOLY FEAST GURUVAYUR', code: 'HFG-01', programmeCenter: 'GURUVAYUR', email: 'holyfeast@guruvayur.com', active: true },
  { id: 9, name: 'PRASAD KITCHEN PALANI', code: 'PKP-02', programmeCenter: 'PALANI', email: 'prasad.palani@gmail.com', active: false },
  { id: 10, name: 'DIVINE MEALS VAISHNODEVI', code: 'DMV-03', programmeCenter: 'VAISHNODEVI', email: 'divine@vaishnodevi.org', active: true },
  { id: 11, name: 'SACRED FOOD TIRUPATI', code: 'SFT-04', programmeCenter: 'TIRUPATI', email: 'sacredfood@tirupati.in', active: false },
  { id: 12, name: 'AMRITA BHOJAN SHIRDI', code: 'ABS-05', programmeCenter: 'SHIRDI', email: 'amrita.shirdi@gmail.com', active: true },
  { id: 13, name: 'PUNYA PRASADAM MATHURA', code: 'PPM-06', programmeCenter: 'MATHURA', email: 'punya.mathura@gmail.com', active: true },
  { id: 14, name: 'KRISHNA ANNA VRINDAVAN', code: 'KAV-07', programmeCenter: 'VRINDAVAN', email: 'krishnaanna@vrindavan.com', active: true },
  { id: 15, name: 'SHIVA FOOD KASHI', code: 'SFK-08', programmeCenter: 'VARANASI', email: 'shivafood@kashi.net', active: false },
  { id: 16, name: 'GANESH BHOJAN PUNE', code: 'GBP-09', programmeCenter: 'PUNE', email: 'ganesh.bhojan@pune.com', active: true },
  { id: 17, name: 'LAKSHMI ANNAKSHETRAM', code: 'LAK-10', programmeCenter: 'TIRUPATI', email: 'lakshmi.annak@gmail.com', active: true },
  { id: 18, name: 'MURUGAN FOOD PALANI', code: 'MFP-11', programmeCenter: 'PALANI', email: 'murugan.food@palani.in', active: true },
  { id: 19, name: 'SARASWATI PRASAD MYSORE', code: 'SPM-12', programmeCenter: 'MYSORE', email: 'saraswati@mysore.org', active: false },
  { id: 20, name: 'RAM BHANDARA AYODHYA', code: 'RBA-13', programmeCenter: 'AYODHYA', email: 'rambhandara@ayodhya.com', active: true },
  { id: 21, name: 'SRINIVASA FOOD CENTRE', code: 'SFC-14', programmeCenter: 'TIRUPATI', email: 'srinivasa.food@gmail.com', active: true },
  { id: 22, name: 'BALAJI BHOJAN SEVA', code: 'BBS-15', programmeCenter: 'TIRUPATI', email: 'balaji.bhojan@seva.in', active: false },
  { id: 23, name: 'NATARAJA ANNADAN CHIDAMBARAM', code: 'NAC-16', programmeCenter: 'CHIDAMBARAM', email: 'nataraja@chidambaram.com', active: true },
  { id: 24, name: 'VENKATESWARA FOOD TRUST', code: 'VFT-17', programmeCenter: 'TIRUPATI', email: 'vft@tirupati.trust', active: true },
  { id: 25, name: 'AYYAPPA SEVA SABARIMALA', code: 'ASS-18', programmeCenter: 'SABARIMALA', email: 'ayyapaseva@sabarimala.org', active: true },
];

/** A toggle switch component used to display and change active status. */
function StatusToggle({ initialActive = true, onToggle }) {
  const [active, setActive] = useState(initialActive);

  const handleToggle = () => {
    const next = !active;
    setActive(next);
    onToggle?.(next);
  };

  return (
    <button
      onClick={handleToggle}
      aria-checked={active}
      role="switch"
      aria-label={active ? 'Active' : 'Inactive'}
      className="relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full
                 transition-colors duration-200 ease-in-out focus:outline-none focus-visible:ring-2
                 focus-visible:ring-[#D35219] focus-visible:ring-offset-2"
      style={{ backgroundColor: active ? '#D35219' : '#D1D5DB' }}
    >
      <span
        className="pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-md
                   transition-transform duration-200 ease-in-out"
        style={{ transform: active ? 'translateX(1.375rem)' : 'translateX(0.25rem)' }}
      />
    </button>
  );
}

/** Pagination controls to navigate between pages of data. */
function getWindow(current, total) {
  if (total <= 3) return Array.from({ length: total }, (_, i) => i + 1);
  let start = Math.max(1, current - 1);
  let end = start + 2;
  if (end > total) { end = total; start = Math.max(1, end - 2); }
  return Array.from({ length: end - start + 1 }, (_, i) => start + i);
}

function Pagination({ currentPage, totalPages, onPageChange }) {
  const visiblePages = getWindow(currentPage, totalPages);

  const btnBase =
    'flex h-7 w-7 items-center justify-center rounded-sm text-[13px] font-medium transition-all duration-150';

  return (
    <div className="flex items-center gap-1">
      <button
        id="pagination-prev"
        onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        disabled={currentPage === 1}
        aria-label="Previous page"
        className={`${btnBase} border border-slate-200 text-slate-500
                    hover:border-[#D35219] hover:text-[#D35219]
                    disabled:opacity-40 disabled:cursor-not-allowed`}
      >
        <ChevronLeft size={13} />
      </button>

      {visiblePages.map((page) => (
        <button
          key={page}
          id={`pagination-page-${page}`}
          onClick={() => onPageChange(page)}
          aria-current={page === currentPage ? 'page' : undefined}
          className={`${btnBase} ${page === currentPage
            ? 'bg-[#D35219] text-white shadow-sm shadow-[#D35219]/40'
            : 'border border-slate-200 text-slate-600 hover:border-[#D35219] hover:text-[#D35219]'
            }`}
        >
          {page}
        </button>
      ))}

      <button
        id="pagination-next"
        onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
        disabled={currentPage === totalPages}
        aria-label="Next page"
        className={`${btnBase} border border-slate-200 text-slate-500
                    hover:border-[#D35219] hover:text-[#D35219]
                    disabled:opacity-40 disabled:cursor-not-allowed`}
      >
        <ChevronRight size={13} />
      </button>
    </div>
  );
}

/** Dropdown menu for row-level actions like View, Edit, and Delete. */
const ACTIONS = [
  { label: 'View', Icon: Eye, className: 'text-slate-700' },
  { label: 'Edit', Icon: Pencil, className: 'text-[#D35219]' },
  { label: 'Delete', Icon: Trash2, className: 'text-red-600' },
];

function ActionMenu({ rowId, onAction }) {
  const [open, setOpen] = useState(false);
  const btnRef = useRef(null);
  const [coords, setCoords] = useState({ top: 0, left: 0 });

  const updateCoords = () => {
    if (btnRef.current) {
      const rect = btnRef.current.getBoundingClientRect();
      setCoords({
        top: rect.bottom + window.scrollY + 4,
        left: rect.right + window.scrollX
      });
    }
  };

  useLayoutEffect(() => {
    if (open) {
      updateCoords();
      window.addEventListener('scroll', updateCoords, true);
      window.addEventListener('resize', updateCoords);
      return () => {
        window.removeEventListener('scroll', updateCoords, true);
        window.removeEventListener('resize', updateCoords);
      };
    }
  }, [open]);

  useEffect(() => {
    const handler = (e) => {
      if (btnRef.current && btnRef.current.contains(e.target)) return;
      if (e.target.closest('[role="menu"]')) return;
      setOpen(false);
    };
    if (open) document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [open]);

  const handleAction = (label) => {
    if (onAction) onAction(label, rowId);
    setOpen(false);
  };

  const menu = open ? createPortal(
    <div
      role="menu"
      className="absolute z-[9999] w-32 rounded-lg border border-slate-100 bg-white py-1 shadow-lg shadow-slate-200/50 animate-in fade-in zoom-in-95"
      style={{
        top: coords.top,
        left: coords.left,
        transform: 'translateX(-100%)',
      }}
    >
      {ACTIONS.map(({ label, Icon, className }) => (
        <button
          key={label}
          role="menuitem"
          onClick={() => handleAction(label)}
          className={`flex w-full items-center gap-2.5 px-3.5 py-2 text-sm font-medium
                      hover:bg-[#F8F3F0] transition-colors duration-100 ${className}`}
        >
          <Icon size={14} />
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
        id={`action-menu-btn-${rowId}`}
        onClick={() => setOpen((p) => !p)}
        aria-haspopup="true"
        aria-expanded={open}
        aria-label="Row actions"
        className="p-1 rounded-md text-slate-500 hover:bg-[#FDEBD0] hover:text-[#D35219]
                   transition-colors duration-150 focus:outline-none focus-visible:ring-2
                   focus-visible:ring-[#D35219]"
      >
        <MoreHorizontal size={18} />
      </button>
      {menu}
    </>
  );
}



/** Main data table component displaying facility centers with search and pagination. */

const COL_HEADERS = [
  { key: 'sno', label: 'S.No', cls: 'w-14 text-center' },
  { key: 'name', label: 'Name', cls: 'min-w-[160px]' },
  { key: 'code', label: 'Code', cls: 'w-24 text-center' },
  { key: 'programmeCenter', label: 'Programme Center', cls: 'min-w-[150px]' },
  { key: 'email', label: 'Email', cls: 'min-w-[180px]' },
  { key: 'status', label: 'Status', cls: 'w-24 text-center' },
  { key: 'actions', label: '', cls: 'w-12 text-center' },
];

function FacilityTable() {
  const [data, setData] = useState(FACILITY_DATA);
  const [search, setSearch] = useState('');
  const [pageSize, setPageSize] = useState(7);
  const [currentPage, setCurrentPage] = useState(1);
  const [modalState, setModalState] = useState({ type: null, row: null });
  const [statuses, setStatuses] = useState(
    () => Object.fromEntries(FACILITY_DATA.map((r) => [r.id, r.active]))
  );

  const filtered = useMemo(() => {
    if (!search.trim()) return data;
    const q = search.toLowerCase();
    return data.filter((r) =>
      r.name.toLowerCase().includes(q) ||
      r.programmeCenter.toLowerCase().includes(q) ||
      r.email.toLowerCase().includes(q) ||
      r.code.toLowerCase().includes(q)
    );
  }, [search, data]);

  const currentSize = Math.max(1, parseInt(pageSize, 10) || 1);
  const totalPages = Math.max(1, Math.ceil(filtered.length / currentSize));
  const safePage = Math.min(currentPage, totalPages);
  const pageRows = filtered.slice((safePage - 1) * currentSize, safePage * currentSize);
  const startEntry = filtered.length ? (safePage - 1) * currentSize + 1 : 0;
  const endEntry = Math.min(safePage * currentSize, filtered.length);

  const handleSearch = (e) => { setSearch(e.target.value); setCurrentPage(1); };
  const handleToggle = (id, val) => setStatuses((p) => ({ ...p, [id]: val }));

  const handleAction = (action, id) => {
    const row = data.find((r) => r.id === id);
    if (row) {
      setModalState({ type: action.toLowerCase(), row });
    }
  };

  return (
    <div className="p-6 lg:p-8 min-h-full">
      <div className="mb-6">
        <h1
          className="font-bold leading-tight"
          style={{ fontSize: '1.938rem', color: '#D35219' }}
        >
          Facility Center
        </h1>
      </div>

      <div className="rounded-2xl bg-white shadow-sm overflow-hidden border border-slate-100">
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-5">
          <div
            className="flex items-center gap-2 font-bold"
            style={{ fontSize: '1rem', color: '#D35219' }}
          >
            <span>Show</span>
            <input
              type="number"
              min="1"
              max="100"
              value={pageSize}
              onChange={(e) => {
                setPageSize(e.target.value);
                setCurrentPage(1);
              }}
              className="w-16 rounded-sm border border-slate-300 px-2 py-1 text-sm font-normal text-slate-800 focus:outline-none focus:ring-1 focus:ring-[#D35219] bg-white text-center"
            />
            <span>entries</span>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto mt-2 sm:mt-0">
            <div className="relative flex-1 sm:flex-none">
              <input
                id="facility-search"
                type="text"
                value={search}
                onChange={handleSearch}
                placeholder="Search"
                aria-label="Search facility centers"
                className="h-9 w-full sm:w-64 rounded-sm border border-slate-300 bg-white
                           pl-3 pr-9 text-sm text-slate-700 placeholder:text-slate-400
                           focus:outline-none focus:ring-1 focus:ring-[#D35219] focus:border-[#D35219]
                           transition-colors duration-150"
              />
              <Search
                size={14}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
              />
            </div>
            <button
              id="btn-new-facility"
              className="flex items-center gap-1.5 rounded bg-[#D35219] px-4 py-2 text-sm font-semibold text-white transition-all duration-150 hover:brightness-110 active:scale-95 whitespace-nowrap shrink-0"
            >
              <Plus size={15} strokeWidth={2.5} />
              New
            </button>
          </div>
        </div>

        <div className="overflow-x-auto px-5 pb-2">
          <table className="w-full border-collapse text-sm border border-slate-400">
            <thead>
              <tr style={{ backgroundColor: '#D35219' }}>
                {COL_HEADERS.map((col, i) => (
                  <th
                    key={col.key}
                    className={`px-4 py-3 text-left text-[13px] font-semibold text-white border-r border-slate-400/50 ${col.cls}`}
                  >
                    {col.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {pageRows.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-14 text-center text-slate-400 text-sm">
                    No facility centres found.
                  </td>
                </tr>
              ) : (
                pageRows.map((row, idx) => {
                  const globalIdx = (safePage - 1) * currentSize + idx + 1;
                  const isPeachRow = idx % 2 === 0;
                  return (
                    <tr
                      key={row.id}
                      className={`transition-colors duration-100 group ${isPeachRow ? 'bg-[#FDEBD0] hover:bg-[#F5E2C5]' : 'bg-white hover:bg-slate-50'}`}
                    >
                      <td className="px-4 py-2.5 text-center text-[13px] text-black font-medium border-r border-b border-slate-300">
                        {globalIdx}
                      </td>
                      <td className="px-4 py-2.5 text-[13px] font-medium text-black border-r border-b border-slate-300">
                        {row.name}
                      </td>
                      <td className="px-4 py-2.5 text-center text-[13px] text-black border-r border-b border-slate-300">
                        {row.code || ''}
                      </td>
                      <td className="px-4 py-2.5 text-[13px] text-black border-r border-b border-slate-300">
                        {row.programmeCenter}
                      </td>
                      <td className="px-4 py-2.5 text-[13px] text-black border-r border-b border-slate-300">
                        {row.email}
                      </td>
                      <td className="px-4 py-2.5 border-r border-b border-slate-300">
                        <div className="flex justify-center">
                          <StatusToggle
                            initialActive={statuses[row.id]}
                            onToggle={(val) => handleToggle(row.id, val)}
                          />
                        </div>
                      </td>
                      <td className="px-4 py-2.5 border-b border-slate-300">
                        <ActionMenu rowId={row.id} onAction={handleAction} />
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 px-5 pb-5">
          <p className="text-[13px] text-slate-500">
            {filtered.length > 0
              ? `Showing ${startEntry} to ${endEntry} of ${filtered.length} entries`
              : 'No entries to show'}
          </p>
          <Pagination
            currentPage={safePage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </div>
      </div>

      {modalState.type && (
        <div className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="w-full max-w-md rounded-xl bg-white shadow-2xl animate-in zoom-in-95 fade-in duration-200">
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
              <h2 className="text-lg font-bold text-slate-800 capitalize">
                {modalState.type} Facility
              </h2>
              <button
                onClick={() => setModalState({ type: null, row: null })}
                className="rounded-md p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            <div className="px-6 py-5 text-sm text-slate-600">
              {modalState.type === 'delete' && (
                <p>
                  Are you sure you want to delete the facility <strong className="text-slate-800">{modalState.row?.name}</strong>? This action cannot be undone.
                </p>
              )}
              {modalState.type === 'view' && (
                <div className="space-y-3">
                  <p><strong className="text-slate-800">Name:</strong> {modalState.row?.name}</p>
                  <p><strong className="text-slate-800">Code:</strong> {modalState.row?.code}</p>
                  <p><strong className="text-slate-800">Programme Center:</strong> {modalState.row?.programmeCenter}</p>
                  <p><strong className="text-slate-800">Email:</strong> {modalState.row?.email}</p>
                  <p><strong className="text-slate-800">Status:</strong> {statuses[modalState.row?.id] ? 'Active' : 'Inactive'}</p>
                </div>
              )}
              {modalState.type === 'edit' && (
                <form
                  id="edit-form"
                  onSubmit={(e) => {
                    e.preventDefault();
                    const fd = new FormData(e.target);
                    setData((prev) => prev.map(r => r.id === modalState.row.id ? {
                      ...r,
                      name: fd.get('name'),
                      code: fd.get('code'),
                      programmeCenter: fd.get('programmeCenter'),
                      email: fd.get('email')
                    } : r));
                    setModalState({ type: null, row: null });
                  }}
                  className="space-y-4 text-slate-800"
                >
                  <div>
                    <label className="mb-1 block font-medium">Name</label>
                    <input name="name" defaultValue={modalState.row?.name} required className="w-full rounded-md border border-slate-300 px-3 py-2 focus:border-[#D35219] focus:outline-none focus:ring-1 focus:ring-[#D35219]" />
                  </div>
                  <div>
                    <label className="mb-1 block font-medium">Code</label>
                    <input name="code" defaultValue={modalState.row?.code} required className="w-full rounded-md border border-slate-300 px-3 py-2 focus:border-[#D35219] focus:outline-none focus:ring-1 focus:ring-[#D35219]" />
                  </div>
                  <div>
                    <label className="mb-1 block font-medium">Programme Center</label>
                    <input name="programmeCenter" defaultValue={modalState.row?.programmeCenter} required className="w-full rounded-md border border-slate-300 px-3 py-2 focus:border-[#D35219] focus:outline-none focus:ring-1 focus:ring-[#D35219]" />
                  </div>
                  <div>
                    <label className="mb-1 block font-medium">Email</label>
                    <input name="email" type="email" defaultValue={modalState.row?.email} required className="w-full rounded-md border border-slate-300 px-3 py-2 focus:border-[#D35219] focus:outline-none focus:ring-1 focus:ring-[#D35219]" />
                  </div>
                </form>
              )}
            </div>

            <div className="flex items-center justify-end gap-3 rounded-b-xl bg-slate-50 px-6 py-4 border-t border-slate-100">
              <button
                onClick={() => setModalState({ type: null, row: null })}
                className="rounded-md px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-200 transition-colors"
              >
                {modalState.type === 'view' ? 'Close' : 'Cancel'}
              </button>
              {modalState.type === 'delete' && (
                <button
                  onClick={() => {
                    setData((prev) => prev.filter((r) => r.id !== modalState.row.id));
                    setModalState({ type: null, row: null });
                  }}
                  className="rounded-md bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 transition-colors"
                >
                  Delete
                </button>
              )}
              {modalState.type === 'edit' && (
                <button
                  form="edit-form"
                  type="submit"
                  className="rounded-md bg-[#D35219] px-4 py-2 text-sm font-semibold text-white hover:brightness-110 transition-colors"
                >
                  Save Changes
                </button>
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

/** Application layout wrapper containing the sidebar and main content area. */


/** Core application styles and utility classes injected dynamically. */
const styles = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
@import "tailwindcss";

@theme {
  --color-brand-base:     #691E0B;
  --color-brand-primary:  #D35219;
  --color-brand-light:    #F6944B;
  --color-brand-bg:       #F8F3F0;
  --color-page-bg:        #FAF0E6;
  --color-peach-stripe:   #FDEBD0;

  --font-size-heading:    1.938rem;
  --font-size-subheading: 1.563rem;
  --font-size-body:       1rem;

  --font-family-sans: 'Inter', system-ui, -apple-system, sans-serif;
}

*, *::before, *::after { box-sizing: border-box; }

body {
  font-family: var(--font-family-sans);
  font-size: var(--font-size-body);
  background-color: var(--color-page-bg);
  color: #1a1a1a;
  margin: 0;
}

.scrollbar-none {
  scrollbar-width: none;
  -ms-overflow-style: none;
}
.scrollbar-none::-webkit-scrollbar {
  display: none;
}

input[type="number"]::-webkit-inner-spin-button,
input[type="number"]::-webkit-outer-spin-button {
  opacity: 1;
  display: block;
}

.counter {
  font-size: 16px;
  padding: 5px 10px;
  border-radius: 5px;
  color: var(--accent);
  background: var(--accent-bg);
  border: 2px solid transparent;
  transition: border-color 0.3s;
  margin-bottom: 24px;

  &:hover {
    border-color: var(--accent-border);
  }
  &:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
  }
}

.hero {
  position: relative;

  .base,
  .framework,
  .vite {
    inset-inline: 0;
    margin: 0 auto;
  }

  .base {
    width: 170px;
    position: relative;
    z-index: 0;
  }

  .framework,
  .vite {
    position: absolute;
  }

  .framework {
    z-index: 1;
    top: 34px;
    height: 28px;
    transform: perspective(2000px) rotateZ(300deg) rotateX(44deg) rotateY(39deg)
      scale(1.4);
  }

  .vite {
    z-index: 0;
    top: 107px;
    height: 26px;
    width: auto;
    transform: perspective(2000px) rotateZ(300deg) rotateX(40deg) rotateY(39deg)
      scale(0.8);
  }
}

#center {
  display: flex;
  flex-direction: column;
  gap: 25px;
  place-content: center;
  place-items: center;
  flex-grow: 1;

  @media (max-width: 1024px) {
    padding: 32px 20px 24px;
    gap: 18px;
  }
}

#next-steps {
  display: flex;
  border-top: 1px solid var(--border);
  text-align: left;

  & > div {
    flex: 1 1 0;
    padding: 32px;
    @media (max-width: 1024px) {
      padding: 24px 20px;
    }
  }

  .icon {
    margin-bottom: 16px;
    width: 22px;
    height: 22px;
  }

  @media (max-width: 1024px) {
    flex-direction: column;
    text-align: center;
  }
}

#docs {
  border-right: 1px solid var(--border);

  @media (max-width: 1024px) {
    border-right: none;
    border-bottom: 1px solid var(--border);
  }
}

#next-steps ul {
  list-style: none;
  padding: 0;
  display: flex;
  gap: 8px;
  margin: 32px 0 0;

  .logo {
    height: 18px;
  }

  a {
    color: var(--text-h);
    font-size: 16px;
    border-radius: 6px;
    background: var(--social-bg);
    display: flex;
    padding: 6px 12px;
    align-items: center;
    gap: 8px;
    text-decoration: none;
    transition: box-shadow 0.3s;

    &:hover {
      box-shadow: var(--shadow);
    }
    .button-icon {
      height: 18px;
      width: 18px;
    }
  }

  @media (max-width: 1024px) {
    margin-top: 20px;
    flex-wrap: wrap;
    justify-content: center;

    li {
      flex: 1 1 calc(50% - 8px);
    }

    a {
      width: 100%;
      justify-content: center;
      box-sizing: border-box;
    }
  }
}

#spacer {
  height: 88px;
  border-top: 1px solid var(--border);
  @media (max-width: 1024px) {
    height: 48px;
  }
}

.ticks {
  position: relative;
  width: 100%;

  &::before,
  &::after {
    content: '';
    position: absolute;
    top: -4.5px;
    border: 5px solid transparent;
  }

  &::before {
    left: 0;
    border-left-color: var(--border);
  }
  &::after {
    right: 0;
    border-right-color: var(--border);
  }
}
`;

export default function FacilityCenter() {
  const [activePage, setActivePage] = useState('facility-center');

  useEffect(() => {
    if (!document.getElementById('tailwind-cdn')) {
      const script = document.createElement('script');
      script.id = 'tailwind-cdn';
      script.src = "https://unpkg.com/@tailwindcss/browser@4";
      document.head.appendChild(script);
    }
  }, []);

  return (
    <>
      <style>{styles}</style>
      <Layout activePage={activePage} onNavigate={setActivePage}>
        {/* For now every route renders FacilityCenter; extend here when adding pages */}
        <FacilityTable />
      </Layout>
    </>
  );
}