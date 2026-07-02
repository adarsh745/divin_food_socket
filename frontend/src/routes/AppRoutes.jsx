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
import LoginPage from "../pages/Login";
import Signup from "../pages/Signup";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<Signup />} />
      <Route element={<Layout />}>
        <Route path="/" element={<SponsorDashboard />} />
        <Route path="/sponsor-dashboard" element={<SponsorDashboard />} />
        <Route path="/programme-center" element={<ProgrammeCenter />} />
        <Route path="/transfer-coupons" element={<TransferCoupons />} />
        <Route path="/transfer-coupons-list" element={<TransferCouponsList />} />
        <Route path="/pos-transaction" element={<POSTransactionReport />} />
        <Route path="/facility-transaction" element={<FacilityTransaction />} />
        <Route path="/coupon-redeemed-report" element={<CouponRedeemedReport />} />
        <Route path="/facility-center" element={<FacilityCenter />} />
      </Route>
    </Routes>
  );
}