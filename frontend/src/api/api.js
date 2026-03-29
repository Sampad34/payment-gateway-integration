import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8000/api",
});

export const createOrder = (data) => API.post("/payment/create-order", data);
export const verifyPayment = (data) =>
  API.post("/payment/verify-payment", data);
