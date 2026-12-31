'use client';

import { NewTabLink } from './ui';
import { useRef, useState } from 'react';

export default function ContactForm({ emailLink }) {
  const [status, setStatus] = useState('idle');
  const submitting = useRef(false);

  async function handleSubmit(event) {
    event.preventDefault();
    if (submitting.current) return;

    const form = event.currentTarget;
    const fields = Object.fromEntries(new FormData(form));
    submitting.current = true;
    setStatus('sending');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(fields),
      });
      if (!response.ok) {
        setStatus(response.status === 400 ? 'invalid' : 'error');
        return;
      }
      form.reset();
      setStatus('success');
    } catch {
      setStatus('error');
    } finally {
      submitting.current = false;
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <label>Name<input name="name" autoComplete="name" required maxLength={100} /></label>
      <label>Email<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
      <label>Message<textarea name="message" rows={4} required maxLength={5000} /></label>
      <button type="submit" className="button button--primary" disabled={status === 'sending'}>Send message</button>
      <p className={`form-feedback ${status === 'success' ? 'form-success' : ''}`} role="status">
        {status === 'sending' && 'Sending message…'}
        {status === 'success' && 'Your message was sent.'}
      </p>
      <p className="form-feedback form-error" role="alert">
        {status === 'invalid' && 'Enter a name, valid email address, and message.'}
        {status === 'error' && <>Your message could not be sent. Try again or <NewTabLink href={emailLink}>email me directly</NewTabLink>.</>}
      </p>
    </form>
  );
}
