import axios from "axios";

const API = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  withCredentials: true,
});

export const sendPlan = async (plan) => {
  try {
    const response = await API.post("/users/plan", plan);
    return response.data;
  } catch (error) {
    throw (
      error.response?.data || {
        message: "Failed to send plan",
      }
    );
  }
};

export const verifyPayment = async (paymentData) => {
  try {
    const response = await API.post(
      "/payments/verify",
      paymentData
    );

    return response.data;
  } catch (error) {
    throw (
      error.response?.data || {
        message: "Payment verification failed",
      }
    );
  }
};

export const failPayment = async (paymentData) => {
  try {
    const response = await API.post(
      "/payments/failed",
      paymentData
    );

    return response.data;
  } catch (error) {
    throw (
      error.response?.data || {
        message: "Failed to update payment",
      }
    );
  }
};