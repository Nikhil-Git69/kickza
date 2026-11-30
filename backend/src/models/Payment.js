import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema(
  {
      user: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "User",
                required: true,
                index: true,
            },
        booking: {  
            type: mongoose.Schema.Types.ObjectId,
            ref: "Booking",
            required: true,
        },
        amount: {
            type: Number,
            required: true, 
            min: 0,
        },
        status: {
            type: String,
            enum: ["pending", "completed", "failed",
                 "refund_pending","refunded"],
            default: "pending",
        },
        paymentMethod: {
            type: String,
            enum: ["esewa","khalti"],
            required: true,
        },
        transactionId: {
            type: String,
            required: true,
            unique: true,
        },
        gatewayResponse: { type: mongoose.Schema.Types.Mixed, 
            select: false },
    },
    { timestamps: true }
);

paymentSchema.index(
    { booking: 1 },
    { unique: true, partialFilterExpression: { status: "completed" } }
);

export default mongoose.model("Payment", paymentSchema);