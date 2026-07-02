import React, { useState, useMemo } from 'react';
import { Search, ArrowUpDown } from 'lucide-react';

const initialTableData = [
  { id: 1, name: 'vanaparthy suresh', mobile: '9440154257', total: 3, used: 1, remaining: 2, receiver: 'shyam', receiverMobile: '5900096234', date: '2026-06-25', state: 'Telangana', district: 'Hyderabad' },
  { id: 2, name: 'MARUTHI', mobile: '7402720034', total: 1, used: '', remaining: '', receiver: 'DIVINE FOOD ARMY', receiverMobile: '8121213043', date: '2026-06-25', state: 'Andhra Pradesh', district: 'Guntur' },
  { id: 3, name: 'BHALOOG ANIL KUMAR', mobile: '', total: 10, used: '', remaining: '10', receiver: 'anil', receiverMobile: '7075735444', date: '2026-06-24', state: 'Telangana', district: 'Medchal' },
  { id: 4, name: 'MANJANEYULU', mobile: '8072393335', total: 4, used: '', remaining: '', receiver: 'DIVINE FOOD ARMY SABARIMALA', receiverMobile: '9440061838', date: '2026-06-24', state: 'Andhra Pradesh', district: 'Krishna' },
  { id: 5, name: 'SOMA BALA VEERAIAH', mobile: '', total: 1, used: '', remaining: '', receiver: 'Seshu swamy', receiverMobile: '8106254216', date: '2026-06-23', state: 'Telangana', district: 'Hyderabad' },
  { id: 6, name: 'Oruganti jangaiah', mobile: '9059155508', total: 1, used: '', remaining: '1', receiver: 'DIVINE FOOD ARMY SABARIMALA', receiverMobile: '9666974417', date: '2026-06-22', state: 'Telangana', district: 'Ranga Reddy' },
  { id: 7, name: 'V G Srinivas', mobile: '9346915633', total: 1, used: '', remaining: '', receiver: 'kishore test', receiverMobile: '9121464735', date: '2026-06-22', state: 'Andhra Pradesh', district: 'Vizag' },
  { id: 8, name: 'SOMA BALA VEERAIAH', mobile: '', total: 1, used: '', remaining: '0', receiver: 'LOURDU REDDY TEST', receiverMobile: '9700870078', date: '2026-06-21', state: 'Telangana', district: 'Hyderabad' },
  { id: 9, name: 'V G Srinivas', mobile: '9447181001', total: 1, used: 2, remaining: 1, receiver: 'SREEPADAM', receiverMobile: '9676763107', date: '2026-06-21', state: 'Andhra Pradesh', district: 'Vizag' },
  { id: 10, name: 'SOMA BALA VEERAIAH', mobile: '7674092789', total: 1, used: '', remaining: '1', receiver: 'Nageswararao', receiverMobile: '9032445566', date: '2026-06-20', state: 'Telangana', district: 'Hyderabad' },
  { id: 11, name: 'EXTRA PERSON', mobile: '1234567890', total: 5, used: 2, remaining: 3, receiver: 'TEST RECEIVER', receiverMobile: '0987654321', date: '2026-06-20', state: 'Karnataka', district: 'Bangalore' },
  { id: 12, name: 'ANOTHER SPONSOR', mobile: '9998887776', total: 2, used: 1, remaining: 1, receiver: 'RECEIVER TWO', receiverMobile: '6667778889', date: '2026-06-19', state: 'Telangana', district: 'Hyderabad' }
];

