import dotenv from 'dotenv'
dotenv.config()
const config = Object.freeze({  
    port: process.env.PORT || 3000,
    dbURI: process.env.MONGO_URI,
    nodeEnv: process.env.NODE_ENV || "development",
    accessTokenSecret: process.env.JWT_SECRET,
    esewaProductCode: process.env.ESEWA_PRODUCT_CODE,
    esewaSecretKey: process.env.ESEWA_SECRET_KEY,
    esewaPaymentUrl: process.env.ESEWA_PAYMENT_URL,
    esewaStatusUrl: process.env.ESEWA_STATUS_URL,
    clientUrl: process.env.CLIENT_URL,
    cloudinaryCloudName: process.env.CLOUDINARY_CLOUD_NAME,
    cloudinaryApiKey: process.env.CLOUDINARY_API_KEY,
    cloudinaryApiSecret: process.env.CLOUDINARY_API_SECRET,
})

export default config