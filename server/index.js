import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import nodemailer from 'nodemailer';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Simple in-memory IP rate limiter (max 5 requests per 15 minutes)
const rateMap = new Map();
const WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS = 5;

function rateLimiter(req, res, next) {
  const ip = req.ip || req.socket.remoteAddress || 'unknown';
  const now = Date.now();
  const record = rateMap.get(ip);

  if (!record || now - record.start > WINDOW_MS) {
    rateMap.set(ip, { start: now, count: 1 });
    return next();
  }

  if (record.count >= MAX_REQUESTS) {
    return res.status(429).json({
      error: 'Too many requests. Please wait a few minutes before trying again.',
    });
  }

  record.count += 1;
  return next();
}

app.use(
  cors({
    origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  })
);
app.use(express.json({ limit: '50kb' }));

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.post('/api/contact', rateLimiter, async (req, res) => {
  try {
    const { name, email, subject, message, website } = req.body || {};

    // Honeypot check
    if (website && String(website).trim() !== '') {
      return res.status(200).json({ success: true });
    }

    if (!name || String(name).trim().length < 2) {
      return res.status(400).json({ error: 'Please provide your full name.' });
    }
    if (!email || !EMAIL_REGEX.test(String(email).trim())) {
      return res.status(400).json({ error: 'Please provide a valid email address.' });
    }
    if (!subject || String(subject).trim().length < 3) {
      return res.status(400).json({ error: 'Please provide a subject.' });
    }
    if (!message || String(message).trim().length < 10) {
      return res.status(400).json({ error: 'Message must be at least 10 characters.' });
    }

    const { SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASS, CONTACT_RECEIVER_EMAIL } =
      process.env;

    if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
      return res.status(503).json({
        error: 'Email service is not configured on the server yet.',
      });
    }

    const transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT || 587),
      secure: SMTP_SECURE === 'true',
      auth: {
        user: SMTP_USER,
        pass: SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: `"Portfolio Contact" <${SMTP_USER}>`,
      replyTo: String(email).trim(),
      to: CONTACT_RECEIVER_EMAIL || SMTP_USER,
      subject: `[Portfolio] ${String(subject).trim()}`,
      text: [
        `Name: ${String(name).trim()}`,
        `Email: ${String(email).trim()}`,
        `Subject: ${String(subject).trim()}`,
        '',
        String(message).trim(),
      ].join('\n'),
    });

    return res.status(200).json({ success: true, message: 'Message delivered successfully.' });
  } catch (err) {
    console.error('Contact endpoint error:', err);
    return res.status(500).json({
      error: 'Failed to send message. Please try again later.',
    });
  }
});

app.listen(PORT, () => {
  console.log(`Portfolio contact server listening on http://localhost:${PORT}`);
});
