
import React, { useState, useMemo, useEffect } from 'react';
import { 
  Search, 
  ChevronLeft, 
  ChevronRight, 
  ChevronsUpDown,
  ChevronDown
} from 'lucide-react';


// Mock data (15 rows)
const MOCK_DATA = [
  { id: 1, senderPilgrim: 'DIVINE FOOD ARMY', user: 'NATAVA ANILKUMAR', receiverPilgrim: "AYYAPPAN'S FOOD ARMY", coupon: 1, date: '2026-06-15' },
  { id: 2, senderPilgrim: 'SABARIMALA', user: 'NARESH', receiverPilgrim: 'TIRUPATI', coupon: 7, date: '2026-01-09' },
  { id: 3, senderPilgrim: 'SABARIMALA', user: 'D SRI SAI', receiverPilgrim: 'TIRUPATI', coupon: 3, date: '2025-08-01' },
  { id: 4, senderPilgrim: 'DIVINE FOOD ARMY', user: 'RAJESH KUMAR', receiverPilgrim: "AYYAPPAN'S FOOD ARMY", coupon: 5, date: '2026-06-14' },
  { id: 5, senderPilgrim: 'SABARIMALA', user: 'K VENKATESH', receiverPilgrim: 'TIRUPATI', coupon: 2, date: '2026-05-20' },
  { id: 6, senderPilgrim: 'DIVINE FOOD ARMY', user: 'P V RAMANA', receiverPilgrim: "AYYAPPAN'S FOOD ARMY", coupon: 4, date: '2026-06-12' },
  { id: 7, senderPilgrim: 'SABARIMALA', user: 'CHANDRASEKHAR', receiverPilgrim: 'TIRUPATI', coupon: 8, date: '2026-03-10' },
  { id: 8, senderPilgrim: 'DIVINE FOOD ARMY', user: 'S ANJANEYULU', receiverPilgrim: "AYYAPPAN'S FOOD ARMY", coupon: 1, date: '2026-06-11' },
  { id: 9, senderPilgrim: 'SABARIMALA', user: 'M SRINIVAS', receiverPilgrim: 'TIRUPATI', coupon: 10, date: '2026-04-18' },
  { id: 10, senderPilgrim: 'DIVINE FOOD ARMY', user: 'B V SUBBA REDDY', receiverPilgrim: "AYYAPPAN'S FOOD ARMY", coupon: 6, date: '2026-06-08' },
  { id: 11, senderPilgrim: 'SABARIMALA', user: 'G VISWANATH', receiverPilgrim: 'TIRUPATI', coupon: 3, date: '2026-02-15' },
  { id: 12, senderPilgrim: 'DIVINE FOOD ARMY', user: 'T HARIPRASAD', receiverPilgrim: "AYYAPPAN'S FOOD ARMY", coupon: 2, date: '2026-06-05' },
  { id: 13, senderPilgrim: 'SABARIMALA', user: 'K SIVA PRASAD', receiverPilgrim: 'TIRUPATI', coupon: 1, date: '2026-01-20' },
  { id: 14, senderPilgrim: 'DIVINE FOOD ARMY', user: 'P KRISHNAIAH', receiverPilgrim: "AYYAPPAN'S FOOD ARMY", coupon: 7, date: '2026-05-28' },
  { id: 15, senderPilgrim: 'SABARIMALA', user: 'N VENKATESH', receiverPilgrim: 'TIRUPATI', coupon: 4, date: '2026-04-05' }
];

