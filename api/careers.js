import nodemailer from 'nodemailer';
import multer from 'multer';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
});

function runMiddleware(req, res, fn) {
  return new Promise((resolve, reject) => {
    fn(req, res, (result) => {
      if (result instanceof Error) return reject(result);
      return resolve(result);
    });
  });
}

async function sendHrAlert({ position, name, email, phone, experience, availability, notes, file }) {
  const recipient = process.env.CAREERS_ALERT_EMAIL || process.env.ADMIN_ALERT_EMAIL;
  if (!recipient || !process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS) {
    console.warn('Careers alert email skipped: missing CAREERS_ALERT_EMAIL or SMTP_* env vars.');
    return;
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 465),
    secure: process.env.SMTP_SECURE !== 'false',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  await transporter.sendMail({
    from: `"VVK Industries Careers" <${process.env.SMTP_USER}>`,
    to: recipient,
    replyTo: email,
    subject: `New Job Application: ${position} - ${name}`,
    text: [
      `Position: ${position}`,
      `Candidate Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      `Experience: ${experience}`,
      `Availability: ${availability}`,
      `Notes: ${notes || 'N/A'}`,
    ].join('\n'),
    attachments: file
      ? [{ filename: file.originalname, content: file.buffer, contentType: file.mimetype }]
      : [],
  });
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    await runMiddleware(req, res, upload.single('attachment'));
    const { Position = 'VMC Programmer cum Operator', Name, Email, Phone, Experience, Availability, Notes } = req.body || {};

    // Non-blocking / best-effort email alert
    sendHrAlert({
      position: Position,
      name: Name,
      email: Email,
      phone: Phone,
      experience: Experience,
      availability: Availability,
      notes: Notes,
      file: req.file,
    }).catch((err) => {
      console.error('HR email alert failed (non-blocking):', err);
    });

    return res.status(200).json({ ok: true, message: 'Application received' });
  } catch (err) {
    console.error('Careers submission error:', err);
    return res.status(500).json({ error: 'Failed to process application' });
  }
}
