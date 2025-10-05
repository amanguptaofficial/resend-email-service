import { Resend } from 'resend';
import envConfig from './config.js'

console.log("Resend API Key:", envConfig.RERESEND_API_KEY); // Debugging line to check if the API key is loaded correctly
const resend = new Resend(envConfig.RERESEND_API_KEY);

export const sendEmail = async ({
    to,
    cc,
    subject,
    text,
    html,
    from = envConfig.DEFAULT_FROM_EMAIL,
}) => {
    try {
        const emailData = {
            from,
            to,
            subject,
            text,
            html,
        };

        if (cc) {
            emailData.cc = cc;
        }

        const response = await resend.emails.send(emailData);
        console.log("✅ Email sent successfully:", response);
        return response;
    } catch (error) {
        console.error("❌ Error sending email:", error);
        throw error;
    }
};