import mongoose from "mongoose";

const futsalSchema = new mongoose.Schema(
    {
        name: { type: String, required: true, trim: true },
        description: { type: String, trim: true, default: "" },
        // phone: { type: String, required: true, trim: true },
        address: { type: String, required: true, trim: true },
        city: { type: String, required: true, trim: true },
        owner: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            index: true,
        },
        images: {
            type: [{ url: { type: String, required: true }, publicId: { type: String, required: true }, _id: false }],
            default: [],
            validate: {
                validator: (arr) => arr.length <= 3,
                message: "A futsal can have at most 3 images",
            },
        },
        isActive: { type: Boolean, default: true },
    },
    { timestamps: true }
);

const Futsal = mongoose.model("Futsal", futsalSchema);

export default Futsal;
