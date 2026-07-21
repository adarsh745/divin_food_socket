import axios from "axios";

const API_URL = "http://127.0.0.1:8000/api/v1/payment";

export const createOrder = async (amount) => {
    const response = await axios.post(`${API_URL}/create-order`, {
        amount,
    });
    console.log("this is create pay res:", response.data)

    return response.data;
};

export const verifyPayment = async (paymentData) => {
    const response = await axios.post(
        `${API_URL}/verify-payment`,
        paymentData
    );

    console.log("this verify pay res:", response.data);

    return response.data;
};