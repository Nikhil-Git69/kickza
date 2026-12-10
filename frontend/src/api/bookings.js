import { api } from "./client";

export const createBooking = (courtId, date, slotIds) =>
  api("/bookings", { method: "POST", body: { courtId, date, slotIds } });
export const getMyBookings = (status) =>
  api(status ? `/bookings/my?status=${status}` : "/bookings/my");
export const getBookingById = (id) => api(`/bookings/${id}`);
export const cancelBooking = (id) => api(`/bookings/${id}/cancel`, { method: "PATCH" });
export const getVendorBookings = (query = "") => api(`/bookings/vendor${query}`);
