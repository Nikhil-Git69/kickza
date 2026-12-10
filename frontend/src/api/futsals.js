import { api } from "./client";
import { getSlotsByCourt } from "./timeslots";
export const getFutsals = (city) =>
  api(city ? `/futsals?city=${encodeURIComponent(city)}` : "/futsals");
export const getFutsalById = (id) => api(`/futsals/${id}`);
export const getCourtsByFutsal = (futsalId) => api(`/courts/courtsByFutsal/${futsalId}`);
export const getMyFutsals = () => api("/futsals/my-futsals");
export const createFutsal = (body) => api("/futsals", { method: "POST", body });
export const updateFutsal = (id, body) => api(`/futsals/${id}`, { method: "PUT", body });
export const deleteFutsal = (id) => api(`/futsals/${id}`, { method: "DELETE" });
export const createCourt = (body) => api("/courts", { method: "POST", body });
export const updateCourt = (id, body) => api(`/courts/${id}`, { method: "PUT", body });
export const deleteCourt = (id) => api(`/courts/${id}`, { method: "DELETE" });

export const getPriceRange = async (futsalId) => {
  const courts = await getCourtsByFutsal(futsalId);
  const results = await Promise.all(courts.data.map((c) => getSlotsByCourt(c._id)));
  const prices = results.flatMap((r) => r.data.map((s) => s.price));
  if (prices.length === 0) return null;
  return { min: Math.min(...prices), max: Math.max(...prices) };
};
