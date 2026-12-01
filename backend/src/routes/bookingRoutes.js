import express from "express";
import {
    createBooking,
    getMyBookings,
    cancelBooking,
    getVendorBookings,
    getBookingById
} from "../controllers/bookingController.js";
import isVerifiedUser from "../middlewares/authMiddleware.js";
import { isCustomer, isVendor } from "../middlewares/roleMiddleware.js";

const router = express.Router();

router.post("/", isVerifiedUser, isCustomer, createBooking);
router.get("/my", isVerifiedUser, isCustomer, getMyBookings);  
router.get("/vendor", isVerifiedUser, isVendor, getVendorBookings);
router.get("/:id", isVerifiedUser, getBookingById);
router.patch("/:id/cancel", isVerifiedUser, isCustomer, cancelBooking);
export default router;