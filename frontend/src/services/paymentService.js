import api from "./api";

/**
 * Creates a Sponsor Purchase and generates a Razorpay Order in the backend.
 */
export const createPurchase = async (sponsorId, amount, quantity, paymentMethod = "RAZORPAY", occasionType = null, occasionDate = null) => {
    const response = await api.post("/payment/purchase", {
        sponsor_id: sponsorId,
        amount: Number(amount),
        quantity: Number(quantity),
        payment_method: paymentMethod,
        occasion_type: occasionType,
        occasion_date: occasionDate
    });
    return response.data;
};

/**
 * Verifies a Razorpay payment signature and finalizes coupons/referrals.
 */
export const verifyPayment = async (paymentData) => {
    const response = await api.post("/payment/verify", paymentData);
    return response.data;
};

/**
 * Generates a new Razorpay order for an existing failed/pending purchase.
 */
export const retryPayment = async (purchaseId) => {
    const response = await api.post(`/payment/purchase/${purchaseId}/retry`);
    return response.data;
};

/**
 * Fetches the details of a specific purchase.
 */
export const getPurchaseDetails = async (purchaseId) => {
    const response = await api.get(`/payment/purchase/${purchaseId}`);
    return response.data;
};

/**
 * Retrieves the latest pending or failed purchase for a sponsor.
 */
export const getPendingPurchase = async (sponsorId) => {
    const response = await api.get(`/payment/sponsor/${sponsorId}/pending-purchase`);
    return response.data;
};