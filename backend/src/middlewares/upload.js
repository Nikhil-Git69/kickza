import multer from "multer";
import path from "path";
import crypto from "crypto";
import fs from "fs";
import createHttpError from "http-errors";

const UPLOAD_DIR = "uploads/futsals";
fs.mkdirSync(UPLOAD_DIR, { recursive: true });

const ALLOWED = {
    "image/jpeg": ".jpg",
    "image/png": ".png",
    "image/webp": ".webp",
};

const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, UPLOAD_DIR),
    filename: (req, file, cb) => {
            cb(null, crypto.randomUUID() + ALLOWED[file.mimetype]);
    },
});

const upload = multer({
    storage,
    limits: { fileSize: 2 * 1024 * 1024, files: 3 },
    fileFilter: (req, file, cb) => {
        if (!ALLOWED[file.mimetype]) {
            return cb(createHttpError(400, "Only JPG, PNG or WebP images are allowed!"));
        }
        cb(null, true);
    },
});

export default upload;
export { UPLOAD_DIR };