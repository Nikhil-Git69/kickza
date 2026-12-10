import { api } from "./client";

export const initiatePayment = (bookingId, method) =>
  api("/payments/initiate", { method: "POST", body: { bookingId, method } });
export const verifyPayment = (data) =>
  api("/payments/verify", { method: "POST", body: { data } });
export const getMyPayments = () => api("/payments/my");