export default function TransferCouponsList() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [pageSize, setPageSize] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [sortColumn, setSortColumn] = useState(null);
  const [sortDirection, setSortDirection] = useState('asc');

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  const handleSort = (columnName) => {
    if (sortColumn === columnName) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortColumn(columnName);
      setSortDirection('asc');
    }
  };

  // Search & Filter Memo
  const processedData = useMemo(() => {
    let result = [...MOCK_DATA];

    // Global Search
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(item => 
        item.senderPilgrim.toLowerCase().includes(q) ||
        item.user.toLowerCase().includes(q) ||
        item.receiverPilgrim.toLowerCase().includes(q) ||
        String(item.coupon).includes(q) ||
        item.date.toLowerCase().includes(q)
      );
    }

    // Sort column
    if (sortColumn) {
      result.sort((a, b) => {
        let valA = a[sortColumn];
        let valB = b[sortColumn];

        if (typeof valA === 'string') {
          valA = valA.toLowerCase();
          valB = valB.toLowerCase();
        }

        if (valA < valB) return sortDirection === 'asc' ? -1 : 1;
        if (valA > valB) return sortDirection === 'asc' ? 1 : -1;
        return 0;
      });
    }

    return result;
  }, [searchQuery, sortColumn, sortDirection]);

  // Paginated Data
  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    return processedData.slice(startIndex, startIndex + pageSize);
  }, [processedData, currentPage, pageSize]);

  const totalPages = Math.ceil(processedData.length / pageSize) || 1;

  // Sync current page within bounds
  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [totalPages, currentPage]);

  return (
    <div className="h-screen bg-[#FAF0E6] flex flex-col font-sans antialiased text-gray-800 text-[14px] overflow-hidden">
      {/* Top Navbar */}
      

      {/* Main workspace container */}
      <div className="flex flex-1 pt-[48px] overflow-hidden">
        {/* Fixed Left Sidebar */}
        

        {/* Scrollable Content Area */}
        <main className="flex-1 h-full overflow-y-auto px-4 md:px-6 py-5 md:pl-[255px] transition-all duration-300">
          <div className="w-full space-y-4 pb-8">
            
            {/* Header Row: Title & Breadcrumbs */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 pt-2">
              <div>
                <h1 className="text-[31px] font-bold text-[#D35219] leading-tight">
                  Transfer Coupons List
                </h1>
                <div className="h-[4px] w-[80px] bg-[#D35219] mt-3 rounded-full"></div>
              </div>
              
              {/* Breadcrumb Navigation */}
              <div className="text-[13px] font-medium flex items-center gap-1.5 self-start md:self-center">
                <span className="text-[#D35219] hover:underline cursor-pointer">Home</span>
                <span className="text-gray-400">/</span>
                <span className="text-[#7A7A7A]">Transfer Coupon List</span>
              </div>
            </div>

            {/* Consolidated White Rounded Container */}
            <div className="bg-white rounded-2xl p-5 shadow-xs border border-gray-150 space-y-5">
              
              {/* Top Row: Show Entries & Search */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                {/* Show entries select */}
                <div className="flex items-center gap-1.5 text-[14px]">
                  <span className="font-semibold text-[#D35219]">Show</span>
                  <div className="relative inline-block">
                    <select
                      value={pageSize}
                      onChange={(e) => {
                        setPageSize(Number(e.target.value));
                        setCurrentPage(1);
                      }}
                      className="appearance-none bg-white border border-gray-300 rounded-[4px] pl-2.5 pr-7 py-1 text-xs font-semibold text-gray-700 focus:outline-hidden focus:border-[#D35219] cursor-pointer"
                    >
                      <option value={10}>10</option>
                      <option value={25}>25</option>
                      <option value={50}>50</option>
                      <option value={100}>100</option>
                    </select>
                    <ChevronsUpDown className="absolute right-1.5 top-1/2 -translate-y-1/2 w-3 h-3 text-gray-400 pointer-events-none" />
                  </div>
                  <span className="font-semibold text-[#D35219]">entries</span>
                </div>

                {/* Search input box */}
                <div className="relative w-full sm:w-60">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setCurrentPage(1);
                    }}
                    placeholder="Search"
                    className="w-full bg-white border border-gray-300 rounded-[4px] pl-3 pr-8 py-1.5 text-[13px] focus:outline-hidden focus:border-[#D35219] h-[32px]"
                  />
                  <Search className="absolute right-2.5 top-[9px] w-3.5 h-3.5 text-gray-400" />
                </div>
              </div>

              {/* Table Wrapper (Horizontal scrolling only) */}
              <div className="bg-white rounded-md overflow-hidden border border-gray-300 w-full">
                <div className="overflow-x-auto w-full">
                  <table className="w-full text-left border-collapse table-auto min-w-[850px]">
                     <colgroup>
      <col style={{ width: "5%" }} />
      <col style={{ width: "20%" }} />
      <col style={{ width: "20%" }} />
      <col style={{ width: "20%" }} />
      <col style={{ width: "5%" }} />
      <col style={{ width: "25%" }} />
    </colgroup>
                    <thead>
                      <tr className="bg-[#D35219] border-b border-[#EBEBEB]">
                        {[
                          { key: 'id', label: 'S.No', width: 'w-11' },
                          { key: 'senderPilgrim', label: 'Sender Pilgrim', width: 'w-[30%]' },
                          { key: 'user', label: 'User', width: 'w-[25%]' },
                          { key: 'receiverPilgrim', label: 'Receiver Pilgrim', width: 'w-[30%]' },
                          { key: 'coupon', label: 'Coupon', width: 'w-[11%]' },
                          { key: 'date', label: 'Date', width: 'w-[25%]' }
                        ].map((col) => (
                          <th 
                            key={col.key}
                            onClick={() => handleSort(col.key)}
                            className={`py-2.5 px-4 text-[13.5px] font-bold text-white border-r border-[#D35219]/20 last:border-r-0 cursor-pointer select-none hover:bg-[#D35219]/90 transition-colors ${col.width}`}
                          >
                            <div className="flex items-center justify-between gap-1">
                              <span>{col.label}</span>
                              <ChevronsUpDown className="w-3 h-3 text-white/70 shrink-0" />
                            </div>
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EBEBEB]">
                      {paginatedData.length === 0 ? (
                        <tr>
                          <td colSpan={6} className="py-12 text-center">
                            <div className="max-w-xs mx-auto flex flex-col items-center justify-center gap-2 px-4">
                              <span className="text-xs text-gray-500">No transfer coupon logs found matching search.</span>
                            </div>
                          </td>
                        </tr>
                      ) : (
                        paginatedData.map((row, rowIndex) => (
                          <tr 
                            key={row.id} 
                            className={`${
                              rowIndex % 2 === 0 ? 'bg-[#FAF0E6]' : 'bg-white'
                            } hover:bg-[#F6944B]/15 transition-colors`}
                          >
                            <td className="py-2 px-4 text-[13px] text-[#5F5F5F] border-r border-gray-300 last:border-r-0 font-normal">
                              {row.id}
                            </td>
                            <td className="py-2 px-4 text-[13px] text-[#5F5F5F] border-r border-gray-300 last:border-r-0 font-normal break-words">
                              {row.senderPilgrim}
                            </td>
                            <td className="py-2 px-4 text-[13px] text-[#5F5F5F] border-r border-gray-300 last:border-r-0 font-normal break-words">
                              {row.user}
                            </td>
                            <td className="py-2 px-4 text-[13px] text-[#5F5F5F] border-r border-gray-300 last:border-r-0 font-normal break-words">
                              {row.receiverPilgrim}
                            </td>
                            <td className="py-2 px-4 text-[13px] text-[#5F5F5F] border-r border-gray-300 last:border-r-0 font-semibold text-center sm:text-left">
                              {row.coupon}
                            </td>
                            <td className="py-2 px-4 text-[13px] min-w-[150px] text-[#5F5F5F] border-r border-[#EBEBEB] last:border-r-0 font-mono font-normal">
                              {row.date}
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Table Footer: Info & Pagination */}
              {processedData.length > 0 && (
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-1">
                  
                  {/* Entries Metadata */}
                  <div className="text-[13px] text-gray-600 font-medium">
                    Showing {Math.min((currentPage - 1) * pageSize + 1, processedData.length)} to{' '}
                    {Math.min(currentPage * pageSize, processedData.length)} of {processedData.length} entries
                  </div>

                  {/* Pagination Controls */}
                  <div className="flex items-center gap-1 self-end sm:self-auto">
                    {/* Previous Button */}
                    <button
                      disabled={currentPage === 1}
                      onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                      className="p-1 bg-white border border-gray-300 rounded-[4px] hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-gray-600"
                      aria-label="Previous page"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>

                    {/* Numeric Pages */}
                    {Array.from({ length: totalPages }).map((_, index) => {
                      const pageNum = index + 1;
                      const isActive = currentPage === pageNum;
                      
                      return (
                        <button
                          key={pageNum}
                          onClick={() => setCurrentPage(pageNum)}
                          className={`w-7 h-7 text-[12.5px] font-semibold flex items-center justify-center rounded-[4px] border transition-all ${
                            isActive 
                              ? 'bg-[#D35219] border-[#D35219] text-white shadow-xs' 
                              : 'bg-white border-gray-300 hover:bg-gray-50 text-gray-600'
                          }`}
                        >
                          {pageNum}
                        </button>
                      );
                    })}

                    {/* Next Button */}
                    <button
                      disabled={currentPage === totalPages}
                      onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                      className="p-1 bg-white border border-gray-300 rounded-[4px] hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-gray-600"
                      aria-label="Next page"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                </div>
              )}

            </div>

          </div>
        </main>
      </div>
    </div>
  );
}