const POSTransactionsReport = () => {
  const [dateFilter, setDateFilter] = useState('');
  const [sponsorFilter, setSponsorFilter] = useState('');
  const [stateFilter, setStateFilter] = useState('');
  const [districtFilter, setDistrictFilter] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  
  const [entriesPerPage, setEntriesPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  // Derive unique options for dropdowns based on initial data
  const uniqueSponsors = useMemo(() => [...new Set(initialTableData.map(d => d.name).filter(Boolean))], []);
  const uniqueStates = useMemo(() => [...new Set(initialTableData.map(d => d.state).filter(Boolean))], []);
  const uniqueDistricts = useMemo(() => [...new Set(initialTableData.map(d => d.district).filter(Boolean))], []);

  const filteredData = useMemo(() => {
    return initialTableData.filter(row => {
      // Top level filters
      if (dateFilter && row.date !== dateFilter) return false;
      if (sponsorFilter && row.name !== sponsorFilter) return false;
      if (stateFilter && row.state !== stateFilter) return false;
      if (districtFilter && row.district !== districtFilter) return false;
      
      // Global Search
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const rowText = Object.values(row).join(' ').toLowerCase();
        if (!rowText.includes(query)) return false;
      }
      
      return true;
    });
  }, [dateFilter, sponsorFilter, stateFilter, districtFilter, searchQuery]);

  const totalEntries = filteredData.length;
  const totalPages = Math.ceil(totalEntries / entriesPerPage) || 1;
  
  // Ensure current page is valid when filtering changes
  if (currentPage > totalPages) {
    setCurrentPage(totalPages);
  }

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

  const exportToExcel = () => {
    if (filteredData.length === 0) {
      alert("No data to export");
      return;
    }

    const headers = ["#", "Sponsor Name", "Sponsor Mobile", "Total Coupons", "Used Coupons", "Remaining Coupons", "Receiver Name", "Receiver Mobile"];
    const csvRows = [headers.join(',')];

    filteredData.forEach((row, index) => {
      const values = [
        index + 1,
        `"${row.name || ''}"`,
        `"${row.mobile || ''}"`,
        row.total || 0,
        row.used || 0,
        row.remaining || 0,
        `"${row.receiver || ''}"`,
        `"${row.receiverMobile || ''}"`
      ];
      csvRows.push(values.join(','));
    });

    const csvString = csvRows.join('\n');
    const blob = new Blob([csvString], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = 'pos_transactions_report.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex-1 flex flex-col min-w-0 p-4 md:p-8 overflow-y-auto overflow-x-hidden bg-[#f9f7f4]">
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold text-[#D35219] pb-2">
          POS Transactions Report
        </h1>
        <div className="w-16 h-1 bg-[#D35219] rounded-sm"></div>
      </div>

      {/* Filter Section */}
      <div className="bg-white rounded-md shadow-sm p-4 md:p-6 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-6">
          <div className="md:col-span-4">
            <label className="block text-xs font-bold text-gray-800 mb-2">Filter by Date</label>
            <input 
              type="date" 
              className="w-full border border-gray-300 rounded p-2 text-xs text-gray-500 outline-none"
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
            />
          </div>
          <div className="md:col-span-8">
            <label className="block text-xs font-bold text-gray-800 mb-2">Filter by Sponsor</label>
            <select 
              className="w-full border border-gray-300 rounded p-2 text-xs text-gray-500 outline-none appearance-none bg-white cursor-pointer"
              value={sponsorFilter}
              onChange={(e) => setSponsorFilter(e.target.value)}
            >
              <option value="">All Sponsors</option>
              {uniqueSponsors.map(sponsor => (
                <option key={sponsor} value={sponsor}>{sponsor}</option>
              ))}
            </select>
          </div>
          <div className="md:col-span-6">
            <label className="block text-xs font-bold text-gray-800 mb-2">Filter by State</label>
            <select 
              className="w-full border border-gray-300 rounded p-2 text-xs text-gray-500 outline-none appearance-none bg-white cursor-pointer"
              value={stateFilter}
              onChange={(e) => setStateFilter(e.target.value)}
            >
              <option value="">All States</option>
              {uniqueStates.map(state => (
                <option key={state} value={state}>{state}</option>
              ))}
            </select>
          </div>
          <div className="md:col-span-6">
            <label className="block text-xs font-bold text-gray-800 mb-2">Filter by District</label>
            <select 
              className="w-full border border-gray-300 rounded p-2 text-sm text-gray-500 outline-none appearance-none bg-white cursor-pointer"
              value={districtFilter}
              onChange={(e) => setDistrictFilter(e.target.value)}
            >
              <option value="">All Districts</option>
              {uniqueDistricts.map(district => (
                <option key={district} value={district}>{district}</option>
              ))}
            </select>
          </div>
        </div>

        <button 
          className="bg-[#D35219] text-white px-4 py-2 rounded text-xs font-bold hover:bg-[#D35219]/90 transition"
          onClick={exportToExcel}
        >
          Export to Excel
        </button>
      </div>

      {/* Table Section */}
      <div className="bg-white rounded-md shadow-sm p-4 md:p-6">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-4">
          <div className="flex items-center gap-2">
            <span className="text-[#D35219] font-bold text-base">Show</span>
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
              <option value={20}>20</option>
              <option value={50}>50</option>
            </select>
            <span className="text-[#D35219] font-bold text-base">entries</span>
          </div>
          <div className="relative w-full lg:w-auto mt-2 lg:mt-0">
             <input 
               type="text" 
               placeholder="Search..." 
               className="border border-gray-300 rounded pl-3 pr-8 py-1.5 text-sm outline-none w-full lg:w-64"
               value={searchQuery}
               onChange={(e) => setSearchQuery(e.target.value)}
             />
             <Search size={16} className="absolute right-3 top-2.5 text-gray-400" />
          </div>
        </div>

        <div className="overflow-x-auto w-full">
          <table className="w-full min-w-200 border-collapse border border-gray-200">
            <thead>
              <tr className="bg-white border-b border-gray-200">
                <th className="p-3 text-left text-[11px] font-bold text-gray-500 uppercase border border-gray-200 w-12 cursor-pointer hover:bg-gray-50">
                  <div className="flex items-center gap-1"># <ArrowUpDown size={12} className="text-gray-400" /></div>
                </th>
                <th className="p-3 text-left text-[11px] font-bold text-gray-500 uppercase border border-gray-200 cursor-pointer hover:bg-gray-50">
                  <div className="flex items-center gap-1">Sponsor Name <ArrowUpDown size={12} className="text-gray-400" /></div>
                </th>
                <th className="p-3 text-left text-[11px] font-bold text-gray-500 uppercase border border-gray-200 cursor-pointer hover:bg-gray-50">
                  <div className="flex items-center gap-1">Sponsor Mobile <ArrowUpDown size={12} className="text-gray-400" /></div>
                </th>
                <th className="p-3 text-left text-[11px] font-bold text-gray-500 uppercase border border-gray-200 cursor-pointer hover:bg-gray-50">
                  <div className="flex items-center gap-1">Total Coupons <ArrowUpDown size={12} className="text-gray-400" /></div>
                </th>
                <th className="p-3 text-left text-[11px] font-bold text-gray-500 uppercase border border-gray-200 cursor-pointer hover:bg-gray-50">
                  <div className="flex items-center gap-1">Used Coupons <ArrowUpDown size={12} className="text-gray-400" /></div>
                </th>
                <th className="p-3 text-left text-[11px] font-bold text-gray-500 uppercase border border-gray-200 cursor-pointer hover:bg-gray-50">
                  <div className="flex items-center gap-1">Remaining Coupons <ArrowUpDown size={12} className="text-gray-400" /></div>
                </th>
                <th className="p-3 text-left text-[11px] font-bold text-gray-500 uppercase border border-gray-200 cursor-pointer hover:bg-gray-50">
                  <div className="flex items-center gap-1">Receiver Name <ArrowUpDown size={12} className="text-gray-400" /></div>
                </th>
                <th className="p-3 text-left text-[11px] font-bold text-gray-500 uppercase border border-gray-200 cursor-pointer hover:bg-gray-50">
                  <div className="flex items-center gap-1">Receiver Mobile <ArrowUpDown size={12} className="text-gray-400" /></div>
                </th>
              </tr>
            </thead>
            <tbody>
              {paginatedData.length > 0 ? paginatedData.map((row, index) => (
                <tr key={row.id} className={`border-b border-gray-200 ${index % 2 === 0 ? 'bg-[#FDEBD0]' : 'bg-white'}`}>
                  <td className="p-3 text-xs text-gray-600 border border-gray-200">{(currentPage - 1) * entriesPerPage + index + 1}</td>
                  <td className="p-3 text-xs text-gray-600 border border-gray-200">{row.name}</td>
                  <td className="p-3 text-xs text-gray-600 border border-gray-200">{row.mobile}</td>
                  <td className="p-3 text-xs text-gray-600 border border-gray-200">{row.total}</td>
                  <td className="p-3 text-xs text-gray-600 border border-gray-200">{row.used}</td>
                  <td className="p-3 text-xs text-gray-600 border border-gray-200">{row.remaining}</td>
                  <td className="p-3 text-xs text-gray-600 border border-gray-200">{row.receiver}</td>
                  <td className="p-3 text-xs text-gray-600 border border-gray-200">{row.receiverMobile}</td>
                </tr>
              )) : (
                <tr>
                  <td colSpan="8" className="p-4 text-center text-gray-500 text-xs">
                    No matching records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex justify-between items-center mt-4">
          <div className="text-xs font-medium text-gray-700">
            Showing {totalEntries === 0 ? 0 : (currentPage - 1) * entriesPerPage + 1} to {Math.min(currentPage * entriesPerPage, totalEntries)} of {totalEntries} entries
          </div>
          
          {totalPages > 1 && (
            <div className="flex gap-1">
              <button 
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="px-2 py-1 bg-[#FDEBD0]/50 text-[#D35219] rounded text-base disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#FDEBD0]/70"
              >
                &lt;
              </button>
              
              {getPageNumbers().map(pageNum => (
                <button 
                  key={pageNum}
                  onClick={() => handlePageChange(pageNum)}
                  className={`px-3 py-1 rounded text-base ${
                    currentPage === pageNum 
                      ? 'bg-[#D35219] text-white' 
                      : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  {pageNum}
                </button>
              ))}
              
              <button 
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="px-2 py-1 bg-[#FDEBD0]/50 text-[#D35219] rounded text-base disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#FDEBD0]/70"
              >
                &gt;
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default POSTransactionsReport;