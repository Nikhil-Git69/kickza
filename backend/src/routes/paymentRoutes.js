import express from "express";
import { initiatePayment, verifyPayment, getMyPayments } from "../controllers/paymentController.js";
import isVerifiedUser from "../middlewares/authMiddleware.js";
import { isCustomer } from "../middlewares/roleMiddleware.js";

const router = express.Router();

router.post("/initiate", isVerifiedUser, isCustomer, initiatePayment);

router.post("/verify", isVerifiedUser, isCustomer, verifyPayment);

router.get("/my", isVerifiedUser, isCustomer, getMyPayments);
export default router;