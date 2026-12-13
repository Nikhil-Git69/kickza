import Futsal from "../models/Futsal.js";
import createHttpError from "http-errors";
import mongoose from "mongoose";

import { uploadImage, deleteImages } from "../utils/cloudinary.js";

const MAX_IMAGES = 3;



const createFutsal = async (req, res, next) => {
    let uploaded = [];
    try {
        const { name, description, address, city } = req.body;

        if (!name || !address || !city) {
            return next(createHttpError(400, "Name, address and city are required!"));
        }

        uploaded = await Promise.all((req.files || []).map(uploadImage));

        const futsal = await Futsal.create({
            name, description, address, city,
            owner: req.user._id,
            images: uploaded,
        });

        res.status(201).json({ success: true, message: "Futsal created!", data: futsal });
    } catch (error) {
        await deleteImages(uploaded.map((i) => i.publicId));
        if (error.code === 11000) {
            return next(createHttpError(409, "A futsal with this name already exists!"));
        }
        next(error);
    }
};


const getAllFutsals = async (req, res, next) => {
    try {
        const filter = { isActive: true };
        if (req.query.city) {
            filter.city = String(req.query.city);
        }

        const futsals = await Futsal.find(filter).sort({ createdAt: -1 }).select("-owner -images.publicId");

        res.status(200).json({ success: true, data: futsals });
    } catch (error) {
        next(error);
    }
};

const getMyFutsals = async (req, res, next) => {
    try {
        const futsals = await Futsal.find({
            owner: req.user._id,
            isActive: true,
        }).sort({ createdAt: -1 });

        res.status(200).json({ success: true, data: futsals });
    } catch (error) {
        next(error);
    }
};

const getFutsalById = async (req, res, next) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return next(createHttpError(400, "Invalid Futsal Id!"));
        }

        const futsal = await Futsal.findOne({ _id: id, isActive: true }).populate(
            "owner",
            "name phone"
        );

        if (!futsal) {
            return next(createHttpError(404, "Futsal not found!"));
        }

        res.status(200).json({ success: true, data: futsal });
    } catch (error) {
        next(error);
    }
};

const updateFutsal = async (req, res, next) => {
    let uploaded = [];
    try {
        const { id } = req.params;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return next(createHttpError(400, "Invalid Futsal Id!"));
        }

        const futsal = await Futsal.findOne({ _id: id, isActive: true });
        if (!futsal) return next(createHttpError(404, "Futsal not found!"));
        if (futsal.owner.toString() !== req.user._id.toString()) {
            return next(createHttpError(403, "You can only edit your own futsal!"));
        }

        const toRemove = [].concat(req.body.removeImages || []).map(String); // publicIds
        if (!toRemove.every((p) => futsal.images.some((i) => i.publicId === p))) {
            return next(createHttpError(400, "Unknown image to remove!"));
        }

        const remaining = futsal.images.filter((i) => !toRemove.includes(i.publicId));
        const incoming = req.files || [];
        if (remaining.length + incoming.length > MAX_IMAGES) {
            return next(createHttpError(400, `A futsal can have at most ${MAX_IMAGES} images!`));
        }

        uploaded = await Promise.all(incoming.map(uploadImage));
        futsal.images = [...remaining, ...uploaded];

        for (const field of ["name", "description", "address", "city"]) {
            if (req.body[field] !== undefined) futsal[field] = req.body[field];
        }

        await futsal.save();
        await deleteImages(toRemove);

        res.status(200).json({ success: true, message: "Futsal updated!", data: futsal });
    } catch (error) {
        await deleteImages(uploaded.map((i) => i.publicId));
        if (error.code === 11000) {
            return next(createHttpError(409, "A futsal with this name already exists!"));
        }
        next(error);
    }
};
const deleteFutsal = async (req, res, next) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return next(createHttpError(400, "Invalid Futsal Id!"));
        }

        const futsal = await Futsal.findOne({ _id: id, isActive: true });

        if (!futsal) {
            return next(createHttpError(404, "Futsal not found!"));
        }

        // const isOwner = futsal.owner.toString() === req.user._id.toString();
        // const isAdminUser = req.user.role === "admin";
        if (futsal.owner.toString() !== req.user._id.toString()) {
            return next(createHttpError(403, "You can only delete your own futsal!"));
        }
        futsal.isActive = false;
        await futsal.save();

        res.status(200).json({
            success: true,
            message: "Futsal deleted!",
        });
    } catch (error) {
        next(error);
    }
};

export { createFutsal, getAllFutsals, getMyFutsals, getFutsalById, updateFutsal, deleteFutsal };


