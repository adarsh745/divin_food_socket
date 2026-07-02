import React, { useState } from "react";
import { Plus, X, Sparkles } from "lucide-react";
import { Button } from "../components/Button";
import { DataTable } from "../components/DataTable";

export const CouponPurchaseList = () => {
    // Mock data of 14 entries to match the screenshot and enable clean pagination
    const [data, setData] = useState([
        { id: 1, name: "Srinivas", sponsorId: "SYD986701", purchasedCoupon: 1, transactionAmount: 105, receiptNo: "T1QUOOYN09", date: "15-04-2026", paymentMode: "-" },
        { id: 2, name: "Tinku", sponsorId: "SYD986702", purchasedCoupon: 1, transactionAmount: 105, receiptNo: "T1QUOOYN099", date: "17-04-2026", paymentMode: "-" },
        { id: 3, name: "Dlieep", sponsorId: "SYD986703", purchasedCoupon: 1, transactionAmount: 105, receiptNo: "T1QUOOYN096", date: "25-04-2026", paymentMode: "-" },
        { id: 4, name: "Praveen", sponsorId: "SYD986704", purchasedCoupon: 1, transactionAmount: 105, receiptNo: "T1QUOOYN98", date: "26-04-2026", paymentMode: "-" },
        { id: 5, name: "Suresh", sponsorId: "SYD986705", purchasedCoupon: 1, transactionAmount: 105, receiptNo: "T1QUOOYN12", date: "27-04-2026", paymentMode: "-" },
        { id: 6, name: "Likhith", sponsorId: "SYD986706", purchasedCoupon: 1, transactionAmount: 105, receiptNo: "T1QUOOYN34", date: "28-04-2026", paymentMode: "-" },
        { id: 7, name: "Eshwar", sponsorId: "SYD986707", purchasedCoupon: 1, transactionAmount: 105, receiptNo: "T1QUOOYN76", date: "29-04-2026", paymentMode: "-" },
        { id: 8, name: "Bhanu", sponsorId: "SYD986708", purchasedCoupon: 1, transactionAmount: 105, receiptNo: "T1QUOOYj89", date: "1-05-2026", paymentMode: "-" },
        { id: 9, name: "Sanjay", sponsorId: "SYD986709", purchasedCoupon: 1, transactionAmount: 105, receiptNo: "T1QUOOY346", date: "10-05-2026", paymentMode: "-" },
        { id: 10, name: "Suuny", sponsorId: "SYD9867011", purchasedCoupon: 1, transactionAmount: 105, receiptNo: "T1QUOOY13", date: "11-05-2026", paymentMode: "-" },
        { id: 11, name: "Rajesh", sponsorId: "SYD9867012", purchasedCoupon: 1, transactionAmount: 105, receiptNo: "T1QUOOY57", date: "12-05-2026", paymentMode: "-" },
        { id: 12, name: "Anil", sponsorId: "SYD9867013", purchasedCoupon: 2, transactionAmount: 210, receiptNo: "T1QUOOY88", date: "13-05-2026", paymentMode: "-" },
        { id: 13, name: "Kalyan", sponsorId: "SYD9867014", purchasedCoupon: 1, transactionAmount: 105, receiptNo: "T1QUOOY91", date: "14-05-2026", paymentMode: "-" },
        { id: 14, name: "Harish", sponsorId: "SYD9867015", purchasedCoupon: 3, transactionAmount: 315, receiptNo: "T1QUOOY22", date: "15-05-2026", paymentMode: "-" },
    ]);

    // Form State
    const [showNewModal, setShowNewModal] = useState(false);
    const [newCoupon, setNewCoupon] = useState({
        name: "",
        sponsorId: "",
        purchasedCoupon: "1",
        transactionAmount: "105",
        receiptNo: "",
        date: "",
        paymentMode: "▬",
    });

    // Action Notification State
    const [notification, setNotification] = useState(null);

    const showNotification = (message, type = "success") => {
        setNotification({ message, type });
        setTimeout(() => {
            setNotification(null);
        }, 4000);
    };

    // Columns definition matching the screenshot alignment and formatting
    const columns = [
        {
            key: "id",
            title: "#",
            sortable: true,
            align: "center",
            render: (_, __, index) => <span className="font-bold text-gray-800">{index + 1}</span>,
        },
        {
            key: "name",
            title: "Name",
            sortable: true,
            align: "left",
            render: (val) => <span className="font-bold text-gray-800">{val}</span>,
        },
        {
            key: "sponsorId",
            title: "Sponsor ID",
            sortable: true,
            align: "left",
            render: (val) => <span className="font-bold text-gray-800">{val}</span>,
        },
        {
            key: "purchasedCoupon",
            title: "Purchased Coupon",
            sortable: true,
            align: "center",
            render: (val) => <span className="font-bold text-gray-800">{val}</span>,
        },
        {
            key: "transactionAmount",
            title: "Transaction Amount",
            sortable: true,
            align: "center",
            render: (val) => <span className="font-bold text-gray-800">{val}</span>,
        },
        {
            key: "receiptNo",
            title: "Receipt No",
            sortable: true,
            align: "center",
            render: (val) => <span className="font-bold text-gray-800">{val}</span>,
        },
        {
            key: "date",
            title: "Date",
            sortable: true,
            align: "center",
            render: (val) => <span className="font-bold text-gray-800">{val}</span>,
        },
        {
            key: "paymentMode",
            title: "Mode of Payment",
            sortable: false,
            align: "center",
            render: (val) => <span className="font-extrabold text-[#2d2d2d] text-lg select-none">{val}</span>,
        },
    ];

    // Create new coupon entry handler
    const handleCreateCoupon = (e) => {
        e.preventDefault();
        if (!newCoupon.name || !newCoupon.sponsorId || !newCoupon.receiptNo) {
            showNotification("Please fill in Name, Sponsor ID, and Receipt No", "warning");
            return;
        }

        const todayStr = new Date().toLocaleDateString("en-GB").replace(/\//g, "-");

        const newItem = {
            id: data.length > 0 ? Math.max(...data.map((d) => d.id)) + 1 : 1,
            name: newCoupon.name,
            sponsorId: newCoupon.sponsorId,
            purchasedCoupon: Number(newCoupon.purchasedCoupon),
            transactionAmount: Number(newCoupon.transactionAmount),
            receiptNo: newCoupon.receiptNo,
            date: newCoupon.date || todayStr,
            paymentMode: newCoupon.paymentMode || "▬",
        };

        setData([newItem, ...data]);
        setShowNewModal(false);
        setNewCoupon({
            name: "",
            sponsorId: "",
            purchasedCoupon: "1",
            transactionAmount: "105",
            receiptNo: "",
            date: "",
            paymentMode: "▬",
        });
        showNotification(`Successfully created coupon record for: ${newItem.name}`);
    };

    // Custom responsive Mobile Card layout matching the exact design style
    const renderMobileCard = (row, index) => {
        return (
            <div className="bg-[#FAF0E6] rounded-2xl border border-gray-100 shadow-sm p-5 space-y-4 relative text-left">
                {/* Card Header */}
                <div className="flex justify-between items-center border-b border-gray-50 pb-2.5">
                    <div className="flex items-center gap-2.5">
                        <span className="flex items-center justify-center w-6 h-6 rounded-lg text-xs font-bold text-[#D35219] bg-[#FDEBD0]">
                            {index + 1}
                        </span>
                        <span className="text-xs font-bold text-gray-400 tracking-wider">
                            {row.sponsorId}
                        </span>
                    </div>
                    <span className="text-xs font-bold text-gray-400 bg-gray-50 px-2 py-1 rounded-md">
                        {row.date}
                    </span>
                </div>

                {/* Card Title */}
                <div className="space-y-0.5">
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Purchased By</p>
                    <h4 className="text-lg font-bold text-[#691E0B]">{row.name}</h4>
                </div>

                {/* Info Grid */}
                <div className="grid grid-cols-2 gap-3 py-3 border-y border-gray-50 bg-[#F8F3F0]/20 p-2.5 rounded-xl text-center">
                    <div>
                        <p className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Coupons</p>
                        <p className="text-base font-bold text-gray-800 mt-0.5">{row.purchasedCoupon}</p>
                    </div>
                    <div>
                        <p className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Amount</p>
                        <p className="text-base font-bold text-gray-800 mt-0.5">₹{row.transactionAmount}</p>
                    </div>
                </div>

                {/* Receipt and Payment Info */}
                <div className="flex justify-between items-center text-xs font-semibold pt-1">
                    <div>
                        <p className="text-[10px] uppercase font-bold text-gray-400 tracking-wider mb-0.5">Receipt No</p>
                        <p className="text-gray-700 font-bold">{row.receiptNo}</p>
                    </div>
                    <div className="text-right">
                        <p className="text-[10px] uppercase font-bold text-gray-400 tracking-wider mb-0.5">Payment Mode</p>
                        <p className="text-gray-700 font-extrabold text-sm">{row.paymentMode}</p>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <div className=" bg-[#FAF0E6] flex-1 px-4 md:px-8 py-6 max-w-7xl mx-auto w-full space-y-6">
            {/* Toast Notification */}
            {notification && (
                <div
                    className={`fixed top-4 right-4 z-50 flex items-center gap-2.5 px-4 py-3 rounded-xl border text-sm font-semibold shadow-lg transition-all duration-300 animate-slide-in ${notification.type === "success"
                        ? "bg-green-50 border-green-200 text-green-800"
                        : "bg-red-50 border-red-200 text-red-800"
                        }`}
                >
                    <Sparkles className="w-5 h-5 flex-shrink-0" />
                    <span>{notification.message}</span>
                </div>
            )}

            {/* Page Header (Horizontal placement: Title on left, breadcrumbs on right) */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <div className="flex flex-col text-left">
                    <h1 className="text-[31px] font-bold text-[#D35219] leading-none select-none">
                        Coupon Purchase List
                    </h1>
                    <div className="h-[4px] w-24 bg-[#D35219] mt-3 rounded-full" />
                </div>

                {/* Breadcrumb Navigation */}
                <div className="text-sm font-semibold select-none flex items-center gap-1.5 text-gray-400">
                    <span className="text-[#D35219] hover:underline cursor-pointer">Home</span>
                    <span>/</span>
                    <span className="text-gray-600">Coupon Purchase List</span>
                </div>
            </div>

            {/* Table Container Card */}
            <div className="bg-white rounded-xl shadow-xs border border-gray-100 p-4 md:p-6 space-y-4">
                {/* + New Button Header Align */}
                <div className="flex justify-end">
                    <button
                        // onClick={() => setShowNewModal(true)}
                        className="flex items-center justify-center gap-2 bg-[#D35219] hover:bg-[#C84B1A] text-white font-bold px-5 py-2.5 rounded-lg text-sm shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer"
                    >
                        <Plus className="w-4 h-4 text-white" />
                        <span>New</span>
                    </button>
                </div>

                {/* Reusable Data Table configured for Exact UI */}
                <DataTable
                    columns={columns}
                    data={data}
                    showToggle={false}
                    showActions={false}
                    headerRowClassName="bg-[#C84B1A]"
                    headerCellClassName="text-white border-white/20 hover:bg-white/10 select-none py-4 text-[15px] font-bold"
                    searchPlaceholder="Search"
                    renderMobileCard={renderMobileCard}
                />
            </div>

            {/* New Coupon Modal */}
            {showNewModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4">
                    <div className="bg-white w-full max-w-md rounded-2xl shadow-xl overflow-hidden border border-gray-100 animate-scale-in">
                        {/* Modal Header */}
                        <div className="flex justify-between items-center px-6 py-4 border-b border-gray-100 bg-gray-50/50">
                            <h3 className="text-lg font-bold text-[#691E0B]">Add Coupon Purchase Record</h3>
                            <button
                                onClick={() => setShowNewModal(false)}
                                className="p-1.5 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Modal Body / Form */}
                        <form onSubmit={handleCreateCoupon} className="p-6 space-y-4 text-left">
                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">
                                    Purchased By (Name) *
                                </label>
                                <input
                                    type="text"
                                    required
                                    placeholder="e.g. Srinivas"
                                    value={newCoupon.name}
                                    onChange={(e) => setNewCoupon({ ...newCoupon, name: e.target.value })}
                                    className="w-full px-3.5 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#D35219]"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">
                                    Sponsor ID *
                                </label>
                                <input
                                    type="text"
                                    required
                                    placeholder="e.g. SYD986701"
                                    value={newCoupon.sponsorId}
                                    onChange={(e) => setNewCoupon({ ...newCoupon, sponsorId: e.target.value })}
                                    className="w-full px-3.5 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#D35219]"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">
                                        Coupons Count
                                    </label>
                                    <input
                                        type="number"
                                        min="1"
                                        required
                                        placeholder="1"
                                        value={newCoupon.purchasedCoupon}
                                        onChange={(e) => {
                                            const count = Number(e.target.value) || 0;
                                            setNewCoupon({
                                                ...newCoupon,
                                                purchasedCoupon: e.target.value,
                                                transactionAmount: String(count * 105), // autofill ₹105 per coupon
                                            });
                                        }}
                                        className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#D35219]"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">
                                        Amount (₹)
                                    </label>
                                    <input
                                        type="number"
                                        min="0"
                                        required
                                        placeholder="105"
                                        value={newCoupon.transactionAmount}
                                        onChange={(e) => setNewCoupon({ ...newCoupon, transactionAmount: e.target.value })}
                                        className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#D35219]"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">
                                    Receipt No *
                                </label>
                                <input
                                    type="text"
                                    required
                                    placeholder="e.g. T1QUOOYN09"
                                    value={newCoupon.receiptNo}
                                    onChange={(e) => setNewCoupon({ ...newCoupon, receiptNo: e.target.value })}
                                    className="w-full px-3.5 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#D35219]"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">
                                        Date
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="e.g. 15-04-2026"
                                        value={newCoupon.date}
                                        onChange={(e) => setNewCoupon({ ...newCoupon, date: e.target.value })}
                                        className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#D35219]"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">
                                        Payment Mode
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="▬"
                                        value={newCoupon.paymentMode}
                                        onChange={(e) => setNewCoupon({ ...newCoupon, paymentMode: e.target.value })}
                                        className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#D35219]"
                                    />
                                </div>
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
                                <Button title="Save Record" variant="primary" />
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CouponPurchaseList;
