import crypto from "crypto";
import config from "./config.js";

const sign = (message) =>
    crypto.createHmac("sha256", config.esewaSecretKey).update(message).digest("base64");

export const buildEsewaPayload = (payment) => {
    const total = payment.amount;
    const message = `total_amount=${total},transaction_uuid=${payment.transactionId},product_code=${config.esewaProductCode}`;

    return {
        amount: total,
        tax_amount: 0,
        total_amount: total,
        transaction_uuid: payment.transactionId,
        product_code: config.esewaProductCode,
        product_service_charge: 0,
        product_delivery_charge: 0,
        success_url: `${config.clientUrl}/payment/success`,
        failure_url: `${config.clientUrl}/payment/failure`,
        signed_field_names: "total_amount,transaction_uuid,product_code",
        signature: sign(message),
    };
};

export const decodeEsewaData = (data) => {
    try {
        return JSON.parse(Buffer.from(data, "base64").toString("utf8"));
    } catch {
        return null;
    }
};

export const isValidEsewaSignature = (decoded) => {
    if (!decoded || typeof decoded.signature !== "string" || typeof decoded.signed_field_names !== "string") {
        return false;
    }
    const message = decoded.signed_field_names
        .split(",")
        .map((name) => `${name}=${decoded[name]}`)
        .join(",");

    const expected = Buffer.from(sign(message));
    const received = Buffer.from(decoded.signature);
    return expected.length === received.length && crypto.timingSafeEqual(expected, received);
};

export const fetchEsewaStatus = async (payment) => {
    const params = new URLSearchParams({
        product_code: config.esewaProductCode,
        total_amount: String(payment.amount),
        transaction_uuid: payment.transactionId,
    });

    const res = await fetch(`${config.esewaStatusUrl}?${params}`);
    if (!res.ok) {
        return null;
    }
    return res.json();
};

