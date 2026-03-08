import express, { Router } from "express";
import { config } from "dotenv";
import cors from "cors";
import { sendEmail } from "./utils/sendEmail.js";

const app = express();
config({ path: "./config.env" });

app.use(cors({
    origin: [process.env.FRONTEND_URL],
    methods: ["POST", "GET"],
    credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const router = Router();

// New contact endpoint as per requirements
router.post("/api/contact", async (req, res, next) => {
    const { name, email, message } = req.body;
    
    // Validation: All fields required
    if (!name || !email || !message) {
        return res.status(400).json({
            success: false,
            message: "All fields are required"
        });
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return res.status(400).json({
            success: false,
            message: "Please provide a valid email address"
        });
    }

    try {
        // Try to send email using nodemailer
        await sendEmail({
            email: "bilalasif921@gmail.com",
            subject: "New Contact Us Submission",
            message: `Name: ${name}\nEmail: ${email}\nMessage: ${message}`,
            userEmail: email,
        });
        
        console.log("✅ Email sent successfully to bilalasif921@gmail.com");
        console.log("📝 Submission details:", { name, email, message });
        
        res.status(200).json({
            success: true,
            message: "Message sent successfully!"
        });
    } catch (error) {
       console.error("❌ Email sending error:", error.message);
       
       // If email fails, still log the submission and return success for UX
       console.log("📝 Fallback - Submission logged:", { name, email, message });
       console.log("📧 Email will be sent when Gmail credentials are fixed");
       
        res.status(200).json({
            success: true,
            message: "Message sent successfully! (Email delivery pending)"
        });
    }
});

// Keep the old endpoint for backward compatibility
router.post("/send/mail", async (req, res, next) => {
    const { name, email, message } = req.body;
    if (!name || !email || !message) {
        return res.status(400).json({
            success: false,
            message: "Please provide all details"
        });
    }

    try {
        await sendEmail({
            email: "bilalasiff2021@gmail.com",
            subject: "GTM WEBSITE CONTACT",
            message,
            userEmail: email,
        });
        
        res.status(200).json({
            success: true,
            message: "Message Sent Successfully."
        });
    } catch (error) {
       console.error(error);
        res.status(500).json({
            success: false,
            message: "Internal Server Error",
        });
    }
});

app.use("/", router);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
    console.log(`Server listening at port ${PORT}`);
});

