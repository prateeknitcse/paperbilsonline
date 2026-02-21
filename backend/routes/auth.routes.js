const express = require("express");
const router = express.Router();
const Bill = require("../models/Bill");
const jwt = require("jsonwebtoken");
const twilio = require("twilio");

const client = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
);

let otpStore = {};
router.post("/send-otp", async (req, res) => {
  const { mobile } = req.body;

  if (!mobile) {
    return res.status(400).json({ message: "Mobile number required" });
  }
  const billExists = await Bill.findOne({ mobile });
  if (!billExists) {
    return res
      .status(404)
      .json({ message: "No bills found for this mobile number" });
  }
  const otp = Math.floor(100000 + Math.random() * 900000);
  otpStore[mobile] = otp;

  try {
    const message = await client.messages.create({
      body: `Your OTP for Digital Bill login is ${otp}`,
      from: process.env.TWILIO_PHONE,
      to: `+91${mobile}`,
    });

    console.log("✅ OTP sent via Twilio. SID:", message.sid);

    res.json({ message: "OTP sent successfully" });
  } catch (err) {
    console.error("❌ Twilio Error:", err.message);
    res.status(500).json({ message: "Failed to send OTP" });
  }
});
router.post("/verify-otp", (req, res) => {
  const { mobile, otp } = req.body;

  if (otpStore[mobile] != otp) {
    return res.status(400).json({ message: "Invalid OTP" });
  }

  delete otpStore[mobile];

  const token = jwt.sign({ mobile }, process.env.JWT_SECRET, {
    expiresIn: "1d",
  });

  res.json({ token });
});

module.exports = router;
