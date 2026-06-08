# Sending Email with Express

## Setup

```bash
npm install nodemailer dotenv
```

```bash
# .env
EMAIL_USER=myapp@gmail.com
EMAIL_PASS=xxxx xxxx xxxx xxxx   # Gmail App Password
```

## Email Service Module

```js
// utils/emailService.js
const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

const sendEmail = async ({ to, subject, html }) => {
  return transporter.sendMail({
    from: `"My App" <${process.env.EMAIL_USER}>`,
    to,
    subject,
    html
  });
};

module.exports = sendEmail;
```

## Email Templates

```js
// utils/emailTemplates.js
exports.welcomeTemplate = (name) => `
  <div style="font-family:sans-serif;max-width:600px;margin:auto">
    <h2>Welcome, ${name}! 🎉</h2>
    <p>Thanks for joining. You're all set up.</p>
    <a href="https://myapp.com/dashboard"
       style="background:#4f46e5;color:#fff;padding:12px 24px;
              border-radius:6px;text-decoration:none;display:inline-block">
      Go to Dashboard
    </a>
  </div>
`;

exports.resetTemplate = (link) => `
  <div style="font-family:sans-serif;max-width:600px;margin:auto">
    <h2>Reset Your Password</h2>
    <p>Click below (expires in 1 hour):</p>
    <a href="${link}"
       style="background:#dc2626;color:#fff;padding:12px 24px;
              border-radius:6px;text-decoration:none;display:inline-block">
      Reset Password
    </a>
    <p>If you didn't request this, ignore this email.</p>
  </div>
`;
```

## Express Routes with Email

```js
const sendEmail = require('./utils/emailService');
const { welcomeTemplate, resetTemplate } = require('./utils/emailTemplates');

// Register → send welcome email
app.post('/auth/register', async (req, res) => {
  const { name, email, password } = req.body;

  const hashedPw = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email, password: hashedPw });

  // Send welcome (non-blocking)
  sendEmail({
    to: email,
    subject: 'Welcome to MyApp!',
    html: welcomeTemplate(name)
  }).catch(console.error);

  res.status(201).json({ message: 'Registered! Check your email.' });
});

// Forgot password → send reset link
app.post('/auth/forgot-password', async (req, res) => {
  const user = await User.findOne({ email: req.body.email });
  if (!user) return res.json({ message: 'If that email exists, we sent a link.' });

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });
  const resetLink = `https://myapp.com/reset-password?token=${token}`;

  await sendEmail({
    to: user.email,
    subject: 'Password Reset Request',
    html: resetTemplate(resetLink)
  });

  res.json({ message: 'Reset link sent!' });
});
```

## Email Queue Pattern (Production)

```js
// For high volume → use a queue (Bull/BullMQ)
// Simple fire-and-forget pattern:

async function sendEmailSafe(options) {
  try {
    await sendEmail(options);
    console.log(`Email sent to ${options.to}`);
  } catch (err) {
    console.error(`Email failed to ${options.to}:`, err.message);
    // In production: retry, log to DB, alert monitoring
  }
}
```

## Summary

```
nodemailer.createTransport({ service, auth })
transporter.sendMail({ from, to, subject, html })

Pattern:
1. Create transporter once (module level)
2. Export sendEmail() helper
3. Call from routes, don't await if non-critical
4. Always catch errors
```
