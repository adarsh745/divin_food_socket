import React, { useState, useMemo, useEffect } from 'react';
import { 
  Calendar, 
  ChevronDown, 
  ChevronsUpDown, 
  Search, 
  ChevronLeft, 
  ChevronRight, 
  RefreshCw,
  Info,
  ArrowUp,
  ArrowDown
} from 'lucide-react';


// Mock Coupon Redeemed Data (25 rows to support page navigation)
const INITIAL_MOCK_DATA = [
  { id: 1, sponsorName: 'VENKATA RAMANA', facilityCenter: 'ANNAMAYYA PUREVEG TIRUPATI 1', noOfCoupons: 1, transactionId: 'Foodbank', receiverName: 'Vkm test', receiverMobile: '5900096234', date: '2026-06-25', state: 'Andhra Pradesh', district: 'Tirupati' },
  { id: 2, sponsorName: 'S ANJANAE YULLU (VANA YATRA BRUNDAM, KOPPOLU)', facilityCenter: 'Annamayya Pure Veg Erumely', noOfCoupons: 1, transactionId: 'Foodbank', receiverName: 'charan', receiverMobile: '8121213043', date: '2026-06-25', state: 'Kerala', district: 'Kottayam' },
  { id: 3, sponsorName: 'S Lakshmana rao', facilityCenter: 'Annamayya Pure Veg Erumely', noOfCoupons: 1, transactionId: 'Foodbank', receiverName: 'Ashok', receiverMobile: '7075735444', date: '2026-06-26', state: 'Kerala', district: 'Kottayam' },
  { id: 4, sponsorName: 'M SRINIVAS REDDY', facilityCenter: 'Annamayya Pure Veg Erumely', noOfCoupons: 1, transactionId: 'Foodbank', receiverName: 'sankaraju mukhiya', receiverMobile: '9440061838', date: '2026-06-24', state: 'Kerala', district: 'Kottayam' },
  { id: 5, sponsorName: 'C Kumar', facilityCenter: 'Annamayya Pure Veg Erumely', noOfCoupons: 1, transactionId: 'Foodbank', receiverName: 'Sarma', receiverMobile: '8106254216', date: '2026-06-26', state: 'Kerala', district: 'Kottayam' },
  { id: 6, sponsorName: 'Sobhan', facilityCenter: 'Annamayya Pure Veg Erumely', noOfCoupons: 1, transactionId: 'Foodbank', receiverName: 'Lingamaiah seamy', receiverMobile: '9666974417', date: '2026-06-25', state: 'Kerala', district: 'Kottayam' },
  { id: 7, sponsorName: 'Sobhan', facilityCenter: 'Annamayya Pure Veg Erumely', noOfCoupons: 1, transactionId: 'Foodbank', receiverName: 'Manohar', receiverMobile: '9121464735', date: '2026-06-23', state: 'Kerala', district: 'Kottayam' },
  { id: 8, sponsorName: 'K Chandrashekar Reddy', facilityCenter: 'Annamayya Pure Veg Erumely', noOfCoupons: 1, transactionId: 'Foodbank', receiverName: 'Narasimhabtest', receiverMobile: '9700870078', date: '2026-06-26', state: 'Kerala', district: 'Kottayam' },
  { id: 9, sponsorName: 'Murali', facilityCenter: 'Annamayya Pure Veg Erumely', noOfCoupons: 1, transactionId: 'Foodbank', receiverName: 'kaushyal', receiverMobile: '9676763107', date: '2026-06-25', state: 'Kerala', district: 'Kottayam' },
  { id: 10, sponsorName: 'B V SUBBA REDDY & SUSEELAMMA', facilityCenter: 'Annamayya Pure Veg Erumely', noOfCoupons: 1, transactionId: 'Foodbank', receiverName: 'Raghuram', receiverMobile: '9032445566', date: '2026-06-26', state: 'Kerala', district: 'Kottayam' },
  { id: 11, sponsorName: 'test', facilityCenter: 'ANNAMAYYA PUREVEG TIRUPATI 1', noOfCoupons: 2, transactionId: 'Foodbank', receiverName: 'Demo User 1', receiverMobile: '9888877777', date: '2026-06-20', state: 'Andhra Pradesh', district: 'Tirupati' },
  { id: 12, sponsorName: 'RAMESH KUMAR', facilityCenter: 'ANNAMAYYA PUREVEG TIRUPATI 1', noOfCoupons: 1, transactionId: 'Swasthya', receiverName: 'ramesh', receiverMobile: '9876543210', date: '2026-06-25', state: 'Andhra Pradesh', district: 'Tirupati' },
  { id: 13, sponsorName: 'T HARIPRASAD', facilityCenter: 'Annamayya Pure Veg Erumely', noOfCoupons: 1, transactionId: 'Foodbank', receiverName: 'hari', receiverMobile: '9012345678', date: '2026-06-26', state: 'Kerala', district: 'Kottayam' },
  { id: 14, sponsorName: 'G VISWANATH', facilityCenter: 'Annamayya Pure Veg Erumely', noOfCoupons: 3, transactionId: 'Foodbank', receiverName: 'viswa', receiverMobile: '8976543210', date: '2026-06-24', state: 'Kerala', district: 'Kottayam' },
  { id: 15, sponsorName: 'K SIVA PRASAD', facilityCenter: 'ANNAMAYYA PUREVEG TIRUPATI 1', noOfCoupons: 1, transactionId: 'Swasthya', receiverName: 'siva', receiverMobile: '9087654321', date: '2026-06-22', state: 'Andhra Pradesh', district: 'Tirupati' },
  { id: 16, sponsorName: 'P KRISHNAIAH', facilityCenter: 'Annamayya Pure Veg Erumely', noOfCoupons: 2, transactionId: 'Foodbank', receiverName: 'krishna', receiverMobile: '8123456789', date: '2026-06-26', state: 'Kerala', district: 'Kottayam' },
  { id: 17, sponsorName: 'N VENKATESH', facilityCenter: 'Annamayya Pure Veg Erumely', noOfCoupons: 1, transactionId: 'Foodbank', receiverName: 'venkat', receiverMobile: '9112233445', date: '2026-06-25', state: 'Kerala', district: 'Kottayam' },
  { id: 18, sponsorName: 'CHANDRASEKHAR', facilityCenter: 'ANNAMAYYA PUREVEG TIRUPATI 1', noOfCoupons: 1, transactionId: 'Foodbank', receiverName: 'chandra', receiverMobile: '8889997771', date: '2026-06-26', state: 'Andhra Pradesh', district: 'Tirupati' },
  { id: 19, sponsorName: 'MADHAVI LATHA', facilityCenter: 'Annamayya Pure Veg Erumely', noOfCoupons: 2, transactionId: 'Foodbank', receiverName: 'madhavi', receiverMobile: '7778889992', date: '2026-06-21', state: 'Kerala', district: 'Kottayam' },
  { id: 20, sponsorName: 'SRINIVASA RAO', facilityCenter: 'Annamayya Pure Veg Erumely', noOfCoupons: 1, transactionId: 'Foodbank', receiverName: 'srinu', receiverMobile: '9991112223', date: '2026-06-26', state: 'Kerala', district: 'Kottayam' },
  { id: 21, sponsorName: 'VANI SREE', facilityCenter: 'ANNAMAYYA PUREVEG TIRUPATI 1', noOfCoupons: 1, transactionId: 'Foodbank', receiverName: 'vani', receiverMobile: '8882223334', date: '2026-06-26', state: 'Andhra Pradesh', district: 'Tirupati' },
  { id: 22, sponsorName: 'P RAJESH', facilityCenter: 'Annamayya Pure Veg Erumely', noOfCoupons: 2, transactionId: 'Foodbank', receiverName: 'rajesh', receiverMobile: '9008007001', date: '2026-06-24', state: 'Kerala', district: 'Kottayam' },
  { id: 23, sponsorName: 'LAKSHMI DEVI', facilityCenter: 'Annamayya Pure Veg Erumely', noOfCoupons: 1, transactionId: 'Foodbank', receiverName: 'lakshmi', receiverMobile: '8007006002', date: '2026-06-25', state: 'Kerala', district: 'Kottayam' },
  { id: 24, sponsorName: 'S VENKATESWARLU', facilityCenter: 'ANNAMAYYA PUREVEG TIRUPATI 1', noOfCoupons: 3, transactionId: 'Foodbank', receiverName: 'venkat_s', receiverMobile: '7006005003', date: '2026-06-26', state: 'Andhra Pradesh', district: 'Tirupati' },
  { id: 25, sponsorName: 'RAGHAVENDRA', facilityCenter: 'Annamayya Pure Veg Erumely', noOfCoupons: 1, transactionId: 'Foodbank', receiverName: 'raghava', receiverMobile: '9998887774', date: '2026-06-26', state: 'Kerala', district: 'Kottayam' }
];

export default function CouponRedeemedReport() {
  
  const [isLoading, setIsLoading] = useState(false);

  // Filter States
  const [filterDate, setFilterDate] = useState('');
  const [filterSponsor, setFilterSponsor] = useState('test'); // 'test' selected by default to match screenshot
  const [filterPilgrimCenter, setFilterPilgrimCenter] = useState('');
  const [filterState, setFilterState] = useState('');
  const [filterDistrict, setFilterDistrict] = useState('');

  // Table Config States
  const [searchQuery, setSearchQuery] = useState('');
  const [pageSize, setPageSize] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [sortColumn, setSortColumn] = useState(null);
  const [sortDirection, setSortDirection] = useState('asc'); // 'asc' or 'desc'

  // Extract unique options from mock data for filters
  const sponsorsList = useMemo(() => Array.from(new Set(INITIAL_MOCK_DATA.map(item => item.sponsorName))), []);
  const pilgrimCentersList = useMemo(() => Array.from(new Set(INITIAL_MOCK_DATA.map(item => item.facilityCenter))), []);
  const statesList = useMemo(() => Array.from(new Set(INITIAL_MOCK_DATA.map(item => item.state))), []);
  const districtsList = useMemo(() => {
    const filtered = filterState ? INITIAL_MOCK_DATA.filter(item => item.state === filterState) : INITIAL_MOCK_DATA;
    return Array.from(new Set(filtered.map(item => item.district)));
  }, [filterState]);

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 500);
    setCurrentPage(1);
    return () => clearTimeout(timer);
  }, [filterDate, filterSponsor, filterPilgrimCenter, filterState, filterDistrict]);

  const handleResetFilters = () => {
    setFilterDate('');
    setFilterSponsor('');
    setFilterPilgrimCenter('');
    setFilterState('');
    setFilterDistrict('');
    setSearchQuery('');
  };

  const handleSort = (columnName) => {
    if (sortColumn === columnName) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortColumn(columnName);
      setSortDirection('asc');
    }
  };

  const processedData = useMemo(() => {
    let result = [...INITIAL_MOCK_DATA];

    if (filterDate) result = result.filter(item => item.date === filterDate);
    // If 'test' is selected, bypass sponsor filter to show all rows matching mockup screenshot
    if (filterSponsor && filterSponsor !== 'test') {
      result = result.filter(item => item.sponsorName.toLowerCase() === filterSponsor.toLowerCase());
    }
    if (filterPilgrimCenter) result = result.filter(item => item.facilityCenter === filterPilgrimCenter);
    if (filterState) result = result.filter(item => item.state === filterState);
    if (filterDistrict) result = result.filter(item => item.district === filterDistrict);

    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(item => 
        item.sponsorName.toLowerCase().includes(q) ||
        item.facilityCenter.toLowerCase().includes(q) ||
        item.transactionId.toLowerCase().includes(q) ||
        item.receiverName.toLowerCase().includes(q) ||
        item.receiverMobile.toLowerCase().includes(q)
      );
    }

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
  }, [filterDate, filterSponsor, filterPilgrimCenter, filterState, filterDistrict, searchQuery, sortColumn, sortDirection]);

  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    return processedData.slice(startIndex, startIndex + pageSize);
  }, [processedData, currentPage, pageSize]);

  const totalPages = Math.ceil(processedData.length / pageSize) || 1;

  

  return (
   <div className="min-h-full bg-[#FAF0E6] font-sans antialiased text-gray-800 text-[14px]">
  <main className="w-full p-6">
          <div className="w-full space-y-4">
            
            {/* Header Title with Custom Underline */}
            <div>
              <h1 className="text-[31px] font-bold text-[#D35219] leading-tight">
                Shubhayatra Coupon Redeemed Report
              </h1>
              <div className="h-[4px] w-[80px] bg-[#D35219] mt-3 rounded-full"></div>
            </div>

            {/* Consolidated White Card Container */}
            <div className="bg-white rounded-[10px] p-5 shadow-xs border border-gray-100 space-y-6">
              
              {/* Filter Section */}
              <div className="space-y-3">
                {/* Row 1: Date & Sponsor */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Filter by Date */}
                  <div className="space-y-1">
                    <label className="text-[13px] font-semibold text-gray-700 block">
                      Filter by Date
                    </label>
                    <input
                      type="date"
                      value={filterDate}
                      onChange={(e) => setFilterDate(e.target.value)}
                      className="w-full px-3 h-[38px] bg-[#FAF9F6] border border-gray-200 rounded-lg text-gray-700 focus:outline-hidden focus:border-[#D35219] focus:bg-white transition-colors cursor-pointer text-[13px]"
                    />
                  </div>

                  {/* Filter by Sponsor */}
                  <div className="space-y-1">
                    <label className="text-[13px] font-semibold text-gray-700 block">
                      Filter by Sponsor
                    </label>
                    <div className="relative">
                      <select
                        value={filterSponsor}
                        onChange={(e) => setFilterSponsor(e.target.value)}
                        className="w-full appearance-none px-3 h-[38px] bg-[#FAF9F6] border border-gray-200 rounded-lg text-gray-700 focus:outline-hidden focus:border-[#D35219] focus:bg-white transition-colors cursor-pointer text-[13px] pr-10"
                      >
                        <option value="">Select Sponsor</option>
                        {sponsorsList.map((sponsor, index) => (
                          <option key={index} value={sponsor}>{sponsor}</option>
                        ))}
                      </select>
                      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                    </div>
                  </div>
                </div>

                {/* Row 2: Pilgrim Center, State, District */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Pilgrim Center */}
                  <div className="space-y-1">
                    <label className="text-[13px] font-semibold text-gray-700 block">
                      Filter by Date
                    </label>
                    <div className="relative">
                      <select
                        value={filterPilgrimCenter}
                        onChange={(e) => setFilterPilgrimCenter(e.target.value)}
                        className="w-full appearance-none px-3 h-[38px] bg-[#FAF9F6] border border-gray-200 rounded-lg text-gray-700 focus:outline-hidden focus:border-[#D35219] focus:bg-white transition-colors cursor-pointer text-[13px] pr-10"
                      >
                        <option value="">Pilgrim Center</option>
                        {pilgrimCentersList.map((center, index) => (
                          <option key={index} value={center}>{center}</option>
                        ))}
                      </select>
                      <ChevronsUpDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                    </div>
                  </div>

                  {/* Filter by State */}
                  <div className="space-y-1">
                    <label className="text-[13px] font-semibold text-gray-700 block">
                      Filter by State
                    </label>
                    <div className="relative">
                      <select
                        value={filterState}
                        onChange={(e) => setFilterState(e.target.value)}
                        className="w-full appearance-none px-3 h-[38px] bg-[#FAF9F6] border border-gray-200 rounded-lg text-gray-700 focus:outline-hidden focus:border-[#D35219] focus:bg-white transition-colors cursor-pointer text-[13px] pr-10"
                      >
                        <option value="">State</option>
                        {statesList.map((state, index) => (
                          <option key={index} value={state}>{state}</option>
                        ))}
                      </select>
                      <ChevronsUpDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                    </div>
                  </div>

                  {/* Filter by District */}
                  <div className="space-y-1">
                    <label className="text-[13px] font-semibold text-gray-700 block">
                      Filter by District
                    </label>
                    <div className="relative">
                      <select
                        value={filterDistrict}
                        onChange={(e) => setFilterDistrict(e.target.value)}
                        className="w-full appearance-none px-3 h-[38px] bg-[#FAF9F6] border border-gray-200 rounded-lg text-gray-700 focus:outline-hidden focus:border-[#D35219] focus:bg-white transition-colors cursor-pointer text-[13px] pr-10"
                      >
                        <option value="">District</option>
                        {districtsList.map((dist, index) => (
                          <option key={index} value={dist}>{dist}</option>
                        ))}
                      </select>
                      <ChevronsUpDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                    </div>
                  </div>
                </div>

               
              </div>

              {/* Table Action Row */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-2">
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

                {/* Search box */}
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

              {/* Table wrapper containing horizontal scrollbar only */}
              <div className="bg-white rounded-md overflow-hidden border border-gray-500 w-full">
                <div className="overflow-x-auto w-full">
                  <table className="w-full text-left border-collapse table-auto min-w-[950px]">
                    <thead>
                      <tr className="bg-[#FAF0E6]/30 border-b border-gray-400">
                        {[
                          { key: 'id', label: '#', width: 'w-12' },
                          { key: 'sponsorName', label: 'Sponsor Name', width: 'w-[32%]' },
                          { key: 'facilityCenter', label: 'Facility Center', width: 'w-[28%]' },
                          { key: 'noOfCoupons', label: 'No. of Coupons', width: 'w-[10%]' },
                          { key: 'transactionId', label: 'Transaction ID', width: 'w-[12%]' },
                          { key: 'receiverName', label: 'Receiver Name', width: 'w-[12%]' },
                          { key: 'receiverMobile', label: 'Receiver Mobile', width: 'w-[14%]' }
                        ].map((col) => (
                          <th 
                            key={col.key}
                            onClick={() => handleSort(col.key)}
                            className={`py-2 px-3 text-[13px] font-bold text-gray-700 border-r border-gray-200 last:border-r-0 cursor-pointer select-none hover:bg-gray-50/50 transition-colors ${col.width}`}
                          >
                            <div className="flex items-center justify-between gap-1">
                              <span>{col.label}</span>
                              <ChevronsUpDown className="w-3 h-3 text-gray-300 shrink-0" />
                            </div>
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-300">
                      {isLoading ? (
                        <tr>
                          <td colSpan={7} className="py-10 text-center">
                            <div className="inline-flex flex-col items-center justify-center gap-2">
                              <div className="w-6 h-6 rounded-full border-2 border-gray-200 border-t-[#D35219] animate-spin"></div>
                              <span className="text-xs text-gray-500">Loading redemptions...</span>
                            </div>
                          </td>
                        </tr>
                      ) : paginatedData.length === 0 ? (
                        <tr>
                          <td colSpan={7} className="py-12 text-center">
                            <div className="max-w-xs mx-auto flex flex-col items-center justify-center gap-2 px-4">
                              <div className="w-10 h-10 rounded-full bg-[#FAF0E6] flex items-center justify-center text-[#D35219]">
                                <Info className="w-5 h-5" />
                              </div>
                              <h3 className="font-semibold text-gray-800 text-[13.5px]">No Redemptions Found</h3>
                              <p className="text-xs text-gray-500">Try adjusting your filters or search keywords.</p>
                            </div>
                          </td>
                        </tr>
                      ) : (
                        paginatedData.map((row, rowIndex) => (
                          <tr
  key={row.id}
  className={`${
    rowIndex % 2 === 0 ? "bg-[#FAF0E6]" : "bg-white"
  } hover:bg-orange-100`}
>
                            <td className="py-2.5 px-3 text-[13px] text-gray-600 border-r border-gray-200 last:border-r-0 font-medium">
                              {row.id}
                            </td>
                            <td className="py-2.5 px-3 text-[13px] text-gray-800 border-r border-gray-200 last:border-r-0 font-medium group-hover:text-[#D35219] transition-colors break-words">
                              {row.sponsorName}
                            </td>
                            <td className="py-2.5 px-3 text-[13px] text-gray-600 border-r border-gray-200 last:border-r-0 break-words">
                              {row.facilityCenter}
                            </td>
                            <td className="py-2.5 px-3 text-[13px] text-gray-600 border-r border-gray-200 last:border-r-0 font-semibold text-center">
                              {row.noOfCoupons}
                            </td>
                            <td className="py-2.5 px-3 text-[13px] text-gray-600 border-r border-gray-200 last:border-r-0">
                              {row.transactionId}
                            </td>
                            <td className="py-2.5 px-3 text-[13px] text-gray-600 border-r border-gray-200 last:border-r-0">
                              {row.receiverName}
                            </td>
                            <td className="py-2.5 px-3 text-[13px] text-gray-600 border-r border-gray-200 last:border-r-0 font-mono">
                              {row.receiverMobile}
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Table Footer controls */}
              {processedData.length > 0 && (
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-1">
                  
                  {/* Entries Metadata */}
                  <div className="text-[13px] text-gray-600 font-medium">
                    Showing {Math.min((currentPage - 1) * pageSize + 1, processedData.length)} to{' '}
                    {Math.min(currentPage * pageSize, processedData.length)} of {processedData.length} entries
                  </div>

                  {/* Pagination Buttons */}
                  <div className="flex items-center gap-1 self-end sm:self-auto">
                    {/* Previous Button */}
                    <button
                      disabled={currentPage === 1 || isLoading}
                      onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                      className="p-1 bg-white border border-gray-300 rounded-[4px] hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-gray-600"
                      aria-label="Previous page"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>

                    {/* Page Numbers */}
                    {Array.from({ length: totalPages }).map((_, index) => {
                      const pageNum = index + 1;
                      const isActive = currentPage === pageNum;
                      
                      return (
                        <button
                          key={pageNum}
                          onClick={() => setCurrentPage(pageNum)}
                          disabled={isLoading}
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
                      disabled={currentPage === totalPages || isLoading}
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
  
  );
}