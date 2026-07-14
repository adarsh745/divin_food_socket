import React, { useState, useEffect, useRef } from "react";
import { ChevronDown, MoreVertical, Search, ChevronLeft, ChevronRight, ArrowUpDown } from "lucide-react";

export const DataTable = ({
  columns,
  data,
  showSearch = true,
  showPagination = true,
  showToggle = true,
  showActions = true,
  onToggleStatus,
  onActionClick,
  headerRowClassName = "bg-gray-50/50",
  headerCellClassName = "text-gray-500 border-gray-200 hover:bg-gray-100/50",
  rowBgEvenClass = "bg-white",
  rowBgOddClass = "bg-[#FDEBD0]",
  searchPlaceholder = "Search",
  renderMobileCard,
  cellClassName = "px-6 py-4",
  showEntriesDropdown = true,
  borderClassName = "border border-gray-100 shadow-xs rounded-xl bg-white overflow-hidden",
  tableContainerBorderClassName = "border border-gray-200 rounded-xl mx-5 mb-5",
  cellBorderClassName = "border-r border-b border-gray-200 last:border-r-0",
  headerCellBorderClassName = "border-r border-b last:border-r-0",
}) => {
  // Local states
  const [tableData, setTableData] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [entriesPerPage, setEntriesPerPage] = useState(5);
  const [currentPage, setCurrentPage] = useState(1);
  const [sortColumn, setSortColumn] = useState("");
  const [sortDirection, setSortDirection] = useState("asc");
  const [openActionIndex, setOpenActionIndex] = useState(null);

  const actionDropdownRef = useRef(null);

  // Sync data with prop
  useEffect(() => {
    setTableData(data);
  }, [data]);

  // Handle outside clicks to close actions dropdown
  useEffect(() => {
    const handleOutsideClick = (e) => {
      // If clicking the toggle button itself, let the button's onClick handle it
      if (e.target.closest('[data-action-toggle="true"]')) {
        return;
      }
      if (actionDropdownRef.current && !actionDropdownRef.current.contains(e.target)) {
        setOpenActionIndex(null);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  // Sorting logic
  const handleSort = (columnKey) => {
    if (sortColumn === columnKey) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortColumn(columnKey);
      setSortDirection("asc");
    }
  };

  // Status toggle handler
  const handleToggle = (rowIndex, rowId, currentStatus) => {
    const updated = [...tableData];
    updated[rowIndex] = { ...updated[rowIndex], status: !currentStatus };
    setTableData(updated);
    if (onToggleStatus) {
      onToggleStatus(rowId, !currentStatus);
    }
  };

  // Filtered data
  const filteredData = tableData.filter((row) => {
    if (!searchQuery) return true;
    const query = searchQuery.toLowerCase();

    // Search in columns defined in columns configuration
    return columns.some((col) => {
      // Don't search action/index or blank columns
      if (col.key === "actions" || col.key === "id" || col.key === "#") return false;
      const val = row[col.key];
      if (val === null || val === undefined) return false;
      return String(val).toLowerCase().includes(query);
    });
  });

  // Sorted data
  const sortedData = [...filteredData].sort((a, b) => {
    if (!sortColumn) return 0;
    const valA = a[sortColumn];
    const valB = b[sortColumn];

    if (valA === undefined || valA === null) return 1;
    if (valB === undefined || valB === null) return -1;

    let compare = 0;
    if (typeof valA === "number" && typeof valB === "number") {
      compare = valA - valB;
    } else {
      compare = String(valA).localeCompare(String(valB));
    }

    return sortDirection === "asc" ? compare : -compare;
  });

  // Pagination calculation
  const totalEntries = sortedData.length;
  const totalPages = Math.ceil(totalEntries / entriesPerPage) || 1;
  const indexOfLastRow = currentPage * entriesPerPage;
  const indexOfFirstRow = indexOfLastRow - entriesPerPage;
  const currentRows = sortedData.slice(indexOfFirstRow, indexOfLastRow);

  // Adjust page number if filtered result size changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, entriesPerPage]);

  return (
    <div className={`w-full ${borderClassName}`}>
      {/* Top Filter and Search Controls */}
      {(showEntriesDropdown || showSearch) && (
        <div className="p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-gray-50">
          {showEntriesDropdown && (
            <div className="flex items-center gap-2">
              <span className="text-base font-semibold text-[#D35219]">Show</span>
              <div className="relative inline-block">
                <select
                  value={entriesPerPage}
                  onChange={(e) => setEntriesPerPage(Number(e.target.value))}
                  className="appearance-none bg-white border border-gray-200 rounded-lg px-3 py-1.5 pr-8 text-sm font-medium text-gray-700 focus:outline-none focus:border-[#D35219] cursor-pointer"
                >
                  <option value={5}>5</option>
                  <option value={10}>10</option>
                  <option value={25}>25</option>
                  <option value={50}>50</option>
                  <option value={100}>100</option>
                </select>
                <ChevronDown className="absolute right-2 top-2.5 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>
              <span className="text-base font-semibold text-[#D35219]">entries</span>
            </div>
          )}

          {showSearch && (
            <div className="relative w-full md:w-64">
              <input
                type="text"
                placeholder={searchPlaceholder}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-3 pr-10 py-1.5 border border-gray-200 rounded-lg text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#D35219]"
              />
              <Search className="absolute right-3 top-2.5 w-4.5 h-4.5 text-gray-400" />
            </div>
          )}
        </div>
      )}

      {/* Desktop/Tablet View - Full HTML Table */}
      <div className={`hidden md:block overflow-x-auto ${tableContainerBorderClassName}`}>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className={headerRowClassName}>
              {columns.map((column) => (
                <th
                  key={column.key}
                  onClick={() => column.sortable !== false && handleSort(column.key)}
                  className={`text-sm font-semibold select-none ${headerCellClassName} ${column.sortable !== false ? "cursor-pointer" : ""} ${cellClassName} ${headerCellBorderClassName}`}
                >
                  <div className={`flex items-center gap-1.5 ${column.align === "center" ? "justify-center" : column.align === "right" ? "justify-end" : "justify-start"}`}>
                    <span>{column.title}</span>
                    {column.sortable !== false && (
                      <ArrowUpDown className="w-3.5 h-3.5 text-gray-400" />
                    )}
                  </div>
                </th>
              ))}
              {showToggle && (
                <th className={`text-sm font-semibold select-none ${headerCellClassName} ${cellClassName} ${headerCellBorderClassName}`}>
                  Status
                </th>
              )}
              {showActions && (
                <th className={`text-sm font-semibold select-none ${headerCellClassName} ${cellClassName} ${headerCellBorderClassName}`}>
                  Actions
                </th>
              )}
            </tr>
          </thead>
          <tbody>
            {currentRows.length > 0 ? (
              currentRows.map((row, index) => {
                const globalIndex = indexOfFirstRow + index;
                const isEven = globalIndex % 2 === 0;
                return (
                  <tr
                    key={row.id || globalIndex}
                    className={`transition-colors duration-200 ${isEven ? rowBgEvenClass : rowBgOddClass
                      }`}
                  >
                    {columns.map((column, colIdx) => {
                      let content = "";
                      if (column.render) {
                        content = column.render(row[column.key], row, globalIndex);
                      } else if (column.key === "id" || column.key === "index" || column.key === "#") {
                        content = globalIndex + 1;
                      } else {
                        content = row[column.key] ?? "";
                      }

                      const alignment =
                        column.align === "center"
                          ? "text-center"
                          : column.align === "right"
                            ? "text-right"
                            : "text-left";

                      return (
                        <td
                          key={column.key || colIdx}
                          className={`text-sm font-medium ${alignment} ${cellClassName} ${cellBorderClassName}`}
                        >
                          {content}
                        </td>
                      );
                    })}

                    {/* Status (For backward compatibility) */}
                    {showToggle && (
                      <td className={`${cellClassName} ${cellBorderClassName}`}>
                        <button
                          onClick={() => handleToggle(globalIndex, row.id, row.status)}
                          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-all duration-300 focus:outline-none cursor-pointer ${row.status ? "bg-[#D35219]" : "bg-gray-300"
                            }`}
                        >
                          <span
                            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-300 ${row.status ? "translate-x-6" : "translate-x-1"
                              }`}
                          />
                        </button>
                      </td>
                    )}

                    {/* Actions (For backward compatibility) */}
                    {showActions && (
                      <td className={`relative ${cellClassName} ${cellBorderClassName}`}>
                        <button
                          data-action-toggle="true"
                          onClick={() => setOpenActionIndex(openActionIndex === globalIndex ? null : globalIndex)}
                          className="p-1 text-gray-400 hover:text-[#D35219] rounded-lg hover:bg-gray-50 cursor-pointer"
                        >
                          <MoreVertical className="w-5 h-5" />
                        </button>

                        {/* Dropdown Menu */}
                        {openActionIndex === globalIndex && (
                          <div
                            ref={actionDropdownRef}
                            className="absolute right-6 top-12 z-20 w-36 bg-white rounded-xl shadow-lg border border-gray-100 py-1.5 text-sm"
                          >
                            <button
                              onClick={() => {
                                setOpenActionIndex(null);
                                onActionClick?.("edit", row);
                              }}
                              className="w-full text-left px-4 py-2 hover:bg-[#FDEBD0] hover:text-[#D35219] text-gray-700 transition-colors"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => {
                                setOpenActionIndex(null);
                                onActionClick?.("print", row);
                              }}
                              className="w-full text-left px-4 py-2 hover:bg-[#FDEBD0] hover:text-[#D35219] text-gray-700 transition-colors"
                            >
                              Print Pass
                            </button>
                            <button
                              onClick={() => {
                                setOpenActionIndex(null);
                                onActionClick?.("delete", row);
                              }}
                              className="w-full text-left px-4 py-2 hover:bg-[#FDEBD0] hover:text-[#D35219] text-red-600 transition-colors"
                            >
                              Delete
                            </button>
                          </div>
                        )}
                      </td>
                    )}
                  </tr>
                );
              })
            ) : (
              <tr>
                <td
                  colSpan={columns.length + (showToggle ? 1 : 0) + (showActions ? 1 : 0)}
                  className="px-6 py-8 text-center text-sm text-gray-500 font-medium"
                >
                  No records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Mobile Card-Based View */}
      <div className="block md:hidden p-4 space-y-4">
        {currentRows.length > 0 ? (
          currentRows.map((row, index) => {
            const globalIndex = indexOfFirstRow + index;

            // Custom Mobile Card renderer support
            if (renderMobileCard) {
              return <React.Fragment key={row.id || globalIndex}>{renderMobileCard(row, globalIndex)}</React.Fragment>;
            }

            return (
              <div
                key={row.id || globalIndex}
                className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 space-y-3.5 relative text-left"
              >
                {/* Top Info & Action Button */}
                <div className="flex justify-between items-start gap-4">
                  <div className="space-y-1">
                    <span className="inline-block text-[11px] font-bold text-[#D35219] bg-[#FDEBD0]/50 px-2 py-0.5 rounded-md">
                      #{globalIndex + 1}
                    </span>
                    {row.name && (
                      <h3 className="text-base font-bold text-[#691E0B] leading-tight">
                        {row.name}
                      </h3>
                    )}
                  </div>

                  {showActions && (
                    <div className="relative">
                      <button
                        data-action-toggle="true"
                        onClick={() => setOpenActionIndex(openActionIndex === globalIndex ? null : globalIndex)}
                        className="p-1.5 text-gray-400 hover:text-[#D35219] rounded-lg hover:bg-gray-50"
                      >
                        <MoreVertical className="w-5 h-5" />
                      </button>

                      {/* Mobile Action Dropdown */}
                      {openActionIndex === globalIndex && (
                        <div
                          ref={actionDropdownRef}
                          className="absolute right-0 top-9 z-20 w-36 bg-white rounded-xl shadow-lg border border-gray-100 py-1.5 text-sm"
                        >
                          <button
                            onClick={() => {
                              setOpenActionIndex(null);
                              onActionClick?.("edit", row);
                            }}
                            className="w-full text-left px-4 py-2 hover:bg-[#FDEBD0] hover:text-[#D35219] text-gray-700 transition-colors"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => {
                              setOpenActionIndex(null);
                              onActionClick?.("print", row);
                            }}
                            className="w-full text-left px-4 py-2 hover:bg-[#FDEBD0] hover:text-[#D35219] text-gray-700 transition-colors"
                          >
                            Print Pass
                          </button>
                          <button
                            onClick={() => {
                              setOpenActionIndex(null);
                              onActionClick?.("delete", row);
                            }}
                            className="w-full text-left px-4 py-2 hover:bg-[#FDEBD0] hover:text-[#D35219] text-red-600 transition-colors"
                          >
                            Delete
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Content Info List */}
                <div className="space-y-1.5 border-t border-gray-50 pt-2.5">
                  {columns.map((col) => {
                    if (col.key === "id" || col.key === "index" || col.key === "#") return null;
                    return (
                      <div key={col.key} className="grid grid-cols-[125px_1fr] gap-2 items-start text-sm py-0.5">
                        <span className="text-gray-400 font-medium">{col.title}</span>
                        <span className="text-gray-800 font-semibold text-left break-words">
                          {col.render ? col.render(row[col.key], row, globalIndex) : (row[col.key] ?? "-")}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Status Toggle Area */}
                {showToggle && (
                  <div className="flex justify-between items-center border-t border-gray-50 pt-2.5">
                    <span className="text-xs font-semibold text-gray-500">Status</span>
                    <button
                      onClick={() => handleToggle(globalIndex, row.id, row.status)}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-all duration-300 focus:outline-none cursor-pointer ${row.status ? "bg-[#D35219]" : "bg-gray-300"
                        }`}
                    >
                      <span
                        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-300 ${row.status ? "translate-x-6" : "translate-x-1"
                          }`}
                      />
                    </button>
                  </div>
                )}
              </div>
            );
          })
        ) : (
          <div className="text-center py-8 text-sm text-gray-500 font-medium bg-white rounded-xl border border-gray-100 p-4">
            No records found.
          </div>
        )}
      </div>

      {/* Pagination Footer */}
      {showPagination && (
        <div className="p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-t border-gray-50 bg-gray-50/20">
          <p className="text-sm font-semibold text-gray-500 text-center sm:text-left">
            Showing {totalEntries > 0 ? indexOfFirstRow + 1 : 0} to{" "}
            {indexOfLastRow > totalEntries ? totalEntries : indexOfLastRow} of {totalEntries} entries
          </p>

          <div className="flex items-center justify-center gap-1.5">
            {/* Previous page */}
            <button
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className={`p-1.5 rounded-lg border border-[#FDEBD0] bg-[#FDEBD0]/30 text-[#D35219] transition-all duration-200 cursor-pointer ${currentPage === 1 ? "opacity-40 cursor-not-allowed" : "hover:bg-[#D35219] hover:text-white"
                }`}
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            {/* Page number button */}
            <button
              disabled
              className="w-8 h-8 flex items-center justify-center text-sm font-semibold rounded-lg border bg-[#D35219] text-white border-[#D35219]"
            >
              {currentPage}
            </button>

            {/* Next page */}
            <button
              onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              className={`p-1.5 rounded-lg border border-[#FDEBD0] bg-[#FDEBD0]/30 text-[#D35219] transition-all duration-200 cursor-pointer ${currentPage === totalPages ? "opacity-40 cursor-not-allowed" : "hover:bg-[#D35219] hover:text-white"
                }`}
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
