import mongoose from "mongoose";
import createHttpError from "http-errors";
import Payment from "../models/Payment.js";
import Booking from "../models/Booking.js";
import config from "../utils/config.js";
import { buildEsewaPayload, decodeEsewaData, isValidEsewaSignature, fetchEsewaStatus } from "../utils/esewa.js";
const ALLOWED_METHODS = ["esewa", "khalti"];



const initiatePayment = async (req, res, next) => {
    try {
        const { bookingId, method } = req.body;
        if (!bookingId || !method) {
            return next(createHttpError(400, "bookingId and method are required!"));
        }
        if (typeof bookingId !== "string" || typeof method !== "string") {
        return next(createHttpError(400, "bookingId and method must be strings!"));
        }
        if (!mongoose.Types.ObjectId.isValid(bookingId)) {
        
        return next(createHttpError(400, "Invalid booking id!"));
        }
        if (!ALLOWED_METHODS.includes(method)) {
        return next(createHttpError(400, "Method must be esewa or khalti!"));
    }
        await Booking.updateMany(
         { status: "pending", expiresAt: { $lt: new Date() } },
         { status: "expired" }
    );

        const booking = await Booking.findById(bookingId);

        if (!booking) {
            throw createHttpError(404, "Booking not found");
        }
        if(booking.user.toString() !== req.user._id.toString()){
            throw createHttpError(403, "You are not authorized to make payment for this booking");
        }
        if (booking.status !== "pending" || booking.expiresAt <= new Date()) {
            throw createHttpError(400, "This booking is no longer awaiting payment!");
        } 

       
        let payment = await Payment.findOne({
            booking: booking._id,
            paymentMethod: method,
            status: "pending",
        });
        
        if (!payment) {
            payment = await Payment.create({
                user: req.user._id,
                booking: booking._id,
                amount: booking.totalPrice,
                paymentMethod: method,
                transactionId: `${booking._id}-${Date.now()}`,
            });
        }
        
                const response = { success: true, data: payment };

        if (method === "esewa") {
            response.esewa = {
                url: config.esewaPaymentUrl,
                payload: buildEsewaPayload(payment),
            };
        }

        res.status(201).json(response);

    }
    catch (error) {
        next(error);
    }

}
const verifyPayment = async (req, res, next) => {
    try {
        const { data } = req.body;

        if (!data || typeof data !== "string") {
            return next(createHttpError(400, "data is required!"));
        }

        const decoded = decodeEsewaData(data);
        if (!decoded || !isValidEsewaSignature(decoded)) {
            return next(createHttpError(400, "Invalid payment data!"));
        }

        const payment = await Payment.findOne({ transactionId: decoded.transaction_uuid });
        if (!payment) {
            return next(createHttpError(404, "Payment not found!"));
        }
        if (payment.user.toString() !== req.user._id.toString()) {
            return next(createHttpError(403, "This is not your payment!"));
        }

        // already verified (page refresh, double call): just report success
        if (payment.status === "completed") {
            return res.status(200).json({ success: true, message: "Payment already verified!", data: payment });
        }
        if (payment.status !== "pending") {
            return next(createHttpError(400, `Payment is ${payment.status}!`));
        }

        // ask eSewa directly, never trust the redirect alone
        const esewaStatus = await fetchEsewaStatus(payment);
        if (
            !esewaStatus ||
            esewaStatus.status !== "COMPLETE" ||
            Number(esewaStatus.total_amount) !== payment.amount
        ) {
            payment.status = "failed";
            payment.gatewayResponse = { redirect: decoded, status: esewaStatus };
            await payment.save();
            return next(createHttpError(400, "Payment could not be verified!"));
        }

        // money was taken: try to confirm the booking
        let booking = null;
        try {
            booking = await Booking.findOneAndUpdate(
                { _id: payment.booking, status: { $in: ["pending", "expired"] } },
                { status: "confirmed", $unset: { expiresAt: 1 } },
                { new: true }
            );
        } catch (error) {
            if (error.code !== 11000) throw error; // 11000: someone else now holds the slot
        }

        payment.gatewayResponse = { redirect: decoded, status: esewaStatus };

        if (!booking) {
            // paid, but the slot is gone: a refund is owed
            payment.status = "refund_pending";
            await payment.save();
            return next(createHttpError(409, "Payment received, but the slot is no longer available. A refund will be processed."));
        }

        payment.status = "completed";
        await payment.save();

        res.status(200).json({ success: true, message: "Payment verified, booking confirmed!", data: { payment, booking } });
    } catch (error) {
        next(error);
    }
};

const getMyPayments = async (req, res, next) => {
    try {
        const filter = { user: req.user._id };
        if (req.query.status !== undefined) {
            filter.status = String(req.query.status);
        }

        const payments = await Payment.find(filter)
            .select("booking amount status paymentMethod transactionId createdAt")
            .populate({
                path: "booking",
                select: "date slots court futsal status",
                populate: [
                    { path: "futsal", select: "name city" },
                    { path: "court", select: "name" },
                ],
            })
            .sort({ createdAt: -1 });

        res.status(200).json({ success: true, data: payments });
    } catch (error) {
        next(error);
    }
};

export { initiatePayment, verifyPayment, getMyPayments };