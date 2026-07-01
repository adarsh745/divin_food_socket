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
import Logout from "../pages/admin/Logout";

export default function AppRoutes() {
  return (
    <Routes>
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
        <Route path="/logout" element={<Logout />} />
      </Route>
    </Routes>
  );
}