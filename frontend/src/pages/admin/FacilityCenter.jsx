import React, { useState, useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import { createPortal } from 'react-dom';
import {
  Search, Plus, X, ChevronLeft, ChevronRight,
  MoreHorizontal, Eye, Pencil, Trash2
} from 'lucide-react';


/* â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ Static data â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
const FACILITY_DATA = [
  { id: 1,  name: "AYYAPPAN'S FOOD ARMY",          code: 'AFA-01',  programmeCenter: "AYYAPPAN'S FOOD ARMY", email: 'afa@sabarimala.com',        active: true  },
  { id: 2,  name: 'DIVINE FOOD ARMY SABARIMALA',   code: 'DFA-01',  programmeCenter: 'DIVINE FOOD ARMY',     email: 'dfa@sabarimala.com',        active: true  },
  { id: 3,  name: 'AAD 32',                         code: 'AAD-32',  programmeCenter: 'AAD-32 weeks',         email: 'tptaad52@example.com',      active: true  },
  { id: 4,  name: 'TIRUPATI MONTHLY',               code: 'TM-01',   programmeCenter: 'TIRUPATI',             email: 'thirupathy@monthly.com',    active: true  },
  { id: 5,  name: 'ANNAMAYYA PUREVEG TIRUPATI 1',  code: 'APT-01',  programmeCenter: 'TIRUPATI',             email: 'tryandhelp.hob@gmail.com',  active: true  },
  { id: 6,  name: 'ANNAMAYYA PURE VEG',             code: 'APV-01',  programmeCenter: 'SABARIMALA',           email: 'sobhan1456@gmail.com',      active: true  },
  { id: 7,  name: 'Annamaya Pure Veg Erumely',      code: 'APV-02',  programmeCenter: 'SABARIMALA',           email: 'mywillwish@gmail.com',      active: true  },
  { id: 8,  name: 'HOLY FEAST GURUVAYUR',           code: 'HFG-01',  programmeCenter: 'GURUVAYUR',            email: 'holyfeast@guruvayur.com',   active: true  },
  { id: 9,  name: 'PRASAD KITCHEN PALANI',          code: 'PKP-02',  programmeCenter: 'PALANI',               email: 'prasad.palani@gmail.com',   active: false },
  { id: 10, name: 'DIVINE MEALS VAISHNODEVI',       code: 'DMV-03',  programmeCenter: 'VAISHNODEVI',          email: 'divine@vaishnodevi.org',    active: true  },
  { id: 11, name: 'SACRED FOOD TIRUPATI',           code: 'SFT-04',  programmeCenter: 'TIRUPATI',             email: 'sacredfood@tirupati.in',    active: false },
  { id: 12, name: 'AMRITA BHOJAN SHIRDI',           code: 'ABS-05',  programmeCenter: 'SHIRDI',               email: 'amrita.shirdi@gmail.com',   active: true  },
  { id: 13, name: 'PUNYA PRASADAM MATHURA',         code: 'PPM-06',  programmeCenter: 'MATHURA',              email: 'punya.mathura@gmail.com',   active: true  },
  { id: 14, name: 'KRISHNA ANNA VRINDAVAN',         code: 'KAV-07',  programmeCenter: 'VRINDAVAN',            email: 'krishnaanna@vrindavan.com', active: true  },
  { id: 15, name: 'SHIVA FOOD KASHI',               code: 'SFK-08',  programmeCenter: 'VARANASI',             email: 'shivafood@kashi.net',       active: false },
  { id: 16, name: 'GANESH BHOJAN PUNE',             code: 'GBP-09',  programmeCenter: 'PUNE',                 email: 'ganesh.bhojan@pune.com',    active: true  },
  { id: 17, name: 'LAKSHMI ANNAKSHETRAM',           code: 'LAK-10',  programmeCenter: 'TIRUPATI',             email: 'lakshmi.annak@gmail.com',   active: true  },
  { id: 18, name: 'MURUGAN FOOD PALANI',            code: 'MFP-11',  programmeCenter: 'PALANI',               email: 'murugan.food@palani.in',    active: true  },
  { id: 19, name: 'SARASWATI PRASAD MYSORE',        code: 'SPM-12',  programmeCenter: 'MYSORE',               email: 'saraswati@mysore.org',      active: false },
  { id: 20, name: 'RAM BHANDARA AYODHYA',           code: 'RBA-13',  programmeCenter: 'AYODHYA',              email: 'rambhandara@ayodhya.com',   active: true  },
  { id: 21, name: 'SRINIVASA FOOD CENTRE',          code: 'SFC-14',  programmeCenter: 'TIRUPATI',             email: 'srinivasa.food@gmail.com',  active: true  },
  { id: 22, name: 'BALAJI BHOJAN SEVA',             code: 'BBS-15',  programmeCenter: 'TIRUPATI',             email: 'balaji.bhojan@seva.in',     active: false },
  { id: 23, name: 'NATARAJA ANNADAN CHIDAMBARAM',   code: 'NAC-16',  programmeCenter: 'CHIDAMBARAM',          email: 'nataraja@chidambaram.com',  active: true  },
  { id: 24, name: 'VENKATESWARA FOOD TRUST',        code: 'VFT-17',  programmeCenter: 'TIRUPATI',             email: 'vft@tirupati.trust',        active: true  },
  { id: 25, name: 'AYYAPPA SEVA SABARIMALA',        code: 'ASS-18',  programmeCenter: 'SABARIMALA',           email: 'ayyapaseva@sabarimala.org', active: true  },
];

/* â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ Column header config â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
const COL_HEADERS = [
  { key: 'sno',             label: 'S.No',             cls: 'w-14 text-center' },
  { key: 'name',            label: 'Name',             cls: 'min-w-[160px]'    },
  { key: 'code',            label: 'Code',             cls: 'w-24 text-center' },
  { key: 'programmeCenter', label: 'Programme Center', cls: 'min-w-[150px]'   },
  { key: 'email',           label: 'Email',            cls: 'min-w-[180px]'   },
  { key: 'status',          label: 'Status',           cls: 'w-24 text-center' },
  { key: 'actions',         label: '',                 cls: 'w-12 text-center' },
];

/* â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ Action menu items â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
const ACTIONS = [
  { label: 'View',   Icon: Eye,    cls: 'text-slate-700' },
  { label: 'Edit',   Icon: Pencil, cls: 'text-[#D35219]' },
  { label: 'Delete', Icon: Trash2, cls: 'text-red-600'   },
];

/* â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ Pagination window helper â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
function getWindow(current, total) {
  if (total <= 3) return Array.from({ length: total }, (_, i) => i + 1);
  let start = Math.max(1, current - 1);
  let end   = start + 2;
  if (end > total) { end = total; start = Math.max(1, end - 2); }
  return Array.from({ length: end - start + 1 }, (_, i) => start + i);
}

/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   Single default export â€“ all logic and UI live here
   â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
export default function FacilityCenter() {
  /* â”€â”€ State â”€â”€ */
  const [data,        setData]        = useState(FACILITY_DATA);
  const [search,      setSearch]      = useState('');
  const [pageSize,    setPageSize]    = useState(7);
  const [currentPage, setCurrentPage] = useState(1);
  const [modalState,  setModalState]  = useState({ type: null, row: null });
  const [statuses,    setStatuses]    = useState(
    () => Object.fromEntries(FACILITY_DATA.map(r => [r.id, r.active]))
  );
  const [openMenuId, setOpenMenuId] = useState(null);
  const [menuCoords, setMenuCoords] = useState({ top: 0, left: 0 });
  const menuBtnRefs = useRef({});

  /* â”€â”€ Derived data â”€â”€ */
  const filtered = useMemo(() => {
    if (!search.trim()) return data;
    const q = search.toLowerCase();
    return data.filter(r =>
      r.name.toLowerCase().includes(q) ||
      r.programmeCenter.toLowerCase().includes(q) ||
      r.email.toLowerCase().includes(q) ||
      r.code.toLowerCase().includes(q)
    );
  }, [search, data]);

  const currentSize  = Math.max(1, parseInt(pageSize, 10) || 1);
  const totalPages   = Math.max(1, Math.ceil(filtered.length / currentSize));
  const safePage     = Math.min(currentPage, totalPages);
  const pageRows     = filtered.slice((safePage - 1) * currentSize, safePage * currentSize);
  const startEntry   = filtered.length ? (safePage - 1) * currentSize + 1 : 0;
  const endEntry     = Math.min(safePage * currentSize, filtered.length);
  const visiblePages = getWindow(safePage, totalPages);

  /* â”€â”€ Action-menu positioning â”€â”€ */
  const updateMenuCoords = (id) => {
    const btn = menuBtnRefs.current[id];
    if (btn) {
      const rect = btn.getBoundingClientRect();
      setMenuCoords({ top: rect.bottom + window.scrollY + 4, left: rect.right + window.scrollX });
    }
  };

  useLayoutEffect(() => {
    if (openMenuId !== null) {
      updateMenuCoords(openMenuId);
      const onScroll = () => updateMenuCoords(openMenuId);
      const onResize = () => updateMenuCoords(openMenuId);
      window.addEventListener('scroll', onScroll, true);
      window.addEventListener('resize', onResize);
      return () => {
        window.removeEventListener('scroll', onScroll, true);
        window.removeEventListener('resize', onResize);
      };
    }
  }, [openMenuId]);

  useEffect(() => {
    const handler = e => {
      const btn = menuBtnRefs.current[openMenuId];
      if (btn && btn.contains(e.target)) return;
      if (e.target.closest('[role="menu"]')) return;
      setOpenMenuId(null);
    };
    if (openMenuId !== null) document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [openMenuId]);

  /* â”€â”€ Handlers â”€â”€ */
  const handleSearch = e => { setSearch(e.target.value); setCurrentPage(1); };
  const handleToggle = (id, val) => setStatuses(p => ({ ...p, [id]: val }));
  const closeModal   = () => setModalState({ type: null, row: null });

  const openModal = (action, id) => {
    const row = data.find(r => r.id === id);
    if (row) setModalState({ type: action.toLowerCase(), row });
    setOpenMenuId(null);
  };

  /* â”€â”€ Pagination button base class â”€â”€ */
  const pBtnBase = 'flex h-7 w-7 items-center justify-center rounded-sm text-[13px] font-medium transition-all duration-150';

  /* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• JSX â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
  return (
    <div className="-mt-4 min-h-full">

      {/* Page heading */}
      <div className="mb-4">
        <h1 className="text-2xl sm:text-[1.938rem] font-bold text-[#D35219] leading-tight m-0">
          Facility Center
        </h1>
      </div>


      {/* Card */}
      <div className="rounded-2xl bg-white shadow-sm overflow-hidden border border-slate-100">

        {/* â”€â”€ Toolbar â”€â”€ */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-5">
          {/* Show N entries */}
          <div className="flex items-center gap-2 font-bold" style={{ fontSize: '1rem', color: '#D35219' }}>
            <span>Show</span>
            <input
              type="number"
              min="1"
              max="100"
              value={pageSize}
              onChange={e => { setPageSize(e.target.value); setCurrentPage(1); }}
              className="w-16 rounded-sm border border-slate-300 px-2 py-1 text-sm font-normal text-slate-800 focus:outline-none focus:ring-1 focus:ring-[#D35219] bg-white text-center"
            />
            <span>entries</span>
          </div>

          {/* Search + New button */}
          <div className="flex items-center gap-3 w-full sm:w-auto mt-2 sm:mt-0">
            <div className="relative flex-1 sm:flex-none">
              <input
                id="facility-search"
                type="text"
                value={search}
                onChange={handleSearch}
                placeholder="Search"
                aria-label="Search facility centers"
                className="h-9 w-full sm:w-64 rounded-sm border border-slate-300 bg-white pl-3 pr-9 text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-[#D35219] focus:border-[#D35219] transition-colors duration-150"
              />
              <Search size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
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

        {/* â”€â”€ Table â”€â”€ */}
        <div className="overflow-x-auto px-5 pb-2">
          <table className="w-full border-collapse text-sm border border-slate-400">
            <thead>
              <tr style={{ backgroundColor: '#D35219' }}>
                {COL_HEADERS.map(col => (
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
                  const globalIdx  = (safePage - 1) * currentSize + idx + 1;
                  const isPeachRow = idx % 2 === 0;
                  const isActive   = statuses[row.id];

                  return (
                    <tr
                      key={row.id}
                      className={`transition-colors duration-100 group ${isPeachRow ? 'bg-[#FDEBD0] hover:bg-[#F5E2C5]' : 'bg-white hover:bg-slate-50'}`}
                    >
                      {/* S.No */}
                      <td className="px-4 py-2.5 text-center text-[13px] text-black font-medium border-r border-b border-slate-300">
                        {globalIdx}
                      </td>
                      {/* Name */}
                      <td className="px-4 py-2.5 text-[13px] font-medium text-black border-r border-b border-slate-300">
                        {row.name}
                      </td>
                      {/* Code */}
                      <td className="px-4 py-2.5 text-center text-[13px] text-black border-r border-b border-slate-300">
                        {row.code || ''}
                      </td>
                      {/* Programme Center */}
                      <td className="px-4 py-2.5 text-[13px] text-black border-r border-b border-slate-300">
                        {row.programmeCenter}
                      </td>
                      {/* Email */}
                      <td className="px-4 py-2.5 text-[13px] text-black border-r border-b border-slate-300">
                        {row.email}
                      </td>
                      {/* Status toggle â€” inlined */}
                      <td className="px-4 py-2.5 border-r border-b border-slate-300">
                        <div className="flex justify-center">
                          <button
                            onClick={() => handleToggle(row.id, !isActive)}
                            aria-checked={isActive}
                            role="switch"
                            aria-label={isActive ? 'Active' : 'Inactive'}
                            className="relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors duration-200 ease-in-out focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D35219] focus-visible:ring-offset-2"
                            style={{ backgroundColor: isActive ? '#D35219' : '#D1D5DB' }}
                          >
                            <span
                              className="pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-md transition-transform duration-200 ease-in-out"
                              style={{ transform: isActive ? 'translateX(1.375rem)' : 'translateX(0.25rem)' }}
                            />
                          </button>
                        </div>
                      </td>
                      {/* Action menu trigger â€” inlined */}
                      <td className="px-4 py-2.5 border-b border-slate-300">
                        <button
                          ref={el => { menuBtnRefs.current[row.id] = el; }}
                          id={`action-menu-btn-${row.id}`}
                          onClick={() => setOpenMenuId(prev => prev === row.id ? null : row.id)}
                          aria-haspopup="true"
                          aria-expanded={openMenuId === row.id}
                          aria-label="Row actions"
                          className="p-1 rounded-md text-slate-500 hover:bg-[#FDEBD0] hover:text-[#D35219] transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D35219]"
                        >
                          <MoreHorizontal size={18} />
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* â”€â”€ Footer: entry count + pagination â”€â”€ */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 pb-5 pt-3">
          <p className="text-[13px] text-slate-500">
            {filtered.length > 0
              ? `Showing ${startEntry} to ${endEntry} of ${filtered.length} entries`
              : 'No entries to show'}
          </p>

          {/* Pagination â€” inlined */}
          <div className="flex items-center gap-1">
            <button
              id="pagination-prev"
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={safePage === 1}
              aria-label="Previous page"
              className={`${pBtnBase} border border-slate-200 text-slate-500 hover:border-[#D35219] hover:text-[#D35219] disabled:opacity-40 disabled:cursor-not-allowed`}
            >
              <ChevronLeft size={13} />
            </button>

            {visiblePages.map(page => (
              <button
                key={page}
                id={`pagination-page-${page}`}
                onClick={() => setCurrentPage(page)}
                aria-current={page === safePage ? 'page' : undefined}
                className={`${pBtnBase} ${page === safePage
                  ? 'bg-[#D35219] text-white shadow-sm shadow-[#D35219]/40'
                  : 'border border-slate-200 text-slate-600 hover:border-[#D35219] hover:text-[#D35219]'
                }`}
              >
                {page}
              </button>
            ))}

            <button
              id="pagination-next"
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={safePage === totalPages}
              aria-label="Next page"
              className={`${pBtnBase} border border-slate-200 text-slate-500 hover:border-[#D35219] hover:text-[#D35219] disabled:opacity-40 disabled:cursor-not-allowed`}
            >
              <ChevronRight size={13} />
            </button>
          </div>
        </div>
      </div>

      {/* â”€â”€ Action dropdown portal â€” inlined â”€â”€ */}
      {openMenuId !== null && createPortal(
        <div
          role="menu"
          className="absolute z-[9999] w-32 rounded-lg border border-slate-100 bg-white py-1 shadow-lg shadow-slate-200/50"
          style={{ top: menuCoords.top, left: menuCoords.left, transform: 'translateX(-100%)' }}
        >
          {ACTIONS.map(({ label, Icon, cls }) => (
            <button
              key={label}
              role="menuitem"
              onClick={() => openModal(label, openMenuId)}
              className={`flex w-full items-center gap-2.5 px-3.5 py-2 text-sm font-medium hover:bg-[#F8F3F0] transition-colors duration-100 ${cls}`}
            >
              <Icon size={14} />
              {label}
            </button>
          ))}
        </div>,
        document.body
      )}

      {/* â”€â”€ Modal â€” inlined â”€â”€ */}
      {modalState.type && (
        <div className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="w-full max-w-md rounded-xl bg-white shadow-2xl">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
              <h2 className="text-lg font-bold text-slate-800 capitalize">
                {modalState.type} Facility
              </h2>
              <button
                onClick={closeModal}
                className="rounded-md p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            {/* Body */}
            <div className="px-6 py-5 text-sm text-slate-600">
              {modalState.type === 'delete' && (
                <p>
                  Are you sure you want to delete the facility{' '}
                  <strong className="text-slate-800">{modalState.row?.name}</strong>?
                  This action cannot be undone.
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
                  onSubmit={e => {
                    e.preventDefault();
                    const fd = new FormData(e.target);
                    setData(prev => prev.map(r => r.id === modalState.row.id
                      ? { ...r, name: fd.get('name'), code: fd.get('code'), programmeCenter: fd.get('programmeCenter'), email: fd.get('email') }
                      : r
                    ));
                    closeModal();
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

            {/* Footer */}
            <div className="flex items-center justify-end gap-3 rounded-b-xl bg-slate-50 px-6 py-4 border-t border-slate-100">
              <button
                onClick={closeModal}
                className="rounded-md px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-200 transition-colors"
              >
                {modalState.type === 'view' ? 'Close' : 'Cancel'}
              </button>
              {modalState.type === 'delete' && (
                <button
                  onClick={() => {
                    setData(prev => prev.filter(r => r.id !== modalState.row.id));
                    closeModal();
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
