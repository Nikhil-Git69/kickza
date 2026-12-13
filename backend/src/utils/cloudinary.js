import { v2 as cloudinary } from "cloudinary";
import config from "./config.js";

cloudinary.config({
    cloud_name: config.cloudinaryCloudName,
    api_key: config.cloudinaryApiKey,
    api_secret: config.cloudinaryApiSecret,
});

export const uploadImage = (file) =>
    new Promise((resolve, reject) => {
        cloudinary.uploader
            .upload_stream({ folder: "kickza/futsals", resource_type: "image" }, (err, result) => {
                if (err) return reject(err);
                resolve({ url: result.secure_url, publicId: result.public_id });
            })
            .end(file.buffer);
    });

export const deleteImages = (publicIds) =>
    Promise.all(publicIds.map((id) => cloudinary.uploader.destroy(id).catch(() => {}))); 