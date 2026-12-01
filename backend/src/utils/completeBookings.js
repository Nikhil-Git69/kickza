import Booking from "../models/Booking.js";
import { slotEndAsDate, nepalToday } from "./dateUtils.js";

export const completeFinishedBookings = async () => {
    const candidates = await Booking.find({
        status: "confirmed",
        date: { $lte: nepalToday() },
    }).select("date slots");

    const now = Date.now();
    const finishedIds = candidates
        .filter((b) => {
            const lastSlot = b.slots[b.slots.length - 1];
            return slotEndAsDate(b.date, lastSlot.endTime).getTime() <= now;
        })
        .map((b) => b._id);

    if (finishedIds.length > 0) {
        await Booking.updateMany(
            { _id: { $in: finishedIds }, status: "confirmed" },
            { status: "completed" }
        );
    }
};

export default completeFinishedBookings;