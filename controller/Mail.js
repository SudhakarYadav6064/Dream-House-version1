const express = require("express");
const nodemailer = require("nodemailer");

const Mail = express.Router();

function transporter() {
    if (process.env.MAIL_USER && process.env.MAIL_PASS) {
        return nodemailer.createTransport({
            service: "gmail",
            auth: { user: process.env.MAIL_USER, pass: process.env.MAIL_PASS },
        });
    }
    return null;
}

function send(res, subject, html, email) {
    const transport = transporter();
    if (!transport) {
        console.log(`[mail:not-sent] to=${email} subject="${subject}"`);
        return res.json({ message: "Email skipped. Set MAIL_USER and MAIL_PASS to send it." });
    }
    transport.sendMail(
        { from: process.env.MAIL_USER, to: email, subject, html },
        (error, info) => {
            if (error) console.log(error);
            else console.log("Email sent: " + info.response);
        }
    );
    res.json({ message: "Email queued" });
}

Mail.post("/loginmail", (req, res) => {
    const { name, email } = req.body;
    if (!email) return res.status(400).json({ error: "email is required" });
    send(
        res,
        "Successfully logged in to your Dream House account",
        `<h2>Hello ${name || "there"}</h2><p>You are signed in to Dream House. You can add a property or browse the latest listings.</p><p>Best regards<br>Dream House<br>Admin: Sudhakar Yadav</p>`,
        email
    );
});

Mail.post("/signupmail", (req, res) => {
    const { name, email } = req.body;
    if (!email) return res.status(400).json({ error: "email is required" });
    send(
        res,
        "Welcome to Dream House",
        `<h2>Hello ${name || "there"}</h2><p>Welcome to Dream House. Your account is ready, and you can list a home or search the properties already on the site.</p><p>Best regards<br>Dream House<br>Admin: Sudhakar Yadav</p>`,
        email
    );
});

module.exports = Mail;
