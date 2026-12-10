import { api } from "./client";

export const getSlotsForDate = (courtId, date) =>
  api(`/timeslots/slotsByCourt/${courtId}?date=${date}`);
export const getSlotsByCourt = (courtId) => api(`/timeslots/slotsByCourt/${courtId}`);
export const createTimeSlot = (body) => api("/timeslots", { method: "POST", body });
export const deleteTimeSlot = (id) => api(`/timeslots/${id}`, { method: "DELETE" });
