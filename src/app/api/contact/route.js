import nodemailer from 'nodemailer';
import { contactConfigured } from '@/lib/contact';

export async function POST(request) {
  const body = await request.json().catch(() => null);
  const name = typeof body?.name === 'string' ? body.name.trim() : '';
  const email = typeof body?.email === 'string' ? body.email.trim() : '';
  const message = typeof body?.message === 'string' ? body.message.trim() : '';

  if (
    !name || name.length > 100 || /[\r\n]/.test(name) ||
    email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    !message || message.length > 5000
  ) {
    return Response.json({ message: 'Enter a name, valid email address, and message.' }, { status: 400 });
  }

  if (!contactConfigured()) {
    return Response.json({ message: 'Contact form is unavailable.' }, { status: 503 });
  }

  const user = process.env.EMAIL_USER;
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: { user, pass: process.env.EMAIL_PASS },
  });

  try {
    await transporter.sendMail({
      from: user,
      to: user,
      replyTo: email,
      subject: `Portfolio contact from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    });
    return Response.json({ message: 'Message sent.' });
  } catch {
    return Response.json({ message: 'Unable to send message.' }, { status: 502 });
  }
}
