import { Routes, Route } from "react-router-dom";
import Layout from "../components/layout/Layout";
import POSTransactionReport from "../pages/POSTransactionReport";
import SponsorDashboard from "../pages/SponsorDashboard";
import ProgrammeCenter from "../pages/ProgrammeCenter";
import TransferCoupons from "../pages/TransferCoupons";
import TransferCouponsList from "../pages/TransferCoupon List";
import FacilityTransaction from "../pages/FacilityTransaction";
import CouponRedeemedReport from "../pages/CouponRedeemedReport";
import FacilityCenter from "../pages/FacilityCenter";
import SponsorListPage from "../pages/SponsorListPage";
import AdminDashboard from "../pages/AdminDashboard";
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
      </Route>
    </Routes>
  );
}