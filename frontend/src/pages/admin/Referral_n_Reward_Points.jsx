import React, { useState } from 'react';
import { Copy, Share2, ArrowRight, User, Ticket, Award, Check, ChevronRight, Gift } from 'lucide-react';
import { DataTable } from '../../components/DataTable';
import api from '../../services/api';
import referralImg from '../../assets/referral.png'

function Referral_n_Reward_Points() {
    const [referralLinkCopied, setReferralLinkCopied] = useState(false);
    const [codeCopied, setCodeCopied] = useState(false);
    const referralLink = "https://www.myapp.com/ref/SUP12345";
    const referralCode = "SUP12345";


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

    const referralData = [
        { name: "Ravi Kumar", joined: "12 May 2024", status: "Active", points: 35 },
        { name: "Priya Sharma", joined: "28 Apr 2024", status: "Active", points: 21 },
        { name: "Amit Verma", joined: "15 Apr 2024", status: "Inactive", points: 0 },
        { name: "Neha Singh", joined: "05 Apr 2024", status: "Active", points: 21 },
        { name: "Manish Kumar", joined: "22 Mar 2024", status: "Active", points: 21 },
    ];

    const referralHistory = [
        { type: "bonus", title: "Referral Bonus - Ravi Kumar", date: "12 May 2024, 11:20 AM", points: "+35 Points", isPositive: true, },
        { type: "bonus", title: "Referral Bonus - Priya Sharma", date: "28 Apr 2024, 09:15 AM", points: "+21 Points", isPositive: true, },
        { type: "conversion", title: "Reward Points Converted to Coupon", date: "05 Apr 2025, 04:45 PM", points: "-105 Points", isPositive: false, },
        { type: "bonus", title: "Referral Bonus - Amit Verma", date: "12 May 2024, 11:20 AM", points: "+0 Points", isPositive: null, },
    ]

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
                    {/* Share Via */}
                    <div className="flex items-center gap-3 pt-2">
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
                                <span className="text-5xl font-black text-[#D35219]">36</span>
                            </div>
                            <span className="text-lg font-bold text-gray-700 mt-2">= ₹ 26</span>
                        </div>
                        {/* Separator Line */}
                        <div className="hidden md:block h-20 w-[1px] bg-gray-200 self-center justify-self-center"></div>
                        {/* Progress Display */}
                        <div className="md:col-span-2 flex flex-col justify-center space-y-3">
                            <div className="flex justify-between items-center text-sm font-semibold">
                                <span className="text-gray-800">Progress to Next Coupon</span>
                                <span className="text-gray-500 font-bold text-xs">42 / 105 Points</span>
                            </div>

                            {/* Custom Progress Bar */}
                            <div className="w-full h-3.5 bg-gray-100 rounded-full overflow-hidden p-0.5 border border-gray-100">
                                <div
                                    className="h-full bg-gradient-to-r from-[#E05C2B] to-[#D35219] rounded-full transition-all duration-500"
                                    style={{ width: `${(42 / 105) * 100}%` }}
                                ></div>
                            </div>
                            <p className="text-xs text-gray-500 leading-relaxed">
                                You need <span className="font-bold text-[#D35219]">42 more points</span> to get
                                1 coupon <span className="text-[10px] text-gray-400 font-medium">(105 Points = 1 Coupon)</span>
                            </p>
                        </div>
                    </div>
                    {/* Successful Referrals Card */}
                    <div className="bg-white rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.02)] border border-[#EFEBE8] overflow-hidden">
                        {/* Table Header */}
                        <div className="p-4 sm:p-6 flex items-center justify-between border-b border-[#EFEBE8]">
                            <h2 className="text-lg font-bold text-gray-800">Successful Referrals</h2>
                            <button className="text-sm font-semibold text-[#D35219] hover:text-[#B84210] flex items-center gap-1 transition-colors">
                                View All <ChevronRight className="w-4 h-4" />
                            </button>
                        </div>
                        {/* Table Wrapper (Responsive overflow via reused DataTable) */}
                        <div className="p-2 sm:p-4 sm:pt-2">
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
                        </div>
                    </div>
                </div>
                {/* Right Side: Transaction History */}
                <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-[0_4px_20px_rgba(0,0,0,0.02)] border border-[#EFEBE8] h-fit">
                    <div className="space-y-6">
                        {/* Header */}
                        <div className="flex items-center justify-between">
                            <h2 className="text-lg font-bold text-gray-800">Referral Transaction History</h2>
                            <button className="text-sm font-semibold text-[#D35219] hover:text-[#B84210] flex items-center gap-0.5 transition-colors">
                                View All <ChevronRight className="w-4 h-4" />
                            </button>
                        </div>
                        {/* List Items */}
                        <div className="divide-y divide-[#F5F1EE]">
                            {referralHistory.map((item, idx) => (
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
                    </div>
                </div>
            </div>
        </div>



    )
}

export default Referral_n_Reward_Points