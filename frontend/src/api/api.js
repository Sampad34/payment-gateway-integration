import axios from "axios";

// const API = axios.create({
//   baseURL: "http://localhost:8000/api",
// });

const API = import.meta.env.VITE_API_URL;

// export const createOrder = (data) => API.post("/payment/create-order", data);
// export const verifyPayment = (data) =>
//   API.post("/payment/verify-payment", data);


// Create Order
export const createOrder = (data) => {
  return axios.post(`${API}/api/payment/create-order`, data);
};

// Verify Payment
export const verifyPayment = (data) => {
  return axios.post(`${API}/api/payment/verify-payment`, data);
};
