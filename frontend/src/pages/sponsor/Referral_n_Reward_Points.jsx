import React, { useState, useEffect } from 'react';
import { Copy, Share2, ArrowRight, User, Ticket, Award, Check, ChevronRight, Gift, X, AlertTriangle } from 'lucide-react';
import { DataTable } from '../../components/DataTable';
import referralImg from '../../assets/referral.png';
import api from '../../services/api';
import { setMessageHandler } from "../../socket/socket";

function Referral_n_Reward_Points() {
    const [referralLinkCopied, setReferralLinkCopied] = useState(false);
    const [codeCopied, setCodeCopied] = useState(false);

    // State variables instead of localStorage
    const [user, setUser] = useState(null);
    const [referralCode, setReferralCode] = useState("");
    const [totalRewardPoints, setTotalRewardPoints] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const referralLink = `https://myapp.com/ref/${referralCode}`;

    const [showReferralsModal, setShowReferralsModal] = useState(false);
    const [showHistoryModal, setShowHistoryModal] = useState(false);
    const [referralHistory, setReferralHistory] = useState([]);
    const [referralData, setReferralData] = useState([]);

    // Custom Modal States
    const [showSuccessModal, setShowSuccessModal] = useState(false);
    const [showErrorModal, setShowErrorModal] = useState(false);
    const [redeemedCoupon, setRedeemedCoupon] = useState(null);
    const [couponCopied, setCouponCopied] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");

    const fetchAllData = async () => {
        setError(null);
        try {
            const sponsorRes = await api.get("/sponsor_authentication/me");
            const sponsorData = sponsorRes.data;
            console.log("me ", sponsorData)
            if (sponsorData && sponsorData.id) {
                setUser(sponsorData);
                setReferralCode(sponsorData.referral_code || "");

                const sponsorId = sponsorData.id;

                const [pointsRes, referralsRes, historyRes] = await Promise.all([
                    api.get(`/reward-transactions/${sponsorId}/total`),
                    api.get(`/reward-transactions/${sponsorId}/successful-referrals`),
                    api.get(`/reward-transactions/${sponsorId}`)
                ]);

                setTotalRewardPoints(pointsRes.data.total_points || 0);
                console.log("me ", pointsRes.data.total_points)

                const referrals = referralsRes.data || [];
                const mappedReferrals = referrals.map(ref => {
                    let formattedDate = "";
                    if (ref.joined || ref.created_at) {
                        const dateObj = new Date(ref.joined || ref.created_at);
                        formattedDate = dateObj.toLocaleDateString('en-GB', {
                            day: '2-digit',
                            month: 'short',
                            year: 'numeric'
                        });
                    }
                    return {
                        name: ref.name || "Unknown",
                        joined: formattedDate,
                        status: ref.status || "Active",
                        points: ref.points || 36
                    };
                });
                setReferralData(mappedReferrals);

                const transactions = historyRes.data || [];
                const mappedTransactions = transactions.map(tx => {
                    const isPositive = tx.points > 0 ? true : (tx.points < 0 ? false : null);
                    const formattedPoints = tx.points >= 0 ? `+${tx.points} Points` : `${tx.points} Points`;

                    let formattedDate = "";
                    if (tx.created_at) {
                        const dateObj = new Date(tx.created_at);
                        formattedDate = dateObj.toLocaleDateString('en-GB', {
                            day: '2-digit',
                            month: 'short',
                            year: 'numeric'
                        }) + `, ` + dateObj.toLocaleTimeString('en-US', {
                            hour: '2-digit',
                            minute: '2-digit',
                            hour12: true
                        });
                    }

                    return {
                        id: tx.id,
                        type: tx.transaction_type === "REDEEM" ? "coupon" : "bonus",
                        title: tx.description || "",
                        date: formattedDate,
                        points: formattedPoints,
                        isPositive: isPositive
                    };
                });
                setReferralHistory(mappedTransactions);
            }
        } catch (err) {
            console.error("Error fetching referral details:", err);
            const msg = err.response?.data?.detail || err.message || "Failed to fetch referral details.";
            setError(msg);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAllData();
    }, []);

    //socket implimented hear 
    useEffect(() => {
        setMessageHandler((message) => {
            console.log("WebSocket Message:", message);
            if (message.type === "reward_updated") {
                setTotalRewardPoints(message.reward_points);
            }
        });
    }, []);

    const handleRedeem = async () => {
        if (totalRewardPoints >= 105 && user?.id) {
            try {
                const response = await api.post(`/reward-transactions/redeem/${user.id}`);
                const responseData = response.data;
                const data = responseData?.data || responseData;

                setRedeemedCoupon(data);
                setShowSuccessModal(true);

                // Refresh everything
                await fetchAllData();
            } catch (error) {
                console.error("Error generating reward coupon:", error);
                setErrorMessage(error.response?.data?.detail || "Failed to redeem points for a coupon.");
                setShowErrorModal(true);
            }
        }
    };

    const handleCopyCoupon = (code) => {
        if (!code) return;
        navigator.clipboard.writeText(code);
        setCouponCopied(true);
        setTimeout(() => setCouponCopied(false), 2000);
    };


    // reletaed apis for this page 

    // States for holding dynamic backend data:
    // const [referralLink, setReferralLink] = useState("https://www.myapp.com/ref/SUP12345");
    // const [referralCode, setReferralCode] = useState("SUP12345");
    // const [pointsSummary, setPointsSummary] = useState({ totalPoints: 36, inRupees: 26, progress: 42, target: 105 });
    // const [referralData, setReferralData] = useState([]);
    // const [referralHistory, setReferralHistory] = useState([]);
    // const [loading, setLoading] = useState(false);

    // useEffect(() => {
    //     const fetchReferralDetails = async () => {
    //         setLoading(true);
    //         try {
    //             // 1. Fetch Referral Link & Code
    //             const codeRes = await api.get('/referrals/my-code');
    //             setReferralCode(codeRes.data.code);
    //             setReferralLink(`https://www.myapp.com/ref/${codeRes.data.code}`);

    //             // 2. Fetch Points Summary
    //             const pointsRes = await api.get('/referrals/points-summary');
    //             setPointsSummary(pointsRes.data);

    //             // 3. Fetch Successful Referrals List
    //             const listRes = await api.get('/referrals/list');
    //             setReferralData(listRes.data);

    //             // 4. Fetch Referral Transaction History
    //             const historyRes = await api.get('/referrals/history');
    //             setReferralHistory(historyRes.data);

    //         } catch (error) {
    //             console.error("Error fetching referral details:", error);
    //         } finally {
    //             setLoading(false);
    //         }
    //     };
    //     fetchReferralDetails();
    // }, []);





    const handleCopyLink = () => {
        navigator.clipboard.writeText(referralLink);
        setReferralLinkCopied(true);
        setTimeout(() => setReferralLinkCopied(false), 2000);
    };
    const handleCopyCode = () => {
        navigator.clipboard.writeText(referralCode);
        setCodeCopied(true);
        setTimeout(() => setCodeCopied(false), 2000);
    };



    const referralColumns = [
        { key: "name", title: "Name", sortable: false, render: (value) => <span className="font-bold text-gray-800">{value}</span> },
        { key: "joined", title: "Joined On", sortable: false, render: (value) => <span className="text-gray-500 font-medium">{value}</span> },
        {
            key: "status", title: "Status", sortable: false, render: (value) => (
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold ${value === "Active"
                    ? "bg-[#E8F8F0] text-[#10B981]"
                    : "bg-gray-100 text-gray-500"
                    }`}>
                    {value}
                </span>
            )
        },
        {
            key: "points",
            title: "Points Earned",
            align: "right",
            sortable: false,
            render: (value) => <span className="font-extrabold text-gray-800">{value}</span>
        }
    ];

    const historyColumns = [
        {
            key: "type",
            title: "Type",
            sortable: false,
            align: "center",
            render: (value) => (
                <div className={`p-2 rounded-full inline-flex ${value === "bonus"
                    ? "bg-[#E8F8F0] text-[#10B981]"
                    : "bg-[#FDF2EC] text-[#D35219]"
                    }`}>
                    {value === "bonus" ? (
                        <User className="w-4.5 h-4.5" />
                    ) : (
                        <Ticket className="w-4.5 h-4.5" />
                    )}
                </div>
            )
        },
        {
            key: "title",
            title: "Transaction Details",
            sortable: true,
            render: (value) => <span className="font-bold text-gray-800">{value}</span>
        },
        {
            key: "date",
            title: "Date & Time",
            sortable: true,
            render: (value) => <span className="text-gray-500 font-medium">{value}</span>
        },
        {
            key: "points",
            title: "Points Impact",
            align: "right",
            sortable: true,
            render: (value, row) => (
                <span className={`font-extrabold text-sm ${row.isPositive === true
                    ? "text-[#10B981]"
                    : row.isPositive === false
                        ? "text-red-500"
                        : "text-gray-500"
                    }`}>
                    {value}
                </span>
            )
        }
    ];

    return (

        <div className="space-y-6">

            {/* Header Title with Custom Underline */}
            <div>
                <h1 className="text-2xl sm:text-[31px] font-bold text-[#D35219] leading-tight">
                    Referral & Reward Points
                </h1>
                <p className="text-gray-500 mt-1 text-sm font-medium">
                    Refer new users, earn Rewards Points and get exciting coupons.
                </p>
                <div className="h-[4px] w-[80px] bg-[#D35219] mt-3 rounded-full"></div>
            </div>
            {error ? (
                <div className="bg-red-50 border border-red-200 rounded-2xl p-6 flex flex-col items-center text-center max-w-lg mx-auto shadow-sm my-4 animate-fade-in text-left">
                    <div className="p-3 bg-red-100 text-red-600 rounded-full mb-3 shadow-[0_4px_12px_rgba(239,68,68,0.1)]">
                        <AlertTriangle className="w-8 h-8" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-800 tracking-tight">Failed to Load Referral Details</h3>
                    <p className="text-xs text-gray-500 mt-1.5 leading-relaxed">
                        {error}
                    </p>
                    <button
                        onClick={() => {
                            setLoading(true);
                            fetchAllData();
                        }}
                        className="mt-4 px-6 py-2.5 bg-[#D35219] hover:bg-[#B84210] text-white font-semibold rounded-xl text-sm transition-all shadow-sm cursor-pointer hover:shadow hover:scale-[1.01] active:scale-[0.99]"
                    >
                        Retry Connection
                    </button>
                </div>
            ) : loading ? (
                <div className="space-y-6 animate-pulse">
                    {/* Referral Link Card Skeleton */}
                    <div className="bg-white rounded-2xl p-4 sm:p-6 border border-[#EFEBE8] flex flex-col md:flex-row items-center justify-between gap-8">
                        <div className="flex-1 w-full space-y-6">
                            <div className="flex items-start gap-4">
                                <div className="bg-gray-200 h-14 w-14 rounded-full shrink-0"></div>
                                <div className="space-y-2 flex-1">
                                    <div className="h-5 bg-gray-200 rounded w-1/4"></div>
                                    <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                                </div>
                            </div>
                            <div className="h-12 bg-gray-100 rounded-xl w-full"></div>
                        </div>
                        <div className="w-56 h-40 bg-gray-200 rounded-2xl hidden md:block"></div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <div className="space-y-6">
                            {/* Points & Progress Card Skeleton */}
                            <div className="bg-white rounded-2xl p-4 sm:p-6 border border-[#EFEBE8] grid grid-cols-1 md:grid-cols-5 gap-6 items-center">
                                <div className="md:col-span-2 flex flex-col items-center space-y-2">
                                    <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                                    <div className="h-10 bg-gray-200 rounded w-1/3"></div>
                                    <div className="h-5 bg-gray-200 rounded w-1/4"></div>
                                </div>
                                <div className="hidden md:block h-20 w-[1px] bg-gray-200 self-center justify-self-center"></div>
                                <div className="md:col-span-2 flex flex-col space-y-3">
                                    <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                                    <div className="h-4 bg-gray-200 rounded w-full"></div>
                                    <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                                </div>
                            </div>

                            {/* Successful Referrals Card Skeleton */}
                            <div className="bg-white rounded-2xl border border-[#EFEBE8] overflow-hidden">
                                <div className="p-4 sm:p-6 border-b border-[#EFEBE8] flex justify-between items-center">
                                    <div className="h-5 bg-gray-200 rounded w-1/3"></div>
                                    <div className="h-4 bg-gray-200 rounded w-10"></div>
                                </div>
                                <div className="p-6 space-y-4">
                                    <div className="h-8 bg-gray-100 rounded w-full"></div>
                                    <div className="h-8 bg-gray-100 rounded w-full"></div>
                                    <div className="h-8 bg-gray-100 rounded w-full"></div>
                                </div>
                            </div>
                        </div>

                        {/* Transaction History Card Skeleton */}
                        <div className="bg-white rounded-2xl p-4 sm:p-6 border border-[#EFEBE8] space-y-6">
                            <div className="flex justify-between items-center">
                                <div className="h-5 bg-gray-200 rounded w-1/3"></div>
                                <div className="h-4 bg-gray-200 rounded w-10"></div>
                            </div>
                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="h-9 w-9 bg-gray-200 rounded-full"></div>
                                        <div className="space-y-2">
                                            <div className="h-4 bg-gray-200 rounded w-28"></div>
                                            <div className="h-3 bg-gray-200 rounded w-16"></div>
                                        </div>
                                    </div>
                                    <div className="h-4 bg-gray-200 rounded w-12"></div>
                                </div>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="h-9 w-9 bg-gray-200 rounded-full"></div>
                                        <div className="space-y-2">
                                            <div className="h-4 bg-gray-200 rounded w-28"></div>
                                            <div className="h-3 bg-gray-200 rounded w-16"></div>
                                        </div>
                                    </div>
                                    <div className="h-4 bg-gray-200 rounded w-12"></div>
                                </div>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="h-9 w-9 bg-gray-200 rounded-full"></div>
                                        <div className="space-y-2">
                                            <div className="h-4 bg-gray-200 rounded w-28"></div>
                                            <div className="h-3 bg-gray-200 rounded w-16"></div>
                                        </div>
                                    </div>
                                    <div className="h-4 bg-gray-200 rounded w-12"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            ) : (
                <>
                    {/* Referral Link & Social Sharing Card */}
                    <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-[0_4px_20px_rgba(0,0,0,0.02)] border border-[#EFEBE8] flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
                        <div className="flex-1 min-w-0 space-y-6 w-full">
                            {/* Header of card */}
                            <div className="flex items-start gap-4">
                                <div className="bg-[#FDF2EC] p-4 rounded-full flex items-center justify-center text-[#D35219] shrink-0">
                                    <Share2 className="w-6 h-6" />
                                </div>
                                <div className="min-w-0">
                                    <h2 className="text-xl font-bold text-gray-800">Your Referral Link</h2>
                                    <p className="text-gray-500 text-sm mt-1 leading-relaxed">
                                        Share your link or code and earn Rewards Points when your friends join.
                                    </p>
                                </div>
                            </div>
                            {/* ur refferral link content */}
                            {/* Copy Box & Code Container */}
                            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                                {/* URL input/button combination */}
                                <div className="flex-1 min-w-0 flex items-center justify-between border border-dashed border-[#D35219]/30 rounded-xl bg-[#FCFAF9] p-1.5 pl-3 sm:pl-4 transition-all hover:border-[#D35219]/60">
                                    <span className="text-gray-600 text-sm font-medium truncate pr-2">
                                        {referralLink}
                                    </span>
                                    <button
                                        onClick={handleCopyLink}
                                        className={`px-5 py-2 rounded-lg font-semibold text-sm transition-all shadow-sm flex items-center gap-1.5 shrink-0 ${referralLinkCopied
                                            ? "bg-green-600 text-white"
                                            : "bg-[#D35219] hover:bg-[#B84210] text-white"
                                            }`}
                                    >
                                        {referralLinkCopied ? (
                                            <>
                                                <Check className="w-4 h-4" /> Copied
                                            </>
                                        ) : (
                                            "Copy"
                                        )}
                                    </button>
                                </div>
                                {/* table content  */}
                                {/* Referral Code Box */}
                                <div className="flex items-center justify-between border border-[#EFEBE8] bg-[#FDFDFD] px-4 py-1.5 rounded-xl gap-3 shrink-0">
                                    <div className="flex flex-col ">
                                        <span className="text-[11px] uppercase tracking-wider text-gray-400 font-bold whitespace-nowrap">Referral Code</span>
                                        <span className="text-sm font-extrabold text-gray-800 tracking-wide">{referralCode}</span>
                                    </div>
                                    <button
                                        onClick={handleCopyCode}
                                        className={`p-2 rounded-lg transition-colors relative ${codeCopied ? "bg-green-50 text-green-600" : "bg-gray-50 text-gray-500 hover:bg-gray-100"
                                            }`}
                                        title="Copy Code"
                                    >
                                        {codeCopied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                                        {codeCopied && (
                                            <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-[10px] py-1 px-2 rounded shadow-md whitespace-nowrap animate-fade-in">
                                                Copied!
                                            </span>
                                        )}
                                    </button>
                                </div>
                            </div>
                            {/* Share Via & Redeem Row */}
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                                <div className="flex items-center gap-3">
                                    <span className="text-sm text-gray-500 font-semibold mr-2">Share via</span>

                                    {/* WhatsApp */}
                                    <a
                                        href={`https://api.whatsapp.com/send?text=${encodeURIComponent(referralLink)}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-10 h-10 rounded-full bg-[#25D366] hover:scale-105 transition-transform flex items-center justify-center text-white shadow-sm shrink-0"
                                    >
                                        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.455 5.703 1.456h.004c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                                        </svg>
                                    </a>
                                    {/* Messenger */}
                                    <a
                                        href={`fb-messenger://share/?link=${encodeURIComponent(referralLink)}`}
                                        className="w-10 h-10 rounded-full bg-[#0084FF] hover:scale-105 transition-transform flex items-center justify-center text-white shadow-sm shrink-0"
                                    >
                                        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                                            <path d="M12 0C5.373 0 0 4.974 0 11.111c0 3.498 1.744 6.614 4.469 8.654V24l4.088-2.253c1.099.307 2.26.475 3.443.475 6.627 0 12-4.975 12-11.111C24 4.974 18.627 0 12 0zm1.293 14.33l-3.07-3.27-5.99 3.27 6.59-7.004 3.12 3.27 5.94-3.27-6.59 7.004z" />
                                        </svg>
                                    </a>
                                    {/* Facebook */}
                                    <a
                                        href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(referralLink)}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-10 h-10 rounded-full bg-[#1877F2] hover:scale-105 transition-transform flex items-center justify-center text-white shadow-sm shrink-0"
                                    >
                                        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                                            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                                        </svg>
                                    </a>
                                    {/* More Share */}
                                    <button
                                        onClick={() => {
                                            if (navigator.share) {
                                                navigator.share({
                                                    title: 'Join Divine Food',
                                                    text: 'Refer new users, earn Rewards Points and get exciting coupons.',
                                                    url: referralLink,
                                                }).catch(console.error);
                                            } else {
                                                handleCopyLink();
                                            }
                                        }}
                                        className="w-10 h-10 rounded-full bg-white border border-[#EFEBE8] hover:bg-gray-50 hover:scale-105 transition-all flex items-center justify-center text-gray-500 shadow-sm shrink-0"
                                    >
                                        <Share2 className="w-4 h-4 text-gray-600" />
                                    </button>
                                </div>

                                {/* Redeem Button (Styled exactly like the copy button) */}
                                <button
                                    disabled={totalRewardPoints < 105}
                                    onClick={handleRedeem}
                                    className={`px-5 py-2 rounded-lg font-semibold text-sm transition-all shadow-sm flex items-center gap-1.5 shrink-0 border ${totalRewardPoints >= 105
                                        ? "bg-[#D35219] hover:bg-[#B84210] text-white border-transparent cursor-pointer hover:shadow-md active:scale-[0.98]"
                                        : "bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed"
                                        }`}
                                >
                                    <Award className="w-4 h-4" /> Redeem Points
                                </button>
                            </div>
                        </div>
                        {/* Referral Illustration on Right */}
                        <div className=" md:flex items-center justify-center md:w-56 md:h-40 lg:w-72 lg:h-48 shrink-0">
                            <img src={referralImg} alt="Referral" className="w-full h-full object-contain" />
                        </div>
                    </div>
                    {/* Bottom Section: Left Columns (Points Info + Referrals Table) & Right Column (History) */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                        {/* Left Side: Span 1 Column (50/50 split) */}
                        <div className="space-y-6">

                            {/* Points & Progress card */}
                            <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-[0_4px_20px_rgba(0,0,0,0.02)] border border-[#EFEBE8] grid grid-cols-1 md:grid-cols-5 gap-6 items-center">
                                {/* Points Display */}
                                <div className="md:col-span-2 flex flex-col justify-center items-center text-center">
                                    <span className="text-gray-400 text-xs uppercase tracking-wider font-extrabold">Total Reward Points</span>
                                    <div className="flex justify-center items-baseline gap-2 mt-2">
                                        <span className="text-5xl font-black text-[#D35219]">{totalRewardPoints}</span>
                                    </div>
                                    <span className="text-lg font-bold text-gray-700 mt-2">= ₹ {Math.floor(totalRewardPoints * 0.72)}</span>
                                </div>
                                {/* Separator Line */}
                                <div className="hidden md:block h-20 w-[1px] bg-gray-200 self-center justify-self-center"></div>
                                {/* Progress Display */}
                                <div className="md:col-span-2 flex flex-col justify-center space-y-3">
                                    <div className="flex justify-between items-center text-sm font-semibold">
                                        <span className="text-gray-800">Progress to Next Coupon</span>
                                        <span className="text-gray-500 font-bold text-xs">{(totalRewardPoints % 105)} / 105 Points</span>
                                    </div>

                                    {/* Custom Progress Bar */}
                                    <div className="w-full h-3.5 bg-gray-100 rounded-full overflow-hidden p-0.5 border border-gray-100">
                                        <div
                                            className="h-full bg-gradient-to-r from-[#E05C2B] to-[#D35219] rounded-full transition-all duration-500"
                                            style={{ width: `${Math.min(((totalRewardPoints % 105) / 105) * 100, 100)}%` }}
                                        ></div>
                                    </div>
                                    <p className="text-xs text-gray-500 leading-relaxed">
                                        {totalRewardPoints >= 105 ? (
                                            <>
                                                You have accumulated <span className="font-bold text-green-600">{totalRewardPoints} points</span>. You can now redeem your coupon!
                                            </>
                                        ) : (
                                            <>
                                                You need <span className="font-bold text-[#D35219]">{105 - (totalRewardPoints % 105)} more points</span> to get
                                                1 coupon <span className="text-[10px] text-gray-400 font-medium">(105 Points = 1 Coupon)</span>
                                            </>
                                        )}
                                    </p>
                                </div>
                            </div>
                            {/* Successful Referrals Card */}
                            <div className="bg-white rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.02)] border border-[#EFEBE8] overflow-hidden">
                                {/* Table Header */}
                                <div className="p-4 sm:p-6 flex items-center justify-between border-b border-[#EFEBE8]">
                                    <h2 className="text-lg font-bold text-gray-800">Successful Referrals</h2>
                                    <button
                                        onClick={() => setShowReferralsModal(true)}
                                        className="text-sm font-semibold text-[#D35219] hover:text-[#B84210] flex items-center gap-1 transition-colors"
                                    >
                                        View All <ChevronRight className="w-4 h-4" />
                                    </button>
                                </div>
                                {/* Table Wrapper (Responsive overflow via reused DataTable) */}
                                <div className="p-2 sm:p-4 sm:pt-2">
                                    {referralData && referralData.length > 0 ? (
                                        <DataTable
                                            columns={referralColumns}
                                            data={referralData}
                                            showSearch={false}
                                            showPagination={false}
                                            showToggle={false}
                                            showActions={false}
                                            showEntriesDropdown={false}
                                            rowBgOddClass="bg-white hover:bg-gray-50/30"
                                            rowBgEvenClass="bg-white hover:bg-gray-50/30"
                                            headerRowClassName="bg-[#FCFAF9]"
                                            headerCellClassName="text-xs font-bold text-gray-400 uppercase tracking-wider"
                                            cellClassName="py-3 px-6"
                                            borderClassName="border-0 shadow-none bg-transparent"
                                            tableContainerBorderClassName="border-0 rounded-none mx-0 mb-0"
                                            cellBorderClassName="border-b border-[#F5F1EE] last:border-r-0"
                                            headerCellBorderClassName="border-b border-[#EFEBE8] last:border-r-0"
                                        />
                                    ) : (
                                        <div className="flex flex-col items-center justify-center py-10 px-4 bg-[#FCFAF9] rounded-2xl border border-dashed border-[#D35219]/25 text-center my-2">
                                            <div className="p-3 bg-[#FDF2EC] text-[#D35219] rounded-2xl mb-3 shadow-[0_4px_12px_rgba(211,82,25,0.08)]">
                                                <User className="w-8 h-8 stroke-[1.75]" />
                                            </div>
                                            <h3 className="text-base font-bold text-gray-800 tracking-tight">No Referrals Yet</h3>
                                            <p className="text-xs text-gray-500 max-w-[280px] mt-1.5 leading-relaxed">
                                                Your successful referrals will be listed here. Start sharing your referral code to build your list.
                                            </p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                        {/* Right Side: Transaction History */}
                        <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-[0_4px_20px_rgba(0,0,0,0.02)] border border-[#EFEBE8] h-fit">
                            <div className="space-y-6">
                                {/* Header */}
                                <div className="flex items-center justify-between">
                                    <h2 className="text-lg font-bold text-gray-800">Referral Transaction History</h2>
                                    <button
                                        onClick={() => setShowHistoryModal(true)}
                                        className="text-sm font-semibold text-[#D35219] hover:text-[#B84210] flex items-center gap-0.5 transition-colors"
                                    >
                                        View All <ChevronRight className="w-4 h-4" />
                                    </button>
                                </div>
                                {/* List Items */}
                                {referralHistory && referralHistory.length > 0 ? (
                                    <div className="divide-y divide-[#F5F1EE]">
                                        {referralHistory.slice(0, 4).map((item, idx) => (
                                            <div key={idx} className="py-4 flex items-center justify-between gap-3 first:pt-0 last:pb-0">
                                                <div className="flex items-center gap-3">
                                                    {/* Icon Container */}
                                                    <div className={`p-2.5 rounded-full shrink-0 ${item.type === "bonus"
                                                        ? "bg-[#E8F8F0] text-[#10B981]"
                                                        : "bg-[#FDF2EC] text-[#D35219]"
                                                        }`}>
                                                        {item.type === "bonus" ? (
                                                            <User className="w-4.5 h-4.5" />
                                                        ) : (
                                                            <Ticket className="w-4.5 h-4.5" />
                                                        )}
                                                    </div>
                                                    {/* Texts */}
                                                    <div>
                                                        <h4 className="text-sm font-bold text-gray-800 leading-snug">{item.title}</h4>
                                                        <span className="text-[11px] text-gray-400 font-medium block mt-0.5">{item.date}</span>
                                                    </div>
                                                </div>
                                                {/* Points text badge */}
                                                <span className={`text-sm font-extrabold shrink-0 ${item.isPositive === true
                                                    ? "text-[#10B981]"
                                                    : item.isPositive === false
                                                        ? "text-red-500"
                                                        : "text-gray-500"
                                                    }`}>
                                                    {item.points}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="flex flex-col items-center justify-center py-10 px-4 bg-[#FCFAF9] rounded-2xl border border-dashed border-[#D35219]/25 text-center mt-2">
                                        <div className="p-3 bg-[#FDF2EC] text-[#D35219] rounded-2xl mb-3 shadow-[0_4px_12px_rgba(211,82,25,0.08)]">
                                            <Ticket className="w-8 h-8 stroke-[1.75]" />
                                        </div>
                                        <h3 className="text-base font-bold text-gray-800 tracking-tight">No Transactions Yet</h3>
                                        <p className="text-xs text-gray-500 max-w-[280px] mt-1.5 leading-relaxed">
                                            Your referral and rewards transaction history will be shown here once you start referring or redeeming.
                                        </p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </>
            )}

            {/* Successful Referrals Modal */}
            {showReferralsModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4 animate-fade-in">
                    <div className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl overflow-hidden border border-gray-100 flex flex-col max-h-[90vh] animate-scale-in text-left">
                        {/* Modal Header */}
                        <div className="flex justify-between items-center px-6 py-5 border-b border-gray-100 bg-[#FCFAF9]">
                            <div>
                                <h3 className="text-xl font-bold text-[#691E0B]">All Successful Referrals</h3>
                                <p className="text-xs text-gray-500 mt-0.5">View and search through your complete referral list.</p>
                            </div>
                            <button
                                onClick={() => setShowReferralsModal(false)}
                                className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Modal Body */}
                        <div className="p-6 overflow-y-auto flex-1">
                            {referralData && referralData.length > 0 ? (
                                <DataTable
                                    columns={referralColumns}
                                    data={referralData}
                                    showSearch={true}
                                    showPagination={true}
                                    showToggle={false}
                                    showActions={false}
                                    showEntriesDropdown={true}
                                    rowBgOddClass="bg-white hover:bg-gray-50/30"
                                    rowBgEvenClass="bg-white hover:bg-gray-50/30"
                                    headerRowClassName="bg-[#FCFAF9]"
                                    headerCellClassName="text-xs font-bold text-gray-400 uppercase tracking-wider"
                                    cellClassName="py-3 px-6"
                                    borderClassName="border border-gray-100 shadow-none bg-transparent rounded-xl overflow-hidden"
                                    tableContainerBorderClassName="border border-gray-200 rounded-xl"
                                    cellBorderClassName="border-b border-[#F5F1EE] last:border-r-0"
                                    headerCellBorderClassName="border-b border-[#EFEBE8] last:border-r-0"
                                />
                            ) : (
                                <div className="flex flex-col items-center justify-center py-16 px-4 bg-[#FCFAF9] rounded-2xl border border-dashed border-[#D35219]/25 text-center my-4">
                                    <div className="p-4 bg-[#FDF2EC] text-[#D35219] rounded-full mb-4 shadow-[0_4px_16px_rgba(211,82,25,0.08)]">
                                        <User className="w-10 h-10 stroke-[1.5]" />
                                    </div>
                                    <h3 className="text-lg font-bold text-gray-800 tracking-tight">No Referrals Yet</h3>
                                    <p className="text-sm text-gray-500 max-w-md mt-2 leading-relaxed">
                                        You haven't referred anyone yet. Share your referral link with friends to get them to join and earn points!
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* Referral Transaction History Modal */}
            {showHistoryModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4 animate-fade-in">
                    <div className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl overflow-hidden border border-gray-100 flex flex-col max-h-[90vh] animate-scale-in text-left">
                        {/* Modal Header */}
                        <div className="flex justify-between items-center px-6 py-5 border-b border-gray-100 bg-[#FCFAF9]">
                            <div>
                                <h3 className="text-xl font-bold text-[#691E0B]">Referral Transaction History</h3>
                                <p className="text-xs text-gray-500 mt-0.5">Search and view details of all reward point transactions.</p>
                            </div>
                            <button
                                onClick={() => setShowHistoryModal(false)}
                                className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Modal Body */}
                        <div className="p-6 overflow-y-auto flex-1">
                            {referralHistory && referralHistory.length > 0 ? (
                                <DataTable
                                    columns={historyColumns}
                                    data={referralHistory}
                                    showSearch={true}
                                    showPagination={true}
                                    showToggle={false}
                                    showActions={false}
                                    showEntriesDropdown={true}
                                    rowBgOddClass="bg-white hover:bg-gray-50/30"
                                    rowBgEvenClass="bg-white hover:bg-gray-50/30"
                                    headerRowClassName="bg-[#FCFAF9]"
                                    headerCellClassName="text-xs font-bold text-gray-400 uppercase tracking-wider"
                                    cellClassName="py-3 px-6"
                                    borderClassName="border border-gray-100 shadow-none bg-transparent rounded-xl overflow-hidden"
                                    tableContainerBorderClassName="border border-gray-200 rounded-xl"
                                    cellBorderClassName="border-b border-[#F5F1EE] last:border-r-0"
                                    headerCellBorderClassName="border-b border-[#EFEBE8] last:border-r-0"
                                />
                            ) : (
                                <div className="flex flex-col items-center justify-center py-16 px-4 bg-[#FCFAF9] rounded-2xl border border-dashed border-[#D35219]/25 text-center my-4">
                                    <div className="p-4 bg-[#FDF2EC] text-[#D35219] rounded-full mb-4 shadow-[0_4px_16px_rgba(211,82,25,0.08)]">
                                        <Ticket className="w-10 h-10 stroke-[1.5]" />
                                    </div>
                                    <h3 className="text-lg font-bold text-gray-800 tracking-tight">No Transactions History Found</h3>
                                    <p className="text-sm text-gray-500 max-w-md mt-2 leading-relaxed">
                                        You don't have any transaction history yet. Once you refer friends or redeem points for coupons, details of those transactions will appear here.
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* Redemption Success Modal */}
            {showSuccessModal && redeemedCoupon && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
                    <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden border border-[#F5F1EE] flex flex-col relative animate-scale-in text-center p-6 sm:p-8">
                        {/* Sparkles / Confetti Background elements */}
                        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-[#FDF2EC]/40 to-transparent pointer-events-none"></div>

                        {/* Close button */}
                        <button
                            onClick={() => setShowSuccessModal(false)}
                            className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-50 transition-colors cursor-pointer"
                        >
                            <X className="w-5 h-5" />
                        </button>

                        {/* Top Celebration Circle */}
                        <div className="mx-auto w-20 h-20 bg-green-50 rounded-full flex items-center justify-center text-green-500 mb-5 relative">
                            <div className="absolute inset-0 rounded-full bg-green-100 animate-ping opacity-45"></div>
                            <div className="absolute -inset-1 rounded-full bg-green-50/50 animate-pulse"></div>
                            <Award className="w-10 h-10 relative z-10" />
                        </div>

                        {/* Heading */}
                        <h3 className="text-2xl font-black text-gray-900 tracking-tight">Redeemed Successfully!</h3>
                        <p className="text-xs text-gray-500 mt-2 font-medium">Your reward points have been converted into a coupon.</p>

                        {/* Points Indicator */}
                        <div className="mt-4 inline-flex items-center gap-1.5 px-3 py-1 bg-red-50 text-red-600 rounded-full text-xs font-bold mx-auto border border-red-100">
                            <span>-105 Points</span>
                        </div>

                        {/* Physical Ticket Coupon Design */}
                        <div className="my-6 relative bg-gradient-to-br from-[#FCFAF9] to-[#FDF2EC] border border-[#FCDCCB] rounded-2xl p-5 overflow-hidden shadow-sm">
                            {/* Decorative Left Half-Circle Punch Hole */}
                            <div className="absolute -left-2 top-1/2 -translate-y-1/2 w-4 h-8 bg-white border-r border-[#FCDCCB] rounded-r-full"></div>
                            {/* Decorative Right Half-Circle Punch Hole */}
                            <div className="absolute -right-2 top-1/2 -translate-y-1/2 w-4 h-8 bg-white border-l border-[#FCDCCB] rounded-l-full"></div>

                            {/* Ticket Inner Info */}
                            <div className="space-y-3 relative z-10">
                                <span className="text-[10px] font-black text-[#D35219]/80 tracking-widest uppercase block">YOUR COUPON CODE</span>

                                <div className="bg-white/80 backdrop-blur-xs border border-dashed border-[#D35219]/30 rounded-xl py-3 px-4 flex items-center justify-center gap-2 group hover:border-[#D35219]/60 transition-all">
                                    <Ticket className="w-5 h-5 text-[#D35219] shrink-0" />
                                    <span className="text-xl font-mono font-extrabold text-[#D35219] tracking-wider select-all">
                                        {redeemedCoupon.coupon_id || redeemedCoupon.coupon}
                                    </span>
                                </div>

                                <p className="text-[10px] text-gray-400 leading-normal">
                                    Apply this code at checkout to claim your offer.
                                </p>

                                {/* Copy Coupon Code Button */}
                                <button
                                    onClick={() => handleCopyCoupon(redeemedCoupon.coupon_id || redeemedCoupon.coupon)}
                                    className={`mt-2 mx-auto px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-xs flex items-center gap-1.5 border active:scale-[0.98] cursor-pointer ${couponCopied
                                        ? "bg-green-600 border-transparent text-white shadow-green-100"
                                        : "bg-white hover:bg-gray-50 border-gray-200 text-gray-700 hover:text-gray-900"
                                        }`}
                                >
                                    {couponCopied ? (
                                        <>
                                            <Check className="w-3.5 h-3.5" /> Code Copied!
                                        </>
                                    ) : (
                                        <>
                                            <Copy className="w-3.5 h-3.5" /> Copy Code
                                        </>
                                    )}
                                </button>
                            </div>
                        </div>

                        {/* Action Dismiss Button */}
                        <button
                            onClick={() => setShowSuccessModal(false)}
                            className="w-full py-3.5 bg-[#D35219] hover:bg-[#B84210] text-white font-extrabold rounded-2xl transition-all shadow-[0_4px_14px_rgba(211,82,25,0.2)] hover:shadow-[0_6px_20px_rgba(211,82,25,0.3)] active:scale-[0.99] text-sm cursor-pointer"
                        >
                            Done
                        </button>
                    </div>
                </div>
            )}

            {/* Redemption Error Modal */}
            {showErrorModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
                    <div className="bg-white w-full max-w-sm rounded-3xl shadow-2xl overflow-hidden border border-[#F5F1EE] flex flex-col relative animate-scale-in text-center p-6 sm:p-8">
                        {/* Close button */}
                        <button
                            onClick={() => showErrorModal(false)}
                            className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-50 transition-colors cursor-pointer"
                        >
                            <X className="w-5 h-5" />
                        </button>

                        {/* Top Error Circle */}
                        <div className="mx-auto w-16 h-16 bg-red-50 rounded-full flex items-center justify-center text-red-500 mb-4 relative">
                            <div className="absolute -inset-1 rounded-full bg-red-50/50 animate-pulse"></div>
                            <AlertTriangle className="w-8 h-8" />
                        </div>

                        {/* Heading */}
                        <h3 className="text-xl font-extrabold text-gray-900 tracking-tight">Redemption Failed</h3>

                        {/* Error Message Box */}
                        <div className="my-5 bg-red-50/60 border border-red-100 rounded-2xl p-4 text-xs font-semibold text-red-700 leading-relaxed">
                            {errorMessage}
                        </div>

                        {/* Action Dismiss Button */}
                        <button
                            onClick={() => setShowErrorModal(false)}
                            className="w-full py-3 bg-gray-800 hover:bg-gray-900 text-white font-bold rounded-2xl transition-all shadow-sm hover:shadow-md active:scale-[0.99] text-sm cursor-pointer"
                        >
                            Dismiss
                        </button>
                    </div>
                </div>
            )}
        </div>
    )
}

export default Referral_n_Reward_Points