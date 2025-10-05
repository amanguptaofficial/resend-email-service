import dotenv from 'dotenv';
dotenv.config();

const envConfig = {
    PORT: process.env.PORT || 3000,
    RERESEND_API_KEY: process.env.RESEND_API_KEY,
    DEFAULT_FROM_EMAIL: process.env.DEFAULT_FROM_EMAIL
}

export default envConfig;