const express = require("express");
const cors = require("cors");
const nodemailer = require("nodemailer");

const app = express();
app.use(cors());
app.use(express.json());

// ====== EMAIL CONFIG ======
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "your-email@gmail.com",        // your email
    pass: "your-app-password"            // Gmail App Password (NOT normal password)
  }
});

// ====== API ROUTE ======
app.post("/send-email", async (req, res) => {
  const { name, email, message } = req.body;

  try {
    await transporter.sendMail({
      from: `"Website Contact" <your-email@gmail.com>`,
      to: "your-email@gmail.com",
      subject: `New Enquiry from ${name}`,
      html: `
        <h2>New Contact Message</h2>
        <p><b>Name:</b> ${name}</p>
        <p><b>Email:</b> ${email}</p>
        <p><b>Message:</b> ${message}</p>
      `
    });

    res.status(200).json({ success: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false });
  }
});

// ====== SERVER ======
app.listen(5000, () => {
  console.log("Server running on port 5000");
});