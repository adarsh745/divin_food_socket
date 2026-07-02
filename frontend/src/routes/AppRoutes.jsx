import { Routes, Route } from "react-router-dom";
import Layout from "../components/layout/Layout";
import POSTransactionReport from "../pages/admin/POSTransactionReport";
import SponsorDashboard from "../pages/sponsor/SponsorDashboard";
import ProgrammeCenter from "../pages/admin/ProgrammeCenter";
import TransferCoupons from "../pages/admin/TransferCoupons";
import TransferCouponsList from "../pages/admin/TransferCoupon List";
import FacilityTransaction from "../pages/admin/FacilityTransaction";
import CouponRedeemedReport from "../pages/admin/CouponRedeemedReport";
import FacilityCenter from "../pages/admin/FacilityCenter";
import SponsorListPage from "../pages/admin/SponsorListPage";
import AdminDashboard from "../pages/admin/AdminDashboard";
import CouponPurchasedReport from "../pages/admin/CouponPurchasedReport";
import Logout from "../pages/admin/Logout";
import RedeemCoupon from "../pages/admin/RedeemCoupon";
import LoginPage from "../pages/Login";
import Signup from "../pages/Signup";
import SponsorDashboard from "../pages/sponsor/SponsorDashboard";

import SponsorCouponHistory from "../pages/SponsorCouponHistory";
import DeleteAccount from "../pages/DeleteAccount";
// import CouponPurchasedReport from "../pages/CouponPurchasedReport";
import CouponPurchasedReport from "../pages/CouponPurchasedReport";
import TransferCouponSponsor from "../pages/transferCouponSponsor";
import ConstituencyList from "../pages/ConstituencyList";
import CouponPurchaseList from "../pages/CouponPurchaseList";

import Logout from "../pages/Logout";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<Signup />} />
      <Route element={<Layout />}>
        <Route path="/" element={<AdminDashboard />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/sponsor-dashboard" element={<SponsorDashboard />} />
        <Route path="/programme-center" element={<ProgrammeCenter />} />
        <Route path="/coupon-purchased-list" element={<CouponPurchaseList />} />
        <Route path="/transfer-coupons" element={<TransferCoupons />} />
        <Route path="/transfer-coupons-list" element={<TransferCouponsList />} />
        <Route path="/pos-transaction" element={<POSTransactionReport />} />
        <Route path="/facility-transaction" element={<FacilityTransaction />} />
        <Route path="/coupon-redeemed-report" element={<CouponRedeemedReport />} />
        <Route path="/facility-center" element={<FacilityCenter />} />
        <Route path="/sponsor-list" element={<SponsorListPage />} />
        <Route path="/sponsor-coupon-history" element={<SponsorCouponHistory />} />
        <Route path="/constituencies" element={<ConstituencyList />} />
        <Route path="/delete-account" element={<DeleteAccount />} />
        <Route path="/coupon-purchased" element={<CouponPurchasedReport />} />
        <Route path="/coupon-purchased-report" element={<CouponPurchasedReport />} />
        <Route path="/transfer-coupon-sponsor" element={<TransferCouponSponsor />} />
        <Route path="/logout" element={<Logout />} />
         <Route path="/redeem-coupon" element={<RedeemCoupon />} />

      </Route>
    </Routes>
  );
}