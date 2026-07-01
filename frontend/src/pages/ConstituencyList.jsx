import React, { useState, useMemo } from 'react';
import { Search, ChevronLeft, ChevronRight, MoreVertical } from 'lucide-react';

const DUMMY_CONSTITUENCIES = [
  { id: 1, constituency: 'Madikeri', district: 'Kodagu', state: 'Karnataka' },
  { id: 2, constituency: 'Manarcad', district: 'Kottayam', state: 'Kerala' },
  { id: 3, constituency: 'Puthupally', district: 'Kottayam', state: 'Kerala' },
  { id: 4, constituency: 'Mysore North', district: 'Mysore', state: 'Karnataka' },
  { id: 5, constituency: 'Tirupati Urban', district: 'Tirupati', state: 'Andhra Pradesh' },
  { id: 6, constituency: 'Vizag Central', district: 'Visakhapatnam', state: 'Andhra Pradesh' },
  { id: 7, constituency: 'Anna Nagar', district: 'Chennai', state: 'Tamil Nadu' },
  { id: 8, constituency: 'Coimbatore South', district: 'Coimbatore', state: 'Tamil Nadu' },
  { id: 9, constituency: 'Hyderabad Central', district: 'Hyderabad', state: 'Telangana' },
  { id: 10, constituency: 'Warangal East', district: 'Warangal', state: 'Telangana' },
  { id: 11, constituency: 'Bangalore Rural', district: 'Bangalore', state: 'Karnataka' },
  { id: 12, constituency: 'Ernakulam South', district: 'Ernakulam', state: 'Kerala' },
  { id: 13, constituency: 'Vijayawada East', district: 'Krishna', state: 'Andhra Pradesh' },
  { id: 14, constituency: 'Madurai Central', district: 'Madurai', state: 'Tamil Nadu' },
  { id: 15, constituency: 'Secunderabad', district: 'Hyderabad', state: 'Telangana' },
  { id: 16, constituency: 'Kozhikode North', district: 'Kozhikode', state: 'Kerala' }
];

export default function ConstituencyList() {
  const [searchTerm, setSearchTerm] = useState('');
  const [entriesPerPage, setEntriesPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  const handleEntriesChange = (e) => {
    setEntriesPerPage(Number(e.target.value));
    setCurrentPage(1);
  };

  const filteredConstituencies = useMemo(() => {
    const query = searchTerm.toLowerCase().trim();
    if (!query) return DUMMY_CONSTITUENCIES;
    return DUMMY_CONSTITUENCIES.filter((item) =>
      item.constituency.toLowerCase().includes(query)
    );
  }, [searchTerm]);

  const totalItems = filteredConstituencies.length;
  const totalPages = Math.ceil(totalItems / entriesPerPage) || 1;
  const activePage = Math.min(currentPage, totalPages);

  const paginatedData = useMemo(() => {
    const startIndex = (activePage - 1) * entriesPerPage;
    const endIndex = startIndex + entriesPerPage;
    return filteredConstituencies.slice(startIndex, endIndex);
  }, [filteredConstituencies, activePage, entriesPerPage]);

  const startIndex = (activePage - 1) * entriesPerPage;
  const endIndex = Math.min(startIndex + entriesPerPage, totalItems);

  return (
    <div className="min-h-screen bg-[#FAF0E6] -m-6 p-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#4B1E10]">
            Constituency List
          </h1>
        </div>
        <div className="text-sm font-semibold">
          <span className="text-[#D35219]">Home</span>
          <span className="text-gray-400"> / Coupon Purchase List</span>
        </div>
      </div>

      <div className="w-full bg-white rounded-md shadow-sm p-4 sm:p-6 border border-gray-100">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          <div className="flex items-center gap-1.5 text-sm text-gray-600">
            <span>Show</span>
            <div className="relative">
              <select
                value={entriesPerPage}
                onChange={handleEntriesChange}
                className="appearance-none bg-white border border-gray-300 rounded px-3 py-1.5 pr-8 text-gray-700 font-semibold focus:outline-none focus:border-[#D35219] cursor-pointer"
              >
                <option value={5}>5</option>
                <option value={10}>10</option>
                <option value={25}>25</option>
                <option value={50}>50</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-500">
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </div>
            </div>
            <span>entries</span>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
            <div className="relative w-full sm:w-64">
              <input
                type="text"
                value={searchTerm}
                onChange={handleSearchChange}
                placeholder="Search"
                className="w-full bg-white border border-gray-300 rounded pl-10 pr-4 py-2 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#D35219] h-[38px]"
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            </div>

            <button
              className="w-full sm:w-auto bg-[#D35219] hover:bg-[#b8451a] text-white font-semibold px-4 py-2 rounded transition-colors duration-150 whitespace-nowrap text-sm h-[38px]"
            >
              + New Constituency
            </button>
          </div>
        </div>

        <div className="overflow-x-auto rounded-lg border border-gray-200">
          <table className="w-full min-w-[900px] border-collapse text-left text-sm">
            <thead>
              <tr className="bg-[#D35219] text-white">
                <th className="py-3 px-4 font-bold text-center w-16 border-r border-white/20 last:border-r-0">#</th>
                <th className="py-3 px-4 font-bold border-r border-white/20 last:border-r-0">Constituency</th>
                <th className="py-3 px-4 font-bold border-r border-white/20 last:border-r-0">District</th>
                <th className="py-3 px-4 font-bold border-r border-white/20 last:border-r-0">State</th>
                <th className="py-3 px-4 font-bold text-center w-24">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {paginatedData.map((row, index) => {
                const serialNum = startIndex + index + 1;
                const isAlternate = index % 2 !== 0;
                return (
                  <tr
                    key={row.id}
                    className={`${isAlternate ? 'bg-[#FDE8D8]' : 'bg-white'} hover:bg-orange-50 transition-colors duration-150`}
                  >
                    <td className="py-3 px-4 text-center border-r border-gray-200 last:border-r-0 text-gray-600 font-medium">
                      {serialNum}
                    </td>
                    <td className="py-3 px-4 border-r border-gray-200 last:border-r-0 text-gray-800 font-medium">
                      {row.constituency}
                    </td>
                    <td className="py-3 px-4 border-r border-gray-200 last:border-r-0 text-gray-600">
                      {row.district}
                    </td>
                    <td className="py-3 px-4 border-r border-gray-200 last:border-r-0 text-gray-600">
                      {row.state}
                    </td>
                    <td className="py-3 px-4 text-center last:border-r-0 text-gray-500">
                      <div className="flex items-center justify-center">
                        <MoreVertical className="w-5 h-5 cursor-pointer hover:text-gray-800" />
                      </div>
                    </td>
                  </tr>
                );
              })}
              {paginatedData.length === 0 && (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-gray-400">
                    No matching records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {totalItems > 0 && (
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mt-6">
            <div className="text-sm text-gray-500 text-center sm:text-left">
              Showing {totalItems === 0 ? 0 : startIndex + 1} to {endIndex} of {totalItems} entries
            </div>

            <div className="flex items-center justify-center gap-1">
              <button
                disabled={activePage === 1}
                onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
                className="p-2 border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed text-gray-600 transition-colors cursor-pointer"
                aria-label="Previous page"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              {Array.from({ length: totalPages }, (_, idx) => {
                const pageNum = idx + 1;
                return (
                  <button
                    key={pageNum}
                    onClick={() => setCurrentPage(pageNum)}
                    className={`w-9 h-9 text-sm font-semibold flex items-center justify-center rounded border transition-all cursor-pointer ${
                      activePage === pageNum
                        ? 'bg-[#D35219] border-[#D35219] text-white'
                        : 'bg-white border-gray-300 hover:bg-gray-50 text-gray-600'
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}

              <button
                disabled={activePage === totalPages}
                onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
                className="p-2 border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed text-gray-600 transition-colors cursor-pointer"
                aria-label="Next page"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
