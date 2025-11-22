const express = require("express");
const cors = require("cors");
const nodemailer = require("nodemailer");
require("dotenv").config();

const app = express();
app.use(cors({ origin: "*" }));
app.use(express.json());

// ✅ Gmail transporter with .env variables
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER, // your Gmail (auth email)
    pass: process.env.GMAIL_PASS, // your Gmail app password
  },
});

// Health check
app.get("/", (_req, res) => res.send("Server is running"));

// POST endpoint to send email
app.post("/send-email", async (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      message,
      from_name,
      from_email,
      phone_number,
      requirement,
    } = req.body;

    const userName = (name || from_name || "").trim() || "Unspecified";
    const userEmail = (email || from_email || "").trim();
    const userPhone = (phone || phone_number || "").trim() || "Unspecified";
    const userMessage =
      (message || requirement || "").trim() || "No message provided";

    if (!userEmail) {
      return res
        .status(400)
        .json({ error: "Customer email is missing in the payload." });
    }

    const mailOptions = {
      from: process.env.GMAIL_USER, // Gmail auth email
      to: process.env.GMAIL_USER, // You receive the details
      replyTo: userEmail, // Reply goes to customer
      subject: `New Contact: ${userName}`, // ✅ use backticks
      text: `You have a new contact form submission:\n\n
        Name: ${userName}\n
        Email: ${userEmail}\n
        Phone: ${userPhone}\n
        Message: ${userMessage}`, // ✅ use backticks
      html: `
        <h3>New Contact Form Submission</h3>
        <p><strong>Name:</strong> ${userName}</p>
        <p><strong>Email:</strong> ${userEmail}</p>
        <p><strong>Phone:</strong> ${userPhone}</p>
        <p><strong>Message:</strong><br/>${userMessage.replace(
          /\n/g,
          "<br/>"
        )}</p>
      `,
    };

    await transporter.sendMail(mailOptions);
    return res.status(200).json({ success: true, message: "Email sent" });
  } catch (err) {
    console.error("Send email error:", err);
    return res.status(500).json({ success: false, error: err.message });
  }
});

const PORT = 5000;
app.listen(PORT, () =>
  console.log(`Server running at http://localhost:${PORT}`)
);
