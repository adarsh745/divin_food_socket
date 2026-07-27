import { Routes, Route, Navigate, Outlet } from "react-router-dom";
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
import Logout from "../pages/admin/Logout";
import Referral_n_Reward_Points from "../pages/sponsor/Referral_n_Reward_Points";
// import CouponPurchasedReport from "../pages/admin/CouponPurchasedReport";
// import Logout from "../pages/admin/Logout";
import RedeemCoupon from "../pages/admin/RedeemCoupon";
import LoginPage from "../pages/Login";
import Signup from "../pages/Signup";
import SponsorCouponHistory from "../pages/SponsorCouponHistory";
import DeleteAccount from "../pages/DeleteAccount";
import CouponPurchasedReport from "../pages/admin/CouponPurchasedReport";
import TransferCouponSponsor from "../pages/transferCouponSponsor";
import ConstituencyList from "../pages/ConstituencyList";
import { useEffect } from "react";
import CouponPurchaseList from "../pages/CouponPurchaseList";
import BuyCoupons from "../pages/BuyCoupons";
import MyCoupons from "../pages/MyCoupons";
import ReceiptScreen from "../pages/ReceiptScreen";
import UserProfile from "../pages/UserProfile";
import CouponTransfer from "../pages/sponsor/CouponTransfer";
import CouponTracking from "../pages/sponsor/couponTracking"


// Helper component to redirect authenticated users away from public-only routes
function PublicRoute({ children }) {
  const userStr = localStorage.getItem("auth_user");

  if (userStr) {
    try {
      const user = JSON.parse(userStr);
      if (user.role === "admin") {
        return <Navigate to="/admin-dashboard" replace />;
      } else if (user.role === "sponsor") {
        return <Navigate to="/sponsor-dashboard" replace />;
      }
    } catch (e) {
      localStorage.removeItem("auth_user");
    }
  }
  return children;
}

// Helper component to restrict routes by role
// Helper component to restrict routes by role
function ProtectedRoute({ allowedRoles }) {
  const userStr = localStorage.getItem("auth_user");

  if (!userStr) {
    return <Navigate to="/logout" replace />;
  }

  try {
    const user = JSON.parse(userStr);

    if (!allowedRoles.includes(user.role)) {
      return (
        <Navigate
          to={user.role === "admin" ? "/admin-dashboard" : "/sponsor-dashboard"}
          replace
        />
      );
    }

    return <Outlet />;
  } catch (e) {
    localStorage.removeItem("auth_user");
    return <Navigate to="/login" replace />;
  }
}

// Helper component for the root path '/' redirect
function RootRedirect() {
  const userStr = localStorage.getItem("auth_user");

  if (!userStr) {
    return <Navigate to="/signup" replace />;
  }

  try {
    const user = JSON.parse(userStr);

    if (user.role === "admin") {
      return <Navigate to="/admin-dashboard" replace />;
    } else if (user.role === "sponsor") {
      return <Navigate to="/sponsor-dashboard" replace />;
    }
  } catch (e) {
    localStorage.removeItem("auth_user");
    return <Navigate to="/signup" replace />;
  }

  return <Navigate to="/signup" replace />;
}

export default function AppRoutes() {

  useEffect(() => {
    const token = localStorage.getItem("token")
    console.log("token is in routes page:", token)
  }, [])

  return (
    <Routes>
      {/* Public-only routes */}

      <Route path="/login" element={<PublicRoute><LoginPage /></PublicRoute>} />
      <Route path="/signup" element={<PublicRoute><Signup /></PublicRoute>} />
      {/* <Route path="/logout" element={<ProtectedRoute><Logout /></ProtectedRoute>} /> */}
      <Route path="/logout" element={<Logout />} />


      {/* Protected routes wrapped in Layout */}
      <Route element={<Layout />}>
        {/* Default Landing Page */}
        <Route path="/" element={<RootRedirect />} />

        {/* Admin-only Routes */}
        <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
          <Route path="/admin-dashboard" element={<AdminDashboard />} />
          <Route path="/programme-center" element={<ProgrammeCenter />} />
          <Route path="/transfer-coupons" element={<TransferCoupons />} />
          <Route path="/transfer-coupons-list" element={<TransferCouponsList />} />
          <Route path="/pos-transaction" element={<POSTransactionReport />} />
          <Route path="/facility-transaction" element={<FacilityTransaction />} />
          <Route path="/coupon-redeemed-report" element={<CouponRedeemedReport />} />
          <Route path="/facility-center" element={<FacilityCenter />} />
          <Route path="/sponsor-list" element={<SponsorListPage />} />
          <Route path="/coupon-purchased" element={<CouponPurchasedReport />} />
          <Route path="/coupon-purchased-report" element={<CouponPurchasedReport />} />
          <Route path="/redeem-coupon" element={<RedeemCoupon />} />
          <Route path="/constituencies" element={<ConstituencyList />} />
        </Route>

        {/* Sponsor-only Routes */}
        <Route element={<ProtectedRoute allowedRoles={["sponsor"]} />}>
          <Route path="/user-profile" element={<UserProfile />} />
          <Route path="/sponsor-dashboard" element={<SponsorDashboard />} />
          <Route path="/buy-coupons" element={<BuyCoupons />} />
          <Route path="/my-coupons" element={<MyCoupons />} />
          <Route path="/coupon-transfer" element={<CouponTransfer />} />
          <Route path="/coupon-tracking" element={<CouponTracking />} />
          <Route path="/receipt/:transactionId" element={<ReceiptScreen />} />
          <Route path="/referral-n-reward-points" element={<Referral_n_Reward_Points />} />

        </Route>

        {/* Shared Protected routes */}
      </Route>

      {/* Fallback wildcard to root */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
//sandhya