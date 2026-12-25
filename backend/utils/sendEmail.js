const nodemailer = require("nodemailer");
const createToken = require("./createToken");

// ✅ Transporter
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.NODEMAILER_EMAIL,
    pass: process.env.NODEMAILER_PASSWORD,
  },
});

const sendResetLink = async (mailOption) => {
  return await transporter.sendMail(mailOption);
};

module.exports = sendResetLink;
