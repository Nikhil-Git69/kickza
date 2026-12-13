import multer from "multer";
import createHttpError from "http-errors";

const ALLOWED = ["image/jpeg", "image/png", "image/webp"];

const upload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 2 * 1024 * 1024, files: 3 },
    fileFilter: (req, file, cb) => {
        if (!ALLOWED.includes(file.mimetype)) {
            return cb(createHttpError(400, "Only JPG, PNG or WebP images are allowed!"));
        }
        cb(null, true);
    },
});

export default upload;