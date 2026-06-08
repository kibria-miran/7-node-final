# Node.js Send an Email

## How Email Sending Works

```
Your App
    │
    │  nodemailer
    ▼
SMTP Server (Gmail / Mailgun / SendGrid)
    │
    ▼
Recipient's Inbox
```

## Install Nodemailer

```bash
npm install nodemailer
```

## Basic Email (Gmail)

```js
const nodemailer = require('nodemailer');

// Create transporter
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL,
    pass: process.env.EMAIL_PASS  // use App Password!
  }
});

// Send email
async function sendEmail() {
  const info = await transporter.sendMail({
    from: '"My App" <myapp@gmail.com>',
    to: 'user@example.com',
    subject: 'Hello from Node.js!',
    text: 'Plain text version',
    html: '<h1>Hello!</h1><p>This is HTML email</p>'
  });

  console.log('Email sent:', info.messageId);
}

sendEmail();
```

## Gmail Setup (Important!)

```
Gmail → Security → 2-Factor Auth → App Passwords
Create App Password → use that instead of real password

⚠️  Never use your real Gmail password
✅  Use App Password or OAuth2
```

## Environment Variables

```bash
# .env
EMAIL=myapp@gmail.com
EMAIL_PASS=xxxx xxxx xxxx xxxx   ← App Password (16 chars)
```

```js
require('dotenv').config();

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL,
    pass: process.env.EMAIL_PASS
  }
});
```

## Send HTML Email

```js
const htmlContent = `
  <div style="font-family: sans-serif; max-width: 600px;">
    <h2 style="color: #333;">Welcome to MERN Quest! 🚀</h2>
    <p>Hi <strong>${name}</strong>,</p>
    <p>Thanks for signing up!</p>
    <a href="${verifyLink}" 
       style="background:#4CAF50; color:white; padding:10px 20px; text-decoration:none;">
      Verify Email
    </a>
  </div>
`;

await transporter.sendMail({
  from: '"MERN Quest" <no-reply@mernquest.com>',
  to: userEmail,
  subject: 'Verify your email',
  html: htmlContent
});
```

## Send to Multiple Recipients

```js
await transporter.sendMail({
  from: 'sender@example.com',
  to: 'user1@example.com, user2@example.com',  // comma separated
  cc: 'manager@example.com',
  bcc: 'admin@example.com',
  subject: 'Newsletter',
  text: 'Check out our latest updates!'
});
```

## Attachments

```js
await transporter.sendMail({
  from: 'me@example.com',
  to: 'user@example.com',
  subject: 'Your Invoice',
  text: 'Please find your invoice attached.',
  attachments: [
    {
      filename: 'invoice.pdf',
      path: './invoices/invoice.pdf'   // from disk
    },
    {
      filename: 'logo.png',
      content: Buffer.from(base64String, 'base64'),  // from buffer
      contentType: 'image/png'
    }
  ]
});
```

## Email Service — Reusable Module

```js
// utils/emailService.js
const nodemailer = require('nodemailer');
require('dotenv').config();

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL,
    pass: process.env.EMAIL_PASS
  }
});

async function sendWelcomeEmail(to, name) {
  return transporter.sendMail({
    from: '"My App" <no-reply@myapp.com>',
    to,
    subject: 'Welcome!',
    html: `<h1>Welcome, ${name}!</h1>`
  });
}

async function sendPasswordReset(to, resetLink) {
  return transporter.sendMail({
    from: '"My App" <no-reply@myapp.com>',
    to,
    subject: 'Password Reset',
    html: `<a href="${resetLink}">Reset your password</a>`
  });
}

module.exports = { sendWelcomeEmail, sendPasswordReset };
```

```js
// In your route
const { sendWelcomeEmail } = require('./utils/emailService');

app.post('/register', async (req, res) => {
  // ... create user
  await sendWelcomeEmail(user.email, user.name);
  res.json({ message: 'Registered! Check your email.' });
});
```

## Test Emails with Ethereal (No Real Sending)

```js
// Create test account
const testAccount = await nodemailer.createTestAccount();

const transporter = nodemailer.createTransport({
  host: 'smtp.ethereal.email',
  port: 587,
  auth: {
    user: testAccount.user,
    pass: testAccount.pass
  }
});

const info = await transporter.sendMail({ ... });

// Preview URL — see the email in browser!
console.log('Preview:', nodemailer.getTestMessageUrl(info));
```

## Other Email Services

| Service | Free Tier | Best For |
|---------|-----------|---------|
| Gmail | 500/day | Dev / small apps |
| Mailgun | 1000/month | Production |
| SendGrid | 100/day | Production |
| Resend | 3000/month | Modern apps |
| Mailtrap | Testing only | Development |

## Summary

```
npm install nodemailer

createTransport({ service, auth }) → connect to SMTP
transporter.sendMail({ from, to, subject, html }) → send

Always use .env for credentials
Use App Password for Gmail
Use Ethereal for testing
```
