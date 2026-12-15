import { useState, type FormEvent } from 'react';
import { BUSINESS, SERVICE_OPTIONS } from '../data/siteData';
import { trackEvent } from '../lib/analytics';
import { AppLink } from '../lib/router';

interface EnquiryFormProps {
  defaultService?: string;
  source?: string;
  variant?: 'detailed' | 'callback';
  formId?: string;
}

export function EnquiryForm({
  defaultService = SERVICE_OPTIONS[0],
  source = 'contact_page',
  variant = 'detailed',
  formId = 'enquiry-form',
}: EnquiryFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(defaultService);
  const [postcode, setPostcode] = useState('');
  const [details, setDetails] = useState('');
  const [preferredContact, setPreferredContact] = useState('Email');

  // Optional progressive-disclosure fields for Detailed Quote Form
  const [showOptional, setShowOptional] = useState(false);
  const [urgency, setUrgency] = useState('Within 2–4 weeks');
  const [projectType, setProjectType] = useState('Commercial / Mixed-Use');

  const [started, setStarted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [referenceId, setReferenceId] = useState('');

  const handleStart = () => {
    if (!started) {
      setStarted(true);
      trackEvent('form_start', { source, variant });
    }
  };

  const composedDetails =
    variant === 'callback'
      ? `Callback Request — Preferred contact: ${preferredContact}\nSummary: ${details.trim() || 'Requested callback on upcoming steel fixing scope.'}`
      : `${details.trim()}${
          showOptional
            ? `\n\nOptional Scope Notes:\nTarget Start / Urgency: ${urgency}\nProject Category: ${projectType}`
            : ''
        }`;

  const mailtoHref = `${BUSINESS.emailHref}?subject=${encodeURIComponent(
    `${variant === 'callback' ? 'Callback Request' : `Steel Fixing Enquiry: ${service}`} — ${
      name.trim() || 'London Project'
    }`
  )}&body=${encodeURIComponent(
    `Hi Max,\n\nName: ${name.trim()}\nPhone: ${phone.trim()}\nEmail: ${email.trim()}\n${
      variant === 'detailed'
        ? `Service Needed: ${service}\nLocation / Postcode: ${postcode.trim()}\n`
        : ''
    }Preferred Contact: ${preferredContact}\n\nProject Details:\n${composedDetails}\n`
  )}`;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const cleanName = name.trim();
    const cleanPhone = phone.trim();
    const cleanEmail = email.trim();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cleanEmail);
    const phoneDigits = cleanPhone.replace(/[^0-9]/g, '').length;

    if (cleanName.length < 2) {
      setErrorMsg('Please enter your name.');
      return;
    }

    if (variant === 'callback') {
      if (phoneDigits < 7 && !emailValid) {
        setErrorMsg('Please enter a valid phone number or email address for us to reach you.');
        return;
      }
    } else {
      if (!emailValid && phoneDigits < 7) {
        setErrorMsg('Please enter a valid email address or phone number.');
        return;
      }
      if (postcode.trim().length < 2) {
        setErrorMsg('Please enter your project location or postcode.');
        return;
      }
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: cleanName,
          phone: cleanPhone,
          email: cleanEmail,
          service: variant === 'callback' ? 'Callback Request' : service,
          postcode: postcode.trim() || 'London',
          details: composedDetails,
          preferredContact,
          source,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        setErrorMsg(data?.error || 'Unable to submit enquiry. Please check your details.');
      } else {
        setReferenceId(data.referenceId || 'LOGGED');
        if (variant === 'callback') {
          trackEvent('callback_request', { source });
        } else {
          trackEvent('form_submit', { service, source });
        }
      }
    } catch {
      setErrorMsg(
        `Could not connect to server. Please email your project details directly to ${BUSINESS.email}.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (referenceId) {
    return (
      <div className="enquiry-success-card" role="status">
        <h3>
          {variant === 'callback' ? 'Callback Request' : 'Enquiry'} Reference {referenceId} Logged
        </h3>
        <p>
          Thank you, {name.trim()}. Your details have been logged. If you have drawings or bar bending schedules ready to share, you can email them directly below.
        </p>
        <div className="enquiry-success-actions">
          <a href={mailtoHref} className="btn">
            Send Drawings to {BUSINESS.email} <i>&rarr;</i>
          </a>
          <button
            type="button"
            className="btn ghost"
            onClick={() => {
              setReferenceId('');
              setName('');
              setPhone('');
              setEmail('');
              setPostcode('');
              setDetails('');
            }}
          >
            Submit Another Request
          </button>
        </div>
      </div>
    );
  }

  if (variant === 'callback') {
    return (
      <form className="contact-enquiry-form" id={formId} onSubmit={handleSubmit} noValidate>
        <div className="form-field-row">
          <label htmlFor={`${formId}-name`}>Your Name</label>
          <input
            id={`${formId}-name`}
            type="text"
            placeholder="Your full name"
            value={name}
            onFocus={handleStart}
            onChange={(e) => {
              setErrorMsg('');
              setName(e.target.value);
            }}
            required
          />
        </div>

        <div className="form-field-row">
          <label htmlFor={`${formId}-phone`}>Phone Number or Email</label>
          <input
            id={`${formId}-phone`}
            type="text"
            placeholder="Your phone number (or email address)"
            value={phone}
            onFocus={handleStart}
            onChange={(e) => {
              setErrorMsg('');
              setPhone(e.target.value);
              if (e.target.value.includes('@')) {
                setEmail(e.target.value);
              }
            }}
            required
          />
        </div>

        <div className="form-field-row">
          <label htmlFor={`${formId}-pref`}>Preferred Contact Method</label>
          <select
            id={`${formId}-pref`}
            value={preferredContact}
            onChange={(e) => setPreferredContact(e.target.value)}
          >
            <option value="Phone">Phone Call Back</option>
            <option value="Email">Email Reply ({BUSINESS.email})</option>
          </select>
        </div>

        <div className="form-field-row">
          <label htmlFor={`${formId}-note`}>Short Enquiry</label>
          <textarea
            id={`${formId}-note`}
            rows={3}
            placeholder="Brief summary (e.g. ground beams in E14, pour next month)"
            value={details}
            onFocus={handleStart}
            onChange={(e) => setDetails(e.target.value)}
          />
        </div>

        {errorMsg && (
          <p className="enquiry-form-error" role="alert">
            {errorMsg}
          </p>
        )}

        <button type="submit" className="btn w-full justify-center" disabled={submitting}>
          {submitting ? 'Sending Request...' : 'Request a Callback'} <i>&rarr;</i>
        </button>

        <p className="enquiry-privacy-note">
          Used solely to reply to your request. Read our{' '}
          <AppLink to="/privacy">Privacy Policy</AppLink>.
        </p>
      </form>
    );
  }

  return (
    <form className="contact-enquiry-form" id={formId} onSubmit={handleSubmit} noValidate>
      <div className="form-field-row">
        <label htmlFor={`${formId}-name`}>Full Name</label>
        <input
          id={`${formId}-name`}
          type="text"
          placeholder="Your full name"
          value={name}
          onFocus={handleStart}
          onChange={(e) => {
            setErrorMsg('');
            setName(e.target.value);
          }}
          required
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="form-field-row">
          <label htmlFor={`${formId}-phone`}>Phone Number</label>
          <input
            id={`${formId}-phone`}
            type="tel"
            placeholder="Phone number"
            value={phone}
            onFocus={handleStart}
            onChange={(e) => {
              setErrorMsg('');
              setPhone(e.target.value);
            }}
          />
        </div>

        <div className="form-field-row">
          <label htmlFor={`${formId}-email`}>Email Address</label>
          <input
            id={`${formId}-email`}
            type="email"
            placeholder="you@company.co.uk"
            value={email}
            onFocus={handleStart}
            onChange={(e) => {
              setErrorMsg('');
              setEmail(e.target.value);
            }}
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="form-field-row">
          <label htmlFor={`${formId}-service`}>Service Required</label>
          <select
            id={`${formId}-service`}
            value={service}
            onFocus={handleStart}
            onChange={(e) => setService(e.target.value)}
          >
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div className="form-field-row">
          <label htmlFor={`${formId}-postcode`}>Postcode / Location</label>
          <input
            id={`${formId}-postcode`}
            type="text"
            placeholder="e.g. E14, North London, SW1"
            value={postcode}
            onFocus={handleStart}
            onChange={(e) => {
              setErrorMsg('');
              setPostcode(e.target.value);
            }}
            required
          />
        </div>
      </div>

      <div className="form-field-row">
        <label htmlFor={`${formId}-details`}>Project Description</label>
        <textarea
          id={`${formId}-details`}
          rows={4}
          placeholder="Structural elements (slabs, ground beams, transfer beams, crane bases), approximate tonnage and target pour dates"
          value={details}
          onFocus={handleStart}
          onChange={(e) => setDetails(e.target.value)}
        />
      </div>

      <div>
        <button
          type="button"
          className="text-sm font-bold text-[#8E0F1B] underline cursor-pointer bg-transparent border-0"
          onClick={() => setShowOptional((prev) => !prev)}
        >
          {showOptional ? 'Hide optional timing & site type' : '+ Add target urgency or project type (optional)'}
        </button>

        {showOptional && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-3 p-4 rounded-2xl bg-[#FAF8F5] border border-black/10">
            <div className="form-field-row">
              <label htmlFor={`${formId}-urgency`}>Urgency / Start Window</label>
              <select
                id={`${formId}-urgency`}
                value={urgency}
                onChange={(e) => setUrgency(e.target.value)}
              >
                <option value="As soon as possible">As soon as possible</option>
                <option value="Within 2–4 weeks">Within 2–4 weeks</option>
                <option value="Within 1–3 months">Within 1–3 months</option>
                <option value="Early tender pricing">Early tender pricing</option>
              </select>
            </div>

            <div className="form-field-row">
              <label htmlFor={`${formId}-ptype`}>Project Type</label>
              <select
                id={`${formId}-ptype`}
                value={projectType}
                onChange={(e) => setProjectType(e.target.value)}
              >
                <option value="Commercial / Mixed-Use">Commercial / Mixed-Use</option>
                <option value="Residential Frame">Residential Frame</option>
                <option value="Groundworks / Substructure">Groundworks / Substructure</option>
                <option value="Crane Base / Foundation">Crane Base / Foundation</option>
              </select>
            </div>
          </div>
        )}
      </div>

      <div className="form-field-row">
        <label htmlFor={`${formId}-pref`}>Preferred Contact Method</label>
        <select
          id={`${formId}-pref`}
          value={preferredContact}
          onChange={(e) => setPreferredContact(e.target.value)}
        >
          <option value="Email">Email ({BUSINESS.email})</option>
          <option value="Phone">Phone Call</option>
        </select>
      </div>

      {errorMsg && (
        <p className="enquiry-form-error" role="alert">
          {errorMsg}
        </p>
      )}

      <button type="submit" className="btn w-full justify-center" disabled={submitting}>
        {submitting ? 'Sending Enquiry...' : 'Request Subcontract Quote'} <i>&rarr;</i>
      </button>

      <p className="enquiry-privacy-note">
        Your details will only be used to respond to your enquiry. Read our{' '}
        <AppLink to="/privacy">Privacy Policy</AppLink>.
      </p>
    </form>
  );
}
