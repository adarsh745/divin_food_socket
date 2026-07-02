import React, { useState } from "react";
import { Plus, X, Sparkles } from "lucide-react";
import { Button } from "../../components/Button";
import { DataTable } from "../../components/DataTable";

export const ProgrammeCenter = () => {
  // Mock data of exactly 25 entries to match the design metrics
  const [data, setData] = useState([
    { id: 1, name: "AYYAPPAN'S FOOD", code: "PC10", status: true, availableCoupon: 550, foodbankCoupon: 400, sponsorCoupon: 150 },
    { id: 2, name: "AYYAPPAN'S ", code: "PC10", availableCoupon: 648, foodbankCoupon: 496, sponsorCoupon: 152, status: true },
    { id: 3, name: "DIVINE FOOD ARMY", code: "PC09", status: false, availableCoupon: 34, foodbankCoupon: 30, sponsorCoupon: 4 },
    { id: 4, name: "DIVINE FOOD ", code: "PC09", status: true, availableCoupon: 34, foodbankCoupon: 30, sponsorCoupon: 4 },
    { id: 5, name: "DIVINE FOOD ARMY", code: "PC08", availableCoupon: 2801, foodbankCoupon: 2264, sponsorCoupon: 537, status: true },
    { id: 6, name: "DIVINE FOOD ARMY-TIRUPATI", code: "PC07", availableCoupon: 27, foodbankCoupon: 21, sponsorCoupon: 6, status: true },
    { id: 7, name: "ALV Annadana Prthakam,Tirupati", code: "PC6", availableCoupon: 240, foodbankCoupon: 180, sponsorCoupon: 60, status: true },
    { id: 8, name: "AAD-52 weeks", code: "PC5", availableCoupon: 70, foodbankCoupon: 66, sponsorCoupon: 4, status: true },
    { id: 9, name: "OLD AGE HOMES", code: "PC4", availableCoupon: 15, foodbankCoupon: 14, sponsorCoupon: 1, status: true },
    { id: 10, name: "Orphanage Pilgrimage and needy", code: "PC3", availableCoupon: 185, foodbankCoupon: 144, sponsorCoupon: 41, status: true },
  ]);

  // Form State
  const [showNewModal, setShowNewModal] = useState(false);
  const [deleteProgramme, setDeleteProgramme] = useState(null);
  const [newProgramme, setNewProgramme] = useState({
    name: "",
    code: "",
    availableCoupon: "",
    foodbankCoupon: "",
    sponsorCoupon: "",
    status: true,
  });

  // Action Notification State
  const [notification, setNotification] = useState(null);

  const showNotification = (message, type = "success") => {
    setNotification({ message, type });
    setTimeout(() => {
      setNotification(null);
    }, 4000);
  };

  // Define Columns
  const columns = [
    { key: "id", title: "#", sortable: true },
    { key: "name", title: "Name", sortable: true },
    { key: "code", title: "Code", sortable: true },
    { key: "availableCoupon", title: "Available Coupon", sortable: true },
    { key: "foodbankCoupon", title: "Foodbank Coupon", sortable: true },
    { key: "sponsorCoupon", title: "Sponsor Coupon", sortable: true },
  ];

  // Handler for action item click
  const handleActionClick = (action, row) => {
    if (action === "delete") {
      setDeleteProgramme(row);
    } else if (action === "edit") {
      showNotification(`Edit action triggered for: ${row.name}`, "info");
    } else if (action === "print") {
      showNotification(`Printing pass for: ${row.name}`, "success");
    }
  };

  // Handler for confirmed delete
  const handleConfirmDelete = () => {
    if (deleteProgramme) {
      setData(data.filter((item) => item.id !== deleteProgramme.id));
      showNotification(`Deleted programme: ${deleteProgramme.name}`, "warning");
      setDeleteProgramme(null);
    }
  };

  // Handler for toggle status callback
  const handleToggleStatus = (id, currentStatus) => {
    const item = data.find((d) => d.id === id);
    if (item) {
      showNotification(
        `Status of "${item.name}" changed to ${currentStatus ? "Active" : "Inactive"}`,
        "info"
      );
    }
  };

  // Handler to submit the New Programme form
  const handleCreateProgramme = (e) => {
    e.preventDefault();
    if (!newProgramme.name || !newProgramme.code) {
      showNotification("Please fill in Name and Code", "warning");
      return;
    }

    const newItem = {
      id: data.length > 0 ? Math.max(...data.map((d) => d.id)) + 1 : 1,
      name: newProgramme.name,
      code: newProgramme.code,
      availableCoupon: newProgramme.availableCoupon ? Number(newProgramme.availableCoupon) : undefined,
      foodbankCoupon: newProgramme.foodbankCoupon ? Number(newProgramme.foodbankCoupon) : undefined,
      sponsorCoupon: newProgramme.sponsorCoupon ? Number(newProgramme.sponsorCoupon) : undefined,
      status: newProgramme.status,
    };

    setData([newItem, ...data]);
    setShowNewModal(false);
    setNewProgramme({
      name: "",
      code: "",
      availableCoupon: "",
      foodbankCoupon: "",
      sponsorCoupon: "",
      status: true,
    });
    showNotification(`Successfully created new programme: ${newItem.name}`);
  };

  return (
    <div className="flex-1 px-4 md:px-8 bg-[#FAF0E6] py-6 max-w-7xl mx-auto w-full space-y-4">
      {/* Toast Notification */}
      {notification && (
        <div
          className={`fixed top-4 right-4 z-50 flex items-center gap-2.5 px-4 py-3 rounded-xl border text-sm font-semibold shadow-lg transition-all duration-300 animate-slide-in ${notification.type === "success"
            ? "bg-green-50 border-green-200 text-green-800"
            : notification.type === "warning"
              ? "bg-red-50 border-red-200 text-red-800"
              : "bg-blue-50 border-blue-200 text-blue-800"
            }`}
        >
          <Sparkles className="w-5 h-5 flex-shrink-0" />
          <span>{notification.message}</span>
        </div>
      )}

      {/* Page Header */}
      <div className="flex flex-col text-left ">
        <h1 className="text-[31px] font-bold text-[#D35219] leading-none select-none">
          Programme Centers
        </h1>

        {/* Short, thick orange underline under the heading */}
        <div className="h-[4px] w-24 bg-[#D35219] mt-3 rounded-full" />
      </div>

      {/* Main Container Card */}
      <div className="bg-white rounded-xl shadow-xs border border-gray-100 p-4 md:p-6 space-y-4">
        {/* + New Button Header Align */}
        <div className="flex justify-end">
          <Button
            title="New"
            icon={<Plus className="w-4.5 h-4.5" />}
            // onClick={() => setShowNewModal(true)}
            className="w-full sm:w-auto"
          />
        </div>

        {/* Data Table */}
        <DataTable
          columns={columns}
          headerRowClassName="bg-[#C84B1A]"
          headerCellClassName="text-white border-white/20 hover:bg-white/10 select-none py-4 text-[15px] font-bold"
          data={data}
          onActionClick={handleActionClick}
          onToggleStatus={handleToggleStatus}
        />
      </div>

      {/* New Programme Modal */}
      {showNewModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4">
          <div className="bg-white w-full max-w-md rounded-2xl shadow-xl overflow-hidden border border-gray-100 animate-scale-in">
            {/* Modal Header */}
            <div className="flex justify-between items-center px-6 py-4 border-b border-gray-100 bg-gray-50/50">
              <h3 className="text-lg font-bold text-[#691E0B]">Create Programme Center</h3>
              <button
                onClick={() => setShowNewModal(false)}
                className="p-1.5 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body / Form */}
            <form onSubmit={handleCreateProgramme} className="p-6 space-y-4 text-left">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">
                  Programme Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. AYYAPPAN'S FOOD ARMY"
                  value={newProgramme.name}
                  onChange={(e) => setNewProgramme({ ...newProgramme, name: e.target.value })}
                  className="w-full px-3.5 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#D35219]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">
                  Code *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. PC11"
                  value={newProgramme.code}
                  onChange={(e) => setNewProgramme({ ...newProgramme, code: e.target.value })}
                  className="w-full px-3.5 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#D35219]"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">
                    Available
                  </label>
                  <input
                    type="number"
                    min="0"
                    placeholder="0"
                    value={newProgramme.availableCoupon}
                    onChange={(e) => setNewProgramme({ ...newProgramme, availableCoupon: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#D35219]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">
                    Foodbank
                  </label>
                  <input
                    type="number"
                    min="0"
                    placeholder="0"
                    value={newProgramme.foodbankCoupon}
                    onChange={(e) => setNewProgramme({ ...newProgramme, foodbankCoupon: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#D35219]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">
                    Sponsor
                  </label>
                  <input
                    type="number"
                    min="0"
                    placeholder="0"
                    value={newProgramme.sponsorCoupon}
                    onChange={(e) => setNewProgramme({ ...newProgramme, sponsorCoupon: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#D35219]"
                  />
                </div>
              </div>

              {/* Status Switch */}
              <div className="flex items-center justify-between pt-2">
                <span className="text-sm font-semibold text-gray-700">Initial Status (Active)</span>
                <button
                  type="button"
                  onClick={() => setNewProgramme({ ...newProgramme, status: !newProgramme.status })}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-all duration-300 focus:outline-none cursor-pointer ${newProgramme.status ? "bg-[#D35219]" : "bg-gray-300"
                    }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-300 ${newProgramme.status ? "translate-x-6" : "translate-x-1"
                      }`}
                  />
                </button>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setShowNewModal(false)}
                  className="px-4 py-2 text-sm font-semibold text-gray-500 hover:text-gray-700 hover:bg-gray-50 rounded-xl transition-all cursor-pointer"
                >
                  Cancel
                </button>
                <Button title="Save Programme" variant="primary" />
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteProgramme && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4">
          <div className="bg-white w-full max-w-md rounded-2xl shadow-xl overflow-hidden border border-gray-100 animate-scale-in">
            {/* Modal Header */}
            <div className="flex justify-between items-center px-6 py-4 border-b border-gray-100 bg-gray-50/50">
              <h3 className="text-lg font-bold text-[#691E0B]">Delete Programme Center</h3>
              <button
                onClick={() => setDeleteProgramme(null)}
                className="p-1.5 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 text-left">
              <p className="text-sm text-gray-600">
                Are you sure you want to delete the programme center{" "}
                <strong className="text-gray-800">{deleteProgramme.name}</strong>?
                This action cannot be undone.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end gap-3 px-6 py-4 border-t border-gray-100 bg-gray-50/50">
              <button
                type="button"
                onClick={() => setDeleteProgramme(null)}
                className="px-4 py-2 text-sm font-semibold text-gray-500 hover:text-gray-700 hover:bg-gray-50 rounded-xl transition-all cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmDelete}
                className="px-4 py-2 text-sm font-semibold text-white bg-red-600 hover:bg-red-700 rounded-xl shadow-xs transition-all cursor-pointer"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProgrammeCenter;
