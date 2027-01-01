'use client';

import { useState } from 'react';

interface FormFields {
  firstName: string;
  lastName: string;
  email: string;
  organization: string;
  role: string;
  message: string;
}

const ROLES = [
  'Political Director',
  'Legislative Director',
  'PAC Administrator',
  'Executive Director',
  'Chief of Staff',
  'Communications Director',
  'Organizer',
  'Other',
];

const inputClass =
  'w-full px-3 py-[10px] border border-rule-2 rounded-lg text-[15px] text-text placeholder:text-text-3 bg-white outline-none transition-colors focus:border-brand font-sans';

const labelClass = 'block text-[12px] font-medium text-text-2 mb-[5px]';

const fieldWrap = 'mb-4';

export default function ContactForm() {
  const [fields, setFields] = useState<FormFields>({
    firstName: '',
    lastName: '',
    email: '',
    organization: '',
    role: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFields((prev) => ({ ...prev, [name]: value }));
  };

  const reset = () => {
    setFields({ firstName: '', lastName: '', email: '', organization: '', role: '', message: '' });
    setSubmitted(false);
    setError(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Hidden trap field: people never see it, simple bots tick it. Pretend it worked and send nothing.
    const trap = (e.currentTarget as HTMLFormElement).elements.namedItem('botcheck') as HTMLInputElement | null;
    if (trap?.checked) {
      setSubmitted(true);
      return;
    }
    setSubmitting(true);
    setError(false);

    try {
      const formData = new FormData();
      formData.append('access_key', 'afc48eea-9289-45cd-af69-b153157d03bd');
      formData.append('_subject', 'New GroundGame Contact Request');
      formData.append('_captcha', 'false');
      formData.append('first_name', fields.firstName);
      formData.append('last_name', fields.lastName);
      formData.append('email', fields.email);
      formData.append('organization', fields.organization);
      formData.append('role', fields.role);
      if (fields.message) formData.append('message', fields.message);

      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      });

      if (res.ok) {
        setSubmitted(true);
      } else {
        setError(true);
      }
    } catch {
      setError(true);
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="py-6 text-center">
        <p className="font-display text-[28px] font-light text-text mb-3">Message sent.</p>
        <p className="text-[15px] text-text-2 leading-[1.7] mb-6">
          We will be in touch within one business day. If you need something sooner, email us at{' '}
          <a
            href="mailto:hello@groundgameops.com"
            className="text-text underline underline-offset-2 hover:opacity-70 transition-opacity"
          >
            hello@groundgameops.com
          </a>
          .
        </p>
        <button
          onClick={reset}
          className="text-[14px] text-text-3 underline underline-offset-2 hover:text-text-2 transition-colors cursor-pointer border-none bg-transparent font-sans"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="checkbox"
        name="botcheck"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        style={{ display: 'none' }}
      />

      <div className="grid grid-cols-2 gap-3 mb-4">
        <div>
          <label htmlFor="contact-first-name" className={labelClass}>First Name</label>
          <input
            id="contact-first-name"
            type="text"
            name="firstName"
            required
            value={fields.firstName}
            onChange={handleChange}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="contact-last-name" className={labelClass}>Last Name</label>
          <input
            id="contact-last-name"
            type="text"
            name="lastName"
            required
            value={fields.lastName}
            onChange={handleChange}
            className={inputClass}
          />
        </div>
      </div>

      <div className={fieldWrap}>
        <label htmlFor="contact-email" className={labelClass}>Email</label>
        <input
          id="contact-email"
          type="email"
          name="email"
          required
          value={fields.email}
          onChange={handleChange}
          className={inputClass}
        />
      </div>

      <div className={fieldWrap}>
        <label htmlFor="contact-organization" className={labelClass}>Organization</label>
        <input
          id="contact-organization"
          type="text"
          name="organization"
          required
          value={fields.organization}
          onChange={handleChange}
          className={inputClass}
        />
      </div>

      <div className={fieldWrap}>
        <label htmlFor="contact-role" className={labelClass}>Role</label>
        <select
          id="contact-role"
          name="role"
          required
          value={fields.role}
          onChange={handleChange}
          className={inputClass}
        >
          <option value="" disabled>
            Select your role
          </option>
          {ROLES.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
      </div>

      <div className={fieldWrap}>
        <label htmlFor="contact-message" className={labelClass}>
          Message{' '}
          <span className="text-text-3 font-normal">(optional)</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          value={fields.message}
          onChange={handleChange}
          placeholder="Tell us a little about your political operation and what you are looking for."
          className={`${inputClass} resize-none`}
        />
      </div>

      {error && (
        <p className="text-[13px] text-red-600 mb-3 leading-[1.5]">
          Something went wrong. Please try again or email us directly at{' '}
          <a href="mailto:hello@groundgameops.com" className="underline">
            hello@groundgameops.com
          </a>
          .
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="w-full h-11 bg-brand text-white text-[14px] font-medium font-sans rounded-lg border-none cursor-pointer transition-opacity hover:opacity-[0.88] disabled:opacity-60"
      >
        {submitting ? 'Sending...' : 'Send Message'}
      </button>
    </form>
  );
}
