import nodemailer from "nodemailer";

export const sendEmail = async (Option) => {
  // Create transporter with proper Gmail configuration
  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true, // Use SSL
    service: "gmail",
    auth: {
      user: process.env.SMTP_MAIL,
      pass: process.env.SMTP_PASSWORD,
    },
  });

  const mailOption = {
    from: `"Gym Website" <${process.env.SMTP_MAIL}>`,
    to: Option.email,
    subject: Option.subject,
    text: Option.message,
    replyTo: Option.userEmail || process.env.SMTP_MAIL,
  };

  try {
    await transporter.sendMail(mailOption);
    console.log("✅ Email sent successfully to:", Option.email);
  } catch (error) {
    console.error("❌ Email sending failed:", error.message);
    throw error;
  }
};
