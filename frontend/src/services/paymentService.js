import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8002/api/v1";

export const createOrder = async (purchaseId) => {
    const response = await axios.post(
        `${API_URL}/payment/create-order`,
        {
            purchase_id: purchaseId,
        }
    );

    console.log("Create Order Response:", response.data);

    return response.data;
};

export const verifyPayment = async (paymentData) => {
    const response = await axios.post(
        `${API_URL}/payment/verify`,
        paymentData
    );

    console.log("Verify Payment Response:", response.data);

    return response.data;
};