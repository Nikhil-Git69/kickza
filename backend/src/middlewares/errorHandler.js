import config from "../utils/config.js";

const errorHandler = (err, req, res, next) => {
    let statusCode = err.statusCode || 500;
    let message = err.message;

    if (err.name === "ValidationError") {
        statusCode = 400;
        message = Object.values(err.errors).map((e) => e.message).join(", ");
    }

    if (err.code === 11000) {
        statusCode = 409;
        message = "Already exists!";
    }

    if (err.name === "CastError") {
        statusCode = 400;
        message = "Invalid id!";
    }

    if (statusCode >= 500 && config.nodeEnv !== "development") {
        message = "Internal server error";
    }

    if (err.name === "MulterError") {
    statusCode = 400;
    message = err.message;
}

    return res.status(statusCode).json({
        statusCode,
        message,
        error: config.nodeEnv === "development" ? err.stack : null,
    });
};

export default errorHandler;