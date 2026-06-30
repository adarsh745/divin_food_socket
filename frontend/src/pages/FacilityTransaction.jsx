import React, { useState, useMemo } from 'react';
import { Search, ChevronLeft, ChevronRight } from 'lucide-react';

const initialTableData = [
  { id: 1, center: 'ANNAMAYYA PUREVEG TIRUPATI 1', total: 3990, usedFoodBank: 3986, usedSponsor: 4 },
  { id: 2, center: 'Annamaya Pure Vef Erumely', total: 19123, usedFoodBank: 18997, usedSponsor: 96 },
  { id: 3, center: 'DIVINE FOOD ARMY-SABARIMALA', total: 107, usedFoodBank: 93, usedSponsor: 0 },
  { id: 4, center: '(unnamed Facility Center)', total: 4, usedFoodBank: 0, usedSponsor: 0 },
  { id: 5, center: "AYYAPPAN'S FOOD ARMY", total: 6, usedFoodBank: 3, usedSponsor: 0 },
  { id: 6, center: 'ANNAMAYYA PURE VEG', total: 1, usedFoodBank: 1, usedSponsor: 0 },
  { id: 7, center: 'TIRUPATHI ANNADANAM', total: 500, usedFoodBank: 450, usedSponsor: 50 },
  { id: 8, center: 'VIJAYAWADA FOOD RELIEF', total: 1200, usedFoodBank: 1100, usedSponsor: 100 },
  { id: 9, center: 'HYDERABAD CENTRAL CHARITY', total: 850, usedFoodBank: 800, usedSponsor: 50 },
  { id: 10, center: 'CHENNAI RELIEF KITCHEN', total: 3000, usedFoodBank: 2900, usedSponsor: 100 },
  { id: 11, center: 'BANGALORE HOPE CENTER', total: 400, usedFoodBank: 390, usedSponsor: 10 },
  { id: 12, center: 'MUMBAI FOOD BANK', total: 2500, usedFoodBank: 2400, usedSponsor: 100 }
];

const FacilityTransaction = () => {
  const [entriesPerPage, setEntriesPerPage] = useState(10);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  // Filter Data
  const filteredData = useMemo(() => {
    return initialTableData.filter(row => {
      if (searchQuery) {
        return row.center.toLowerCase().includes(searchQuery.toLowerCase());
      }
      return true;
    });
  }, [searchQuery]);

  const totalEntries = filteredData.length;
  const totalPages = Math.ceil(totalEntries / entriesPerPage) || 1;

  if (currentPage > totalPages) {
    setCurrentPage(totalPages);
  }

  // Paginate Data
  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * entriesPerPage;
    return filteredData.slice(startIndex, startIndex + entriesPerPage);
  }, [filteredData, currentPage, entriesPerPage]);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const getPageNumbers = () => {
    const pages = [];
    for (let i = 1; i <= totalPages; i++) {
      pages.push(i);
    }
    return pages;
  };

  const startEntryIndex = totalEntries === 0 ? 0 : (currentPage - 1) * entriesPerPage + 1;
  const endEntryIndex = Math.min(currentPage * entriesPerPage, totalEntries);

  return (
    <div className="flex-1 p-8 overflow-y-auto">
      {/* Header matching original POS page structure */}
      <div className="mb-6 flex justify-between items-end">
        <div>
          <h1 className="text-heading font-bold text-brand-orange pb-2">
            Facility Center Transactions
          </h1>
          <div className="w-15 h-0.75 bg-brand-orange rounded-sm"></div>
        </div>
        <div className="text-sm font-medium pb-2">
          <span className="text-brand-orange cursor-pointer hover:underline">Home</span> <span className="text-gray-500">/ Facility Transaction</span>
        </div>
      </div>

      {/* Main Card */}
      <div className="bg-white rounded-md shadow-sm p-6">
        <div className="flex flex-col md:flex-row justify-between items-center mb-4 gap-4">
          <div className="flex items-center gap-2">
            <span className="text-gray-800 font-bold text-xs">Show</span>
            <select 
              className="border border-gray-300 rounded px-2 py-1 outline-none text-sm cursor-pointer"
              value={entriesPerPage}
              onChange={(e) => {
                setEntriesPerPage(Number(e.target.value));
                setCurrentPage(1);
              }}
            >
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
            </select>
            <span className="text-gray-800 font-bold text-xs">entries</span>
          </div>
          
          <div className="relative w-full md:w-auto mt-2 md:mt-0">
             <input 
               type="text" 
               placeholder="Search facility center....." 
               className="border border-gray-300 rounded pl-3 pr-8 py-1.5 text-sm outline-none w-full md:w-64"
               value={searchQuery}
               onChange={(e) => {
                 setSearchQuery(e.target.value);
                 setCurrentPage(1);
               }}
             />
             <Search size={16} className="absolute right-3 top-2.5 text-gray-400" />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse border border-gray-200">
            <thead>
              <tr className="bg-brand-orange border-b border-gray-200">
                <th className="p-3 text-left text-[11px] font-bold text-white border border-gray-200 w-16">S.No</th>
                <th className="p-3 text-left text-[11px] font-bold text-white border border-gray-200">Facility Center</th>
                <th className="p-3 text-left text-[11px] font-bold text-white border border-gray-200">Total Coupons</th>
                <th className="p-3 text-left text-[11px] font-bold text-white border border-gray-200">Used FoodBank Coupon</th>
                <th className="p-3 text-left text-[11px] font-bold text-white border border-gray-200">Used Sponsor Coupon</th>
              </tr>
            </thead>
            <tbody>
              {paginatedData.length > 0 ? (
                paginatedData.map((row, index) => (
                  <tr key={row.id} className={`border-b border-gray-200 ${index % 2 === 0 ? 'bg-brand-peach' : 'bg-white'}`}>
                    <td className="p-3 text-xs text-gray-600 border border-gray-200 text-center">
                      {(currentPage - 1) * entriesPerPage + index + 1}
                    </td>
                    <td className="p-3 text-xs text-gray-600 border border-gray-200">{row.center}</td>
                    <td className="p-3 text-xs text-gray-600 border border-gray-200">{row.total}</td>
                    <td className="p-3 text-xs text-gray-600 border border-gray-200">{row.usedFoodBank}</td>
                    <td className="p-3 text-xs text-gray-600 border border-gray-200">{row.usedSponsor}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="p-4 text-center text-gray-500 text-xs">
                    No matching facility centers found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex justify-between items-center mt-4">
          <div className="text-xs font-medium text-gray-700">
            Showing {startEntryIndex} to {endEntryIndex} of {totalEntries} entries
          </div>
          
          {totalPages > 1 && (
            <div className="flex gap-1">
              <button 
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="px-2 py-1 bg-brand-peach/50 text-brand-orange rounded text-base disabled:opacity-50 disabled:cursor-not-allowed hover:bg-brand-peach/70 flex items-center justify-center"
              >
                <ChevronLeft size={16} />
              </button>
              
              {getPageNumbers().map(pageNum => (
                <button 
                  key={pageNum}
                  onClick={() => handlePageChange(pageNum)}
                  className={`px-3 py-1 rounded text-base ${
                    currentPage === pageNum 
                      ? 'bg-brand-orange text-white' 
                      : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  {pageNum}
                </button>
              ))}
              
              <button 
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="px-2 py-1 bg-brand-peach/50 text-brand-orange rounded text-base disabled:opacity-50 disabled:cursor-not-allowed hover:bg-brand-peach/70 flex items-center justify-center"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FacilityTransaction;