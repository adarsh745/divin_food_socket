import api from "./api";

export const getCouponTrackingSummary = async () => {
  const response = await api.get("/sponsor/coupon-tracking/summary");
  // The API returns: { foodBankCoupons, walletCoupons, specialCoupons, redeemedCoupons }
  // We need to map it to what the UI expects or just return it and let UI handle.
  // The UI expects: foodBankCoupons, walletCoupons, specialCoupons, redeemedReferralCoupons
  // Let's map redeemedCoupons to redeemedReferralCoupons for compatibility or fix it in UI.
  // We will return exactly what the API returns.
  return response.data;
};

export const getCouponTrackingList = async (
  currentPage,
  pageSize,
  searchValue, // Not supported directly by backend schema, but we can ignore or map to something if needed. Backend doesn't have a generic search.
  status,
  type,
  facilityCenter,
  programCenter,
  startDate,
  endDate
) => {
  // Map parameters to query params
  const params = new URLSearchParams();
  if (currentPage) params.append("page", currentPage);
  if (pageSize) params.append("limit", pageSize);
  if (type) params.append("coupon_type", type);
  if (status) params.append("status", status);
  if (programCenter) params.append("program_center", programCenter);
  if (facilityCenter) params.append("facility_center", facilityCenter);
  if (startDate) params.append("from_date", startDate);
  if (endDate) params.append("to_date", endDate);
  
  const response = await api.get(`/sponsor/coupon-tracking?${params.toString()}`);
  
  // Return the raw response, we will map it in the component
  return response.data;
};

export const getCouponTrackingDetails = async (couponId) => {
  const response = await api.get(`/sponsor/coupon-tracking/${couponId}`);
  return response.data;
};
