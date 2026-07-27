import React, { useState, useEffect, useCallback, useMemo, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { CouponTransferContext } from "../../context/CouponTransferContext";
import { 
  Search, 
  ChevronDown, 
  ArrowRightLeft, 
  CheckCircle, 
  XCircle,
  AlertCircle,
  X,
  Sparkles,
  Plus,
  Trash2,
  User,
  MapPin,
  Phone,
  FileText
} from "lucide-react";
import { Button } from "../../components/Button";
import { 
  getTransferTypes, 
  searchBeneficiaries, 
  addBeneficiary, 
  getTransferSummary,
  deleteBeneficiary,
  getFacilityCenters,
  transferCoupons
} from "../../services/couponTransferService";

export default function CouponTransfer() {
  const { pendingTransferCoupons, setPendingTransferCoupons } = useContext(CouponTransferContext);
  const navigate = useNavigate();
  // Page states
  const [selectedCoupons, setSelectedCoupons] = useState([]);
  const [transferTypes, setTransferTypes] = useState([]);
  const [selectedTransferType, setSelectedTransferType] = useState("");
  const [beneficiaries, setBeneficiaries] = useState([]);
  const [selectedBeneficiary, setSelectedBeneficiary] = useState(null);
  const [facilityCenters, setFacilityCenters] = useState([]);
  const [selectedFacilityCenter, setSelectedFacilityCenter] = useState(null);
  const [searchFacility, setSearchFacility] = useState("");
  const [isTransferring, setIsTransferring] = useState(false);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState(null);

  // Beneficiary Search state
  const [searchFilters, setSearchFilters] = useState({
    name: "",
    beneficiaryId: "",
    phoneNumber: ""
  });
  const [beneficiaryLoading, setBeneficiaryLoading] = useState(false);

  // Modal / Drawer state
  const [modalOpen, setModalOpen] = useState(false);
  const [formValues, setFormValues] = useState({
    beneficiaryName: "",
    phoneNumber: "",
    beneficiaryId: "",
    address: "",
    moreDetails: ""
  });
  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Notification Toast state
  const [notification, setNotification] = useState(null);

  const showNotification = (message, type = "success") => {
    setNotification({ message, type });
    setTimeout(() => {
      setNotification(null);
    }, 4000);
  };

  // Wrapped API Methods inside useCallback to avoid unnecessary re-renders
  const fetchInitialData = useCallback(async () => {
    setLoading(true);
    setErrors(null);
    try {
      const [typesRes, summaryRes, facilitiesRes] = await Promise.all([
        getTransferTypes(),
        getTransferSummary([], "", ""),
        getFacilityCenters()
      ]);
      setFacilityCenters(facilitiesRes || []);
      
      const mappedCoupons = pendingTransferCoupons.map(c => {
        let formattedDate = c.expiryDate;
        if (formattedDate && !isNaN(new Date(formattedDate).getTime())) {
          const d = new Date(formattedDate);
          const day = String(d.getDate()).padStart(2, "0");
          const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
          const month = months[d.getMonth()];
          const year = String(d.getFullYear()).slice(-2);
          formattedDate = `${day} ${month} ${year}`;
        }
        
        return {
          couponId: c.full_id || c.id,
          couponType: c.type,
          expiryDate: formattedDate || "N/A",
          status: c.status
        };
      });
      setSelectedCoupons(mappedCoupons);
      setTransferTypes(typesRes);
      if (typesRes && typesRes.length > 0) {
        setSelectedTransferType(typesRes[0]);
      }
      setSummary(summaryRes);
    } catch (err) {
      setErrors("Failed to load initial data. Please try again later.");
      showNotification("Error loading page data.", "warning");
    } finally {
      setLoading(false);
    }
  }, [pendingTransferCoupons]);

  const fetchBeneficiaries = useCallback(async (filters = {}) => {
    setBeneficiaryLoading(true);
    try {
      const list = await searchBeneficiaries(filters);
      setBeneficiaries(list);
    } catch (err) {
      showNotification("Error searching beneficiaries.", "warning");
    } finally {
      setBeneficiaryLoading(false);
    }
  }, []);

  const submitNewBeneficiary = useCallback(async (payload) => {
    return await addBeneficiary(payload);
  }, []);

  const handleDeleteBeneficiary = useCallback(async (beneficiaryId) => {
    try {
      const res = await deleteBeneficiary(beneficiaryId);
      if (res.success) {
        showNotification(res.message || "Beneficiary deleted successfully!", "success");
        if (selectedBeneficiary && selectedBeneficiary.beneficiaryId === beneficiaryId) {
          setSelectedBeneficiary(null);
        }
        await fetchBeneficiaries(searchFilters);
      } else {
        showNotification(res.message || "Failed to delete beneficiary.", "warning");
      }
    } catch (err) {
      showNotification("Error deleting beneficiary.", "warning");
    }
  }, [selectedBeneficiary, fetchBeneficiaries, searchFilters]);

  // On page load, fetch initial data and search all beneficiaries
  useEffect(() => {
    fetchInitialData();
    fetchBeneficiaries();
  }, [fetchInitialData, fetchBeneficiaries]);

  // Default select Rahul Sharma as the beneficiary on initial list load
  useEffect(() => {
    if (beneficiaries.length > 0 && !selectedBeneficiary) {
      const defaultBen = beneficiaries.find(b => b.beneficiaryName === "Rahul Sharma") || beneficiaries[0];
      setSelectedBeneficiary(defaultBen);
    }
  }, [beneficiaries, selectedBeneficiary]);

  // Handle local removing of coupon (frontend only)
  const handleRemoveCoupon = (couponId) => {
    setSelectedCoupons((prev) => prev.filter((c) => c.couponId !== couponId));
    setPendingTransferCoupons((prev) => prev.filter(c => (c.full_id || c.id) !== couponId));
    showNotification(`Coupon ${couponId} removed from selection.`, "info");
  };

  // Search actions
  const handleSearchClick = (e) => {
    if (e) e.preventDefault();
    fetchBeneficiaries(searchFilters);
  };

  const handleClearFilters = () => {
    const cleared = { name: "", beneficiaryId: "", phoneNumber: "" };
    setSearchFilters(cleared);
    fetchBeneficiaries(cleared);
    showNotification("Filters cleared.", "info");
  };

  // Add Beneficiary Modal submit
  const handleModalSubmit = async (e) => {
    if (e) e.preventDefault();
    
    // Validate required fields and phone number
    const errs = {};
    if (!formValues.beneficiaryName.trim()) {
      errs.beneficiaryName = "Name is required";
    }
    if (formValues.phoneNumber.trim() && !/^\d{10}$/.test(formValues.phoneNumber.trim())) {
      errs.phoneNumber = "Phone number must be a valid 10-digit number";
    }
    if (!formValues.address.trim()) {
      errs.address = "Address is required";
    }

    if (Object.keys(errs).length > 0) {
      setFormErrors(errs);
      return;
    }

    setFormErrors({});
    setIsSubmitting(true);

    try {
      const res = await submitNewBeneficiary(formValues);
      if (res.success) {
        showNotification(res.message || "Beneficiary added successfully!", "success");
        setModalOpen(false);
        // Reset form values
        setFormValues({
          beneficiaryName: "",
          phoneNumber: "",
          beneficiaryId: "",
          address: "",
          moreDetails: ""
        });
        // Refresh beneficiary list
        await fetchBeneficiaries(searchFilters);
        // Automatically select the newly created beneficiary
        if (res.data) {
          setSelectedBeneficiary(res.data);
        }
      } else {
        showNotification(res.message || "Failed to add beneficiary.", "warning");
      }
    } catch (err) {
      showNotification("Error saving beneficiary.", "warning");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Final confirmation action
  const handleConfirmTransfer = async () => {
    if (selectedCoupons.length === 0) {
      showNotification("Please select at least one coupon.", "warning");
      return;
    }
    if (selectedTransferType !== "Transfer to Facility Center") {
      showNotification("Only Facility Center transfer is currently supported.", "warning");
      return;
    }
    if (!selectedFacilityCenter) {
      showNotification("Please select a Facility Center.", "warning");
      return;
    }

    setIsTransferring(true);
    setErrors(null);
    try {
      const payload = {
        coupon_ids: selectedCoupons.map(c => c.couponId),
        facility_center_id: selectedFacilityCenter.id
      };
      await transferCoupons(payload);
      
      showNotification("Transfer successful!", "success");
      setPendingTransferCoupons([]); // Clear context to remove from My Coupons
      setSelectedCoupons([]); // Clear UI immediately
      
      setTimeout(() => {
        navigate("/my-coupons");
      }, 1500);

    } catch (err) {
      const msg = err.response?.data?.detail || "Transfer failed. Please try again.";
      showNotification(msg, "warning");
      setErrors(msg);
    } finally {
      setIsTransferring(false);
    }
  };

  // Memoized values for summary and disable logic
  const totalSelectedCouponsCount = useMemo(() => selectedCoupons.length, [selectedCoupons]);

  const totalBeneficiariesFound = useMemo(() => beneficiaries.length, [beneficiaries]);

  const currentlySelectedBeneficiaryName = useMemo(() => {
    return selectedBeneficiary ? selectedBeneficiary.beneficiaryName : "None Selected";
  }, [selectedBeneficiary]);

  const selectedCouponIdsString = useMemo(() => {
    return selectedCoupons.length > 0
      ? selectedCoupons.map((c) => c.couponId).join(", ")
      : "None";
  }, [selectedCoupons]);

  // Derived summary values
  const derivedSummary = useMemo(() => {
    let recipientName = "Not Selected";
    let programmeCenter = "Not Selected";

    if (selectedTransferType === "Transfer to Beneficiary") {
      recipientName = selectedBeneficiary ? selectedBeneficiary.beneficiaryName : "Not Selected";
      programmeCenter = selectedBeneficiary && selectedBeneficiary.beneficiaryName === "Rahul Sharma" ? "Hope Nagar Programme center" : (summary ? summary.programmeCenter : "Tirupati Pilgrim Center");
    } else if (selectedTransferType === "Transfer to Facility Center") {
      recipientName = selectedFacilityCenter ? selectedFacilityCenter.facility_center_name : "Not Selected";
      programmeCenter = selectedFacilityCenter ? selectedFacilityCenter.facility_center_name : (summary ? summary.programmeCenter : "Tirupati Pilgrim Center");
    }

    return {
      totalSelectedCoupons: totalSelectedCouponsCount,
      transferType: selectedTransferType === "Transfer to Beneficiary" ? "Beneficiary" : "Facility Center",
      recipientName,
      transferDate: new Date().toLocaleDateString('en-US', { day: '2-digit', month: 'short', year: 'numeric' }),
      beneficiaryId: selectedBeneficiary ? selectedBeneficiary.beneficiaryId : "Not Selected",
      selectedCouponIds: selectedCouponIdsString,
      programmeCenter,
      status: summary ? summary.status : "Pending Transfer"
    };
  }, [totalSelectedCouponsCount, selectedTransferType, selectedBeneficiary, selectedFacilityCenter, selectedCouponIdsString, summary]);

  // Disabled state for Transfer button
  const isTransferDisabled = useMemo(() => {
    return totalSelectedCouponsCount === 0 || !selectedBeneficiary || loading;
  }, [totalSelectedCouponsCount, selectedBeneficiary, loading]);

  // Disabled state for Modal submit button
  const isModalSubmitDisabled = useMemo(() => {
    return (
      !formValues.beneficiaryName.trim() ||
      !formValues.address.trim() ||
      isSubmitting
    );
  }, [formValues, isSubmitting]);

  return (
    <div className="flex-1 px-4 md:px-5 bg-[#F8F3F0] py-4 max-w-7xl mx-auto w-full space-y-4">
      {/* Toast Notification */}
      {notification && (
        <div
          className={`fixed top-4 right-4 z-[9999] flex items-center gap-2.5 px-4 py-3 rounded-xl border text-sm font-semibold shadow-lg transition-all duration-300 animate-slide-in ${
            notification.type === "success"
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

      {/* Breadcrumb & Header Row */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 pt-2 text-left">
        <div className="w-fit">
          <h1 className="text-[31px] font-bold text-[#D35219] leading-none select-none kpi-title-header-320">
            Coupon Transfer
          </h1>
          <div className="h-[4px] w-full bg-[#D35219] mt-3 rounded-full" />
        </div>
      </div>

      {errors && (
        <div className="p-4 bg-red-50 border border-red-200 text-red-800 rounded-2xl text-sm font-semibold flex items-center gap-3 text-left">
          <AlertCircle size={20} className="flex-shrink-0" />
          <span>{errors}</span>
        </div>
      )}

      {/* Stacked layout for pages */}
      <div className="space-y-4">
        
        {/* Section 1: Selected Coupons */}
        <div className="bg-white rounded-2xl p-5 shadow-md space-y-4 text-left kpi-panel-320">
          <div className="border-b border-gray-100 pb-3">
            <h3 className="text-lg font-bold text-gray-800">Selected Coupons</h3>
          </div>
          
          <div className="bg-white rounded-xl overflow-hidden border border-gray-200 w-full shadow-xs">
            <div className="overflow-x-auto w-full">
              <table className="w-full text-left border-collapse table-auto min-w-[600px]">
                <thead>
                  <tr className="bg-[#D35219] border-b border-[#EBEBEB]">
                    <th className="py-3 px-4 text-[13.5px] font-bold text-white w-[25%]">Coupon ID</th>
                    <th className="py-3 px-4 text-[13.5px] font-bold text-white w-[25%]">Coupon Type</th>
                    <th className="py-3 px-4 text-[13.5px] font-bold text-white w-[20%]">Expiry Date</th>
                    <th className="py-3 px-4 text-[13.5px] font-bold text-white w-[15%]">Status</th>
                    <th className="py-3 px-4 text-[13.5px] font-bold text-white text-center w-[15%]">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EBEBEB]">
                  {loading ? (
                    <tr>
                      <td colSpan={5} className="py-12 text-center">
                        <div className="flex flex-col items-center justify-center gap-2">
                          <div className="w-8 h-8 border-4 border-[#D35219] border-t-transparent rounded-full animate-spin"></div>
                          <span className="text-xs text-gray-500 font-semibold mt-2">Loading coupons...</span>
                        </div>
                      </td>
                    </tr>
                  ) : selectedCoupons.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="py-12 text-center text-gray-400 font-bold text-sm">
                        No Coupons Selected
                      </td>
                    </tr>
                  ) : (
                    selectedCoupons.map((coupon) => (
                      <tr key={coupon.couponId} className="hover:bg-gray-50/50 transition-colors">
                        <td className="py-3.5 px-4 text-[13.5px] font-bold text-gray-800">{coupon.couponId}</td>
                        <td className="py-3.5 px-4 text-[13px] text-gray-600 font-medium">{coupon.couponType}</td>
                        <td className="py-3.5 px-4 text-[13px] text-gray-500 font-medium">{coupon.expiryDate}</td>
                        <td className="py-3.5 px-4">
                          <span className="px-2.5 py-0.5 text-xs font-semibold rounded-full bg-green-50 border border-green-200 text-green-700">
                            {coupon.status}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-center">
                          <button
                            type="button"
                            onClick={() => handleRemoveCoupon(coupon.couponId)}
                            className="text-red-500 hover:text-red-700 font-bold text-xs flex items-center justify-center gap-1 mx-auto cursor-pointer"
                          >
                            <Trash2 size={14} />
                            <span>Remove</span>
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Section 2: Transfer Type */}
        <div className="bg-white rounded-2xl p-5 shadow-md space-y-4 text-left kpi-panel-320">
          <div className="border-b border-gray-100 pb-3">
            <h3 className="text-lg font-bold text-gray-800">Transfer Type</h3>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {transferTypes.map((type) => (
              <label
                key={type}
                className={`flex items-center justify-between p-4 max-[440px]:p-3 rounded-xl max-[440px]:rounded-lg border-2 cursor-pointer transition-all duration-300 ${
                  selectedTransferType === type 
                    ? "border-[#D35219] bg-[#F8F3F0]/30 text-[#D35219] font-bold" 
                    : "border-gray-200 hover:border-gray-300 text-gray-700 font-medium"
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="transferType"
                    value={type}
                    checked={selectedTransferType === type}
                    onChange={() => setSelectedTransferType(type)}
                    className="w-4 h-4 text-[#D35219] focus:ring-[#D35219] border-gray-300 cursor-pointer"
                  />
                  <span className="text-[13.5px]">{type}</span>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Section 3: Beneficiary Search and Scrollable Cards */}
        {selectedTransferType === "Transfer to Beneficiary" && (
          <div className="bg-white rounded-2xl p-5 shadow-md space-y-6 text-left kpi-panel-320">
            <div className="flex flex-row items-center justify-between gap-2 border-b border-gray-100 pb-3">
            <h3 className="text-lg font-bold text-gray-800 max-[440px]:text-sm">Beneficiary Information</h3>
            <Button
              title="Add Beneficiary"
              icon={<Plus size={16} className="max-[440px]:w-3.5 max-[440px]:h-3.5" />}
              onClick={() => setModalOpen(true)}
              variant="primary"
              className="text-xs py-1.5 px-4 font-semibold flex-shrink-0 max-[440px]:px-2 max-[440px]:py-1 max-[440px]:text-[10px]"
            />
          </div>

          {/* Filters Form */}
          <form onSubmit={handleSearchClick} className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <label className="block text-[13px] font-bold text-gray-500">Search by Name</label>
                <input
                  type="text"
                  value={searchFilters.name}
                  onChange={(e) => setSearchFilters({ ...searchFilters, name: e.target.value })}
                  placeholder="e.g. Anilkumar"
                  className="w-full bg-white border border-gray-300 rounded-xl px-3 py-2 text-[13.5px] focus:outline-none focus:border-[#D35219] h-[38px] box-border max-[440px]:rounded-lg max-[440px]:h-[36px] max-[440px]:text-[12.5px]"
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-[13px] font-bold text-gray-500">Beneficiary ID</label>
                <input
                  type="text"
                  value={searchFilters.beneficiaryId}
                  onChange={(e) => setSearchFilters({ ...searchFilters, beneficiaryId: e.target.value })}
                  placeholder="e.g. BEN-001"
                  className="w-full bg-white border border-gray-300 rounded-xl px-3 py-2 text-[13.5px] focus:outline-none focus:border-[#D35219] h-[38px] box-border max-[440px]:rounded-lg max-[440px]:h-[36px] max-[440px]:text-[12.5px]"
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-[13px] font-bold text-gray-500">Phone Number</label>
                <input
                  type="text"
                  value={searchFilters.phoneNumber}
                  onChange={(e) => setSearchFilters({ ...searchFilters, phoneNumber: e.target.value })}
                  placeholder="e.g. 9876543210"
                  className="w-full bg-white border border-gray-300 rounded-xl px-3 py-2 text-[13.5px] focus:outline-none focus:border-[#D35219] h-[38px] box-border max-[440px]:rounded-lg max-[440px]:h-[36px] max-[440px]:text-[12.5px]"
                />
              </div>
            </div>

            <div className="flex gap-2 kpi-buttons-row-320">
              <Button
                title="Search"
                onClick={handleSearchClick}
                variant="primary"
                className="text-[13px] py-1.5 px-5 font-bold"
              />
              <Button
                title="Clear"
                onClick={handleClearFilters}
                variant="outline"
                className="text-[13px] py-1.5 px-5 font-bold kpi-reset-button-320"
              />
            </div>
          </form>

          {/* Cards Grid: Scrollable displaying exactly 2 rows of height */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 max-h-[295px] overflow-y-auto pr-2 pb-1 text-left">
            {beneficiaryLoading ? (
              <div className="col-span-full py-8 text-center">
                <div className="w-8 h-8 border-4 border-[#D35219] border-t-transparent rounded-full animate-spin mx-auto"></div>
                <span className="text-xs text-gray-500 font-semibold mt-2 block">Searching beneficiaries...</span>
              </div>
            ) : beneficiaries.length === 0 ? (
              <div className="col-span-full py-8 text-center text-gray-400 font-bold text-sm border-2 border-dashed border-gray-200 rounded-xl">
                No Beneficiaries Found
              </div>
            ) : (
              beneficiaries.map((b) => {
                const isSelected = selectedBeneficiary && selectedBeneficiary.beneficiaryId === b.beneficiaryId;
                return (
                  <div
                    key={b.beneficiaryId}
                    onClick={() => setSelectedBeneficiary(b)}
                    className={`relative flex items-start gap-4 max-[440px]:gap-2.5 p-4 max-[440px]:p-3 rounded-xl max-[440px]:rounded-lg border transition-all duration-300 cursor-pointer ${
                      isSelected 
                        ? "border-[#D35219] bg-[#F8F3F0]/30 shadow-xs ring-1 ring-[#D35219]" 
                        : "border-gray-200 hover:border-gray-300 bg-white hover:shadow-xs"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteBeneficiary(b.beneficiaryId);
                      }}
                      className="absolute top-3 right-3 p-1.5 rounded-lg text-red-500 hover:text-red-700 hover:bg-red-50 transition-colors z-10"
                      title="Delete Beneficiary"
                    >
                      <Trash2 size={16} />
                    </button>
                    <img
                      src={b.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(b.beneficiaryName)}`}
                      alt={b.beneficiaryName}
                      className="w-12 h-12 rounded-full border border-gray-200 object-cover flex-shrink-0 bg-orange-50"
                    />
                    <div className="space-y-1 overflow-hidden pr-6">
                      <h4 className="font-bold text-gray-800 text-[14.5px] truncate">{b.beneficiaryName}</h4>
                      <div className="flex items-center gap-1 text-[12px] text-gray-500 font-semibold">
                        <span>ID: {b.beneficiaryId}</span>
                      </div>
                      <div className="flex items-center gap-1 text-[12px] text-gray-500 font-medium">
                        <Phone size={12} className="text-gray-400 flex-shrink-0" />
                        <span className="truncate">{b.phoneNumber}</span>
                      </div>
                      <div className="flex items-start gap-1 text-[12px] text-gray-600 leading-tight">
                        <MapPin size={12} className="text-gray-400 mt-0.5 flex-shrink-0" />
                        <span className="line-clamp-2">{b.address}</span>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
        )}

        {/* Section 3.1: Facility Center Selection */}
        {selectedTransferType === "Transfer to Facility Center" && (
          <div className="bg-white rounded-2xl p-5 shadow-md space-y-6 text-left kpi-panel-320">
            <div className="border-b border-gray-100 pb-3">
              <h3 className="text-lg font-bold text-gray-800">Select Facility Center</h3>
            </div>
            <div className="space-y-4">
              <input 
                 type="text" 
                 placeholder="Search Facility Center..." 
                 value={searchFacility}
                 onChange={(e) => setSearchFacility(e.target.value)}
                 className="w-full bg-white border border-gray-300 rounded-xl px-3 py-2 text-[13.5px] focus:outline-none focus:border-[#D35219]"
              />
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 max-h-[295px] overflow-y-auto pr-2 pb-1 text-left">
                {facilityCenters.length === 0 ? (
                  <div className="col-span-full py-8 text-center text-gray-400 font-bold text-sm border-2 border-dashed border-gray-200 rounded-xl">
                    No Facility Centers Found
                  </div>
                ) : (
                  facilityCenters.filter(fc => fc.facility_center_name.toLowerCase().includes(searchFacility.toLowerCase()) || fc.facility_center_code.toLowerCase().includes(searchFacility.toLowerCase())).map(fc => (
                    <div 
                      key={fc.id}
                      onClick={() => setSelectedFacilityCenter(fc)}
                      className={`relative flex items-center gap-4 p-4 rounded-xl border transition-all duration-300 cursor-pointer ${
                        selectedFacilityCenter?.id === fc.id ? "border-[#D35219] bg-[#F8F3F0]/30 shadow-xs ring-1 ring-[#D35219]" : "border-gray-200 hover:border-gray-300 bg-white hover:shadow-xs"
                      }`}
                    >
                      <div className="space-y-1">
                        <h4 className="font-bold text-gray-800 text-[14.5px]">{fc.facility_center_name}</h4>
                        <div className="text-[12px] text-gray-500 font-semibold">Code: {fc.facility_center_code}</div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {/* Section 4: Review Transfer - Bottom Full-Width Section */}
        <div className="bg-white rounded-2xl p-5 shadow-md space-y-4 text-left kpi-panel-320">
          <h3 className="text-lg font-bold text-[#D35219]">Review transfer</h3>
          
          <div className="border border-gray-300 rounded-lg p-5">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-3 text-[14px]">
              {/* Left Column */}
              <div className="grid grid-cols-[max-content_1fr] gap-x-4 gap-y-2 kpi-review-grid-320">
                <span className="font-bold text-gray-800 kpi-review-label-320">Number of coupons:</span>
                <span className="text-gray-600 kpi-review-value-320">{derivedSummary.totalSelectedCoupons}</span>
                
                <span className="font-bold text-gray-800 kpi-review-label-320">Recipient / Facility:</span>
                <span className="text-gray-600 kpi-review-value-320">{derivedSummary.recipientName}</span>
                
                <span className="font-bold text-gray-800 kpi-review-label-320">Programme center:</span>
                <span className="text-gray-600 kpi-review-value-320">{derivedSummary.programmeCenter}</span>
              </div>
              
              {/* Right Column */}
              <div className="grid grid-cols-[max-content_1fr] gap-x-4 gap-y-2 kpi-review-grid-320">
                <span className="font-bold text-gray-800 kpi-review-label-320">Transfer Type:</span>
                <span className="text-gray-600 kpi-review-value-320">{derivedSummary.transferType}</span>
                
                <span className="font-bold text-gray-800 kpi-review-label-320">Transfer date:</span>
                <span className="text-gray-600 kpi-review-value-320">{derivedSummary.transferDate}</span>
                
                <span className="font-bold text-gray-800 kpi-review-label-320">Coupon IDs:</span>
                <span className="text-gray-600 break-all kpi-review-value-320">{derivedSummary.selectedCouponIds}</span>
              </div>
            </div>
          </div>
          
          {/* Confirm Transfer Button */}
          <div className="flex justify-end pt-4">
            <Button
              title={isTransferring ? "Transferring..." : "Confirm Transfer"}
              onClick={handleConfirmTransfer}
              disabled={isTransferring}
              variant="primary"
              className={`text-sm py-2.5 px-6 font-bold ${
                isTransferring ? "opacity-70 cursor-not-allowed" : ""
              }`}
            />
          </div>
          
        </div>

      </div>

      {/* Add Beneficiary Modal / Slide-over Drawer */}
      {modalOpen && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/50 p-4">
          <style>{`
            @media (max-width: 425px) {
              .mobile-modal-adjust {
                max-height: 52vh !important;
                max-width: 280px !important;
                margin: auto !important;
                display: flex !important;
                flex-direction: column !important;
              }
              .mobile-form-adjust {
                overflow-y: auto !important;
                flex: 1 1 0% !important;
                padding: 10px !important;
              }
            }
          `}</style>
          <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl overflow-hidden text-left border border-gray-100 mobile-modal-adjust kpi-modal-content-320 max-[425px]:max-h-[60vh] max-[425px]:max-w-[310px] max-[425px]:mx-auto max-[425px]:flex max-[425px]:flex-col">
            {/* Modal Header */}
            <div className="flex items-center justify-between bg-[#D35219] px-6 py-4 max-[425px]:px-4 max-[425px]:py-3">
              <h3 className="text-lg font-bold text-white flex items-center gap-2 max-[425px]:text-base">
                <Plus size={20} className="max-[425px]:w-4 max-[425px]:h-4" />
                <span>Add New Beneficiary</span>
              </h3>
              <button 
                onClick={() => setModalOpen(false)} 
                className="text-white/80 hover:text-white transition-colors cursor-pointer"
              >
                <X size={20} className="max-[425px]:w-4 max-[425px]:h-4" />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleModalSubmit} className="p-6 space-y-4 mobile-form-adjust kpi-modal-form-320 max-[425px]:overflow-y-auto max-[425px]:flex-1 max-[425px]:p-3 max-[425px]:space-y-2">
              <div className="grid grid-cols-2 gap-2">
                {/* Beneficiary Name */}
                <div className="space-y-1.5">
                  <label className="block text-[13px] font-bold text-gray-700">Beneficiary Name *</label>
                  <input
                    type="text"
                    value={formValues.beneficiaryName}
                    onChange={(e) => setFormValues({ ...formValues, beneficiaryName: e.target.value })}
                    className={`w-full bg-white border rounded-xl px-3 py-2 text-[13.5px] focus:outline-none focus:border-[#D35219] h-[38px] ${
                      formErrors.beneficiaryName ? "border-red-500 focus:border-red-500" : "border-gray-300"
                    }`}
                    placeholder="e.g. Ramesh Babu"
                  />
                  {formErrors.beneficiaryName && (
                    <span className="text-[11px] text-red-500 font-semibold">{formErrors.beneficiaryName}</span>
                  )}
                </div>

                {/* Phone Number */}
                <div className="space-y-1.5">
                  <label className="block text-[13px] font-bold text-gray-700">Phone Number</label>
                  <input
                    type="text"
                    value={formValues.phoneNumber}
                    onChange={(e) => setFormValues({ ...formValues, phoneNumber: e.target.value })}
                    className={`w-full bg-white border rounded-xl px-3 py-2 text-[13.5px] focus:outline-none focus:border-[#D35219] h-[38px] ${
                      formErrors.phoneNumber ? "border-red-500 focus:border-red-500" : "border-gray-300"
                    }`}
                    placeholder="10-digit number"
                  />
                  {formErrors.phoneNumber && (
                    <span className="text-[11px] text-red-500 font-semibold">{formErrors.phoneNumber}</span>
                  )}
                </div>
              </div>

              {/* Beneficiary ID */}
              <div className="space-y-1.5">
                <label className="block text-[13px] font-bold text-gray-700">Beneficiary ID</label>
                <input
                  type="text"
                  value={formValues.beneficiaryId}
                  onChange={(e) => setFormValues({ ...formValues, beneficiaryId: e.target.value })}
                  className={`w-full bg-white border rounded-xl px-3 py-2 text-[13.5px] focus:outline-none focus:border-[#D35219] h-[38px] ${
                    formErrors.beneficiaryId ? "border-red-500 focus:border-red-500" : "border-gray-300"
                  }`}
                  placeholder="e.g. BEN-987"
                />
                {formErrors.beneficiaryId && (
                  <span className="text-[11px] text-red-500 font-semibold">{formErrors.beneficiaryId}</span>
                )}
              </div>

              {/* Address */}
              <div className="space-y-1.5">
                <label className="block text-[13px] font-bold text-gray-700">Address *</label>
                <textarea
                  value={formValues.address}
                  onChange={(e) => setFormValues({ ...formValues, address: e.target.value })}
                  rows={2}
                  className={`w-full bg-white border rounded-xl px-3 py-2 text-[13.5px] focus:outline-none focus:border-[#D35219] ${
                    formErrors.address ? "border-red-500 focus:border-red-500" : "border-gray-300"
                  }`}
                  placeholder="Street name, City, State"
                />
                {formErrors.address && (
                  <span className="text-[11px] text-red-500 font-semibold">{formErrors.address}</span>
                )}
              </div>

              {/* More Details */}
              <div className="space-y-1.5">
                <label className="block text-[13px] font-bold text-gray-700">More Details</label>
                <textarea
                  value={formValues.moreDetails}
                  onChange={(e) => setFormValues({ ...formValues, moreDetails: e.target.value })}
                  rows={2}
                  className="w-full bg-white border border-gray-300 rounded-xl px-3 py-2 text-[13.5px] focus:outline-none focus:border-[#D35219]"
                  placeholder="Any optional background info..."
                />
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end gap-3 pt-2">
                <Button
                  title="Cancel"
                  onClick={() => setModalOpen(false)}
                  variant="outline"
                  className="text-xs py-1.5 px-4 font-semibold"
                />
                <Button
                  title={isSubmitting ? "Submitting..." : "Submit"}
                  onClick={handleModalSubmit}
                  disabled={isModalSubmitDisabled}
                  variant="primary"
                  className={`text-xs py-1.5 px-4 font-semibold ${
                    isModalSubmitDisabled ? "opacity-50 cursor-not-allowed bg-gray-400 text-white" : ""
                  }`}
                />
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
