'use client';

import { useState, useId } from 'react';

interface EarlyAccessFormProps {
  variant?: 'light' | 'dark';
}

interface FormFields {
  firstName: string;
  lastName: string;
  email: string;
  organization: string;
  role: string;
}

export default function EarlyAccessForm({ variant = 'light' }: EarlyAccessFormProps) {
  const uid = useId();
  const [fields, setFields] = useState<FormFields>({
    firstName: '',
    lastName: '',
    email: '',
    organization: '',
    role: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(false);

  const isDark = variant === 'dark';

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFields((prev) => ({ ...prev, [name]: value }));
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
      formData.append('_subject', 'New GroundGame Early Access Request');
      formData.append('_captcha', 'false');
      formData.append('first_name', fields.firstName);
      formData.append('last_name', fields.lastName);
      formData.append('email', fields.email);
      formData.append('organization', fields.organization);
      formData.append('role', fields.role);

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
    if (isDark) {
      return (
        <div className="flex flex-col items-center text-center gap-[10px] py-4">
          <div className="text-[28px] text-white">✓</div>
          <div className="text-[14px] text-white/70">
            Request received. We&apos;ll be in touch soon.
          </div>
        </div>
      );
    }
    return (
      <div className="flex flex-col items-center text-center py-6 gap-3">
        <div className="w-12 h-12 bg-[#D1FAE5] rounded-full flex items-center justify-center text-[22px] text-white">
          ✓
        </div>
        <div className="font-display text-[22px] font-normal text-text">
          Request received.
        </div>
        <p className="text-[13px] text-text-2 leading-relaxed">
          We&apos;ll review your information and reach out shortly. Questions in
          the meantime? Email us at{' '}
          <a
            href="mailto:hello@groundgameops.com"
            className="text-leg no-underline hover:underline"
          >
            hello@groundgameops.com
          </a>
        </p>
      </div>
    );
  }

  const fieldWrap = 'mb-[14px]';

  const labelClass = [
    'block text-[12px] font-medium mb-[5px]',
    isDark ? 'text-[#B0B8C4]' : 'text-text-2',
  ].join(' ');

  const inputClass = [
    'w-full h-10 px-3 border rounded-lg text-[13px] font-sans outline-none transition-colors appearance-none',
    isDark
      ? 'bg-white/[0.07] border-white/[0.12] text-white/90 placeholder:text-white/25 focus:border-[rgba(124,58,237,0.6)]'
      : 'bg-white border-rule text-text placeholder:text-text-3 focus:border-leg',
  ].join(' ');

  const submitClass = [
    'w-full h-11 border-none rounded-lg text-[14px] font-medium font-sans cursor-pointer mt-1.5 transition-opacity disabled:opacity-60',
    isDark
      ? 'bg-white text-brand hover:opacity-90'
      : 'bg-brand text-white hover:opacity-[0.88]',
  ].join(' ');

  const fineClass = [
    'text-[11px] text-center mt-3 leading-relaxed',
    isDark ? 'text-[#B0B8C4]' : 'text-text-3',
  ].join(' ');

  return (
    <>
      <form onSubmit={handleSubmit}>
        <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" style={{ display: 'none' }} />
        <div className="grid grid-cols-2 gap-[10px] mb-[14px]">
          <div>
            <label htmlFor={`${uid}-first-name`} className={labelClass}>First Name</label>
            <input
              id={`${uid}-first-name`}
              type="text"
              name="firstName"
              placeholder="Jane"
              required
              value={fields.firstName}
              onChange={handleChange}
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor={`${uid}-last-name`} className={labelClass}>Last Name</label>
            <input
              id={`${uid}-last-name`}
              type="text"
              name="lastName"
              placeholder="Doe"
              required
              value={fields.lastName}
              onChange={handleChange}
              className={inputClass}
            />
          </div>
        </div>

        <div className={fieldWrap}>
          <label htmlFor={`${uid}-email`} className={labelClass}>Work Email</label>
          <input
            id={`${uid}-email`}
            type="email"
            name="email"
            placeholder="you@yourorg.org"
            required
            value={fields.email}
            onChange={handleChange}
            className={inputClass}
          />
        </div>

        <div className={fieldWrap}>
          <label htmlFor={`${uid}-org`} className={labelClass}>Organization</label>
          <input
            id={`${uid}-org`}
            type="text"
            name="organization"
            placeholder="Your organization name"
            required
            value={fields.organization}
            onChange={handleChange}
            className={inputClass}
          />
        </div>

        <div className={fieldWrap}>
          <label htmlFor={`${uid}-role`} className={labelClass}>Your Role</label>
          <select
            id={`${uid}-role`}
            name="role"
            required
            value={fields.role}
            onChange={handleChange}
            className={inputClass}
            style={isDark ? { background: 'rgba(255,255,255,0.07)' } : {}}
          >
            <option value="" disabled>
              Select your role
            </option>
            <option value="Political Director">Political Director</option>
            <option value="Legislative Director">Legislative Director</option>
            <option value="Executive Director">Executive Director</option>
            <option value="PAC Director">PAC Director</option>
            <option value="Political Staff">Political Staff</option>
            <option value="IT / Technology">IT / Technology</option>
            <option value="Other">Other</option>
          </select>
        </div>

        {error && (
          <p className="text-[12px] text-red-600 mb-2">
            Something went wrong. Please try again.
          </p>
        )}

        <button type="submit" disabled={submitting} className={submitClass}>
          {submitting ? 'Submitting…' : 'Request early access →'}
        </button>
      </form>

      <p className={fineClass}>
        {isDark ? (
          'Invitation-only beta. No spam.'
        ) : (
          <>
            Early access is by invitation only.
            <br />
            We don&apos;t share your information.
          </>
        )}
      </p>
    </>
  );
}
