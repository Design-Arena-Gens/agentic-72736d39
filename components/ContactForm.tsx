"use client";
import { useState } from 'react';

export default function ContactForm() {
  const [status, setStatus] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function onSubmit(formData: FormData) {
    setSubmitting(true);
    setStatus(null);
    const payload = Object.fromEntries(formData.entries());
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Request failed');
      setStatus(data.message || 'Sent!');
    } catch (e: any) {
      setStatus(e.message || 'Something went wrong');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form action={onSubmit} style={{ display: 'grid', gap: '.75rem' }}>
      <div style={{ display: 'grid', gap: '.25rem' }}>
        <label htmlFor="name">Name</label>
        <input id="name" name="name" required placeholder="Your name" style={inputStyle} />
      </div>
      <div style={{ display: 'grid', gap: '.25rem' }}>
        <label htmlFor="email">Email</label>
        <input id="email" name="email" required type="email" placeholder="you@example.com" style={inputStyle} />
      </div>
      <div style={{ display: 'grid', gap: '.25rem' }}>
        <label htmlFor="budget">Budget</label>
        <select id="budget" name="budget" style={inputStyle} defaultValue="">
          <option value="" disabled>Choose range</option>
          <option value="under-25k">Under $25k</option>
          <option value="25-50k">$25k?$50k</option>
          <option value="50-100k">$50k?$100k</option>
          <option value="100k+">$100k+</option>
        </select>
      </div>
      <div style={{ display: 'grid', gap: '.25rem' }}>
        <label htmlFor="message">Project details</label>
        <textarea id="message" name="message" required placeholder="Tell us about your project" rows={6} style={inputStyle} />
      </div>
      <button className="btn" disabled={submitting}>
        {submitting ? 'Sending?' : 'Send inquiry'}
      </button>
      {status && (
        <div role="status" style={{ color: status.includes('wrong') ? '#b91c1c' : '#065f46' }}>{status}</div>
      )}
    </form>
  );
}

const inputStyle: React.CSSProperties = {
  padding: '.75rem .875rem',
  border: '1px solid var(--border)',
  borderRadius: 10,
  background: 'white'
};
