import { useEffect, useState, type FormEvent } from 'react';
import { BUSINESS, SERVICES } from '../data/siteData';
import { trackEvent } from '../lib/analytics';

interface QuoteCalculatorModalProps {
  isOpen: boolean;
  initialServiceTitle?: string;
  onClose: () => void;
}

const SERVICE_SPECIFIC_OPTIONS: Record<
  string,
  { question: string; options: string[] }
> = {
  'Slab Reinforcement': {
    question: 'Which slab type or stage is involved?',
    options: [
      'Ground-bearing concrete slab',
      'Suspended multi-storey deck',
      'Transfer / podium slab',
      'Level 6+ roof slab',
    ],
  },
  'Ground Beams & Core Decks': {
    question: 'Which substructure element is required?',
    options: [
      'In-situ trench ground beams',
      'Pre-tied banked beam cages',
      'Pile caps & core deck base',
      'Lift pit & core wall starters',
    ],
  },
  'Transfer Beams': {
    question: 'What transfer structure configuration applies?',
    options: [
      'Level 1 podium transfer beams',
      'Multi-layer heavy H32–H40 beams',
      'Coupler-jointed transfer cage',
      'Deep beam + column node package',
    ],
  },
  'Crane Bases & Foundations': {
    question: 'Which foundation package do you need?',
    options: [
      'Tower crane base + anchor surround',
      'Heavy pile cap mats',
      'Deep pad / raft foundation',
      'Multiple foundation bases',
    ],
  },
  'Multi-Storey Roofs & Frames': {
    question: 'Which superstructure elements are included?',
    options: [
      'Columns & shear walls',
      'Lift & stair core walls',
      'Full repeating floor-cycle slabs',
      'Upper-level / Level 6 roof steel',
    ],
  },
  'Subcontract Labour Packages': {
    question: 'What kind of gang arrangement are you looking for?',
    options: [
      'Measured package subcontract',
      'Dedicated gang for pour programme',
      'Additional fixers to support existing team',
      'Full-project frame & slab partner',
    ],
  },
};

const DRAWINGS_STATUS_OPTIONS = [
  'Drawings & Bar Bending Schedules ready',
  'Structural drawings ready (BBS pending)',
  'Early tender / budget planning stage',
];

const SCALE_OPTIONS = [
  'Small package (under 15 tonnes)',
  'Medium package (15–50 tonnes)',
  'Large / multi-storey frame (50+ tonnes)',
  'Not confirmed yet (on drawings)',
];

const SITE_TYPE_OPTIONS = [
  'Residential / Apartment development',
  'Commercial / Mixed-use building',
  'Groundworks / Crane base package',
  'Basement / Structural alteration',
];

const TIMEFRAME_OPTIONS = [
  'As soon as possible',
  'Within a week',
  'Within a month',
  'Just planning / tender stage',
];

export function QuoteCalculatorModal({
  isOpen,
  initialServiceTitle,
  onClose,
}: QuoteCalculatorModalProps) {
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState(
    initialServiceTitle || SERVICES[0].title
  );
  const [elementDetail, setElementDetail] = useState(
    SERVICE_SPECIFIC_OPTIONS[initialServiceTitle || SERVICES[0].title].options[0]
  );
  const [drawingsStatus, setDrawingsStatus] = useState(DRAWINGS_STATUS_OPTIONS[0]);
  const [scaleEstimate, setScaleEstimate] = useState(SCALE_OPTIONS[1]);

  const [postcode, setPostcode] = useState('');
  const [siteType, setSiteType] = useState(SITE_TYPE_OPTIONS[0]);
  const [timeframe, setTimeframe] = useState(TIMEFRAME_OPTIONS[1]);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');

  const [stepError, setStepError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isOpen) {
      trackEvent('calculator_start');
      if (initialServiceTitle && SERVICE_SPECIFIC_OPTIONS[initialServiceTitle]) {
        setSelectedService(initialServiceTitle);
        setElementDetail(SERVICE_SPECIFIC_OPTIONS[initialServiceTitle].options[0]);
      }
    }
  }, [isOpen, initialServiceTitle]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const serviceConfig =
    SERVICE_SPECIFIC_OPTIONS[selectedService] ||
    SERVICE_SPECIFIC_OPTIONS[SERVICES[0].title];

  const handleSelectService = (title: string) => {
    setSelectedService(title);
    const nextCfg = SERVICE_SPECIFIC_OPTIONS[title];
    if (nextCfg) {
      setElementDetail(nextCfg.options[0]);
    }
  };

  const handleNext = () => {
    setStepError('');
    if (step === 3 && postcode.trim().length < 2) {
      setStepError('Please enter your London area or site postcode.');
      return;
    }
    setStep((s) => Math.min(5, s + 1));
  };

  const handleBack = () => {
    setStepError('');
    setStep((s) => Math.max(1, s - 1));
  };

  const buildScopeSummaryText = () =>
    [
      `Service: ${selectedService}`,
      `Detail: ${elementDetail}`,
      `Drawings/BBS: ${drawingsStatus}`,
      `Estimated Tonnage/Scale: ${scaleEstimate}`,
      `Location / Postcode: ${postcode.trim() || 'London'}`,
      `Project Type: ${siteType}`,
      `Target Timeframe: ${timeframe}`,
    ].join('\n');

  const mailtoUrl = `${BUSINESS.emailHref}?subject=${encodeURIComponent(
    `Subcontract Estimate Request: ${selectedService} (${postcode.trim() || 'London'})`
  )}&body=${encodeURIComponent(
    `Hi Max,\n\nI completed the project scope builder on the MCA Reinforcement Ltd website.\n\nName: ${name.trim()}\nPhone: ${phone.trim()}\nEmail: ${email.trim()}\n\n${buildScopeSummaryText()}\n`
  )}`;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStepError('');

    const cleanName = name.trim();
    const cleanPhone = phone.trim();
    const cleanEmail = email.trim();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cleanEmail);
    const phoneDigits = cleanPhone.replace(/[^0-9]/g, '').length;

    if (cleanName.length < 2) {
      setStepError('Please enter your name.');
      return;
    }
    if (!emailValid && phoneDigits < 7) {
      setStepError('Please enter a valid email address or phone number.');
      return;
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
          service: selectedService,
          postcode: postcode.trim(),
          details: buildScopeSummaryText(),
          preferredContact: emailValid ? 'Email' : 'Phone',
          source: 'quote_calculator',
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        setStepError(data?.error || 'Could not submit enquiry. Please check your details.');
      } else {
        setSubmittedRef(data.referenceId || 'LOGGED');
        trackEvent('calculator_complete', { service: selectedService });
      }
    } catch {
      setStepError(
        `Network issue submitting directly — please click "Open Email Draft" to send straight to ${BUSINESS.email}.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyScope = async () => {
    try {
      await navigator.clipboard.writeText(buildScopeSummaryText());
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const progressPct = (step / 5) * 100;

  return (
    <div
      className="calc-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Interactive steel fixing scope and quote builder"
      onClick={onClose}
    >
      <div className="calc-modal" onClick={(e) => e.stopPropagation()}>
        <div className="calc-top">
          <div>
            <span className="calc-step-label tabular-nums">Step {step} of 5</span>
            <div className="calc-progress-track" aria-hidden="true">
              <div className="calc-progress-fill" style={{ width: `${progressPct}%` }} />
            </div>
          </div>
          <button
            type="button"
            className="calc-close"
            onClick={onClose}
            aria-label="Close quote calculator"
          >
            &times;
          </button>
        </div>

        <div className="calc-body">
          {step === 1 && (
            <div className="calc-screen">
              <h2>What do you need help with?</h2>
              <p className="calc-sub">
                Choose the steel fixing package that best describes your project.
              </p>
              <div className="calc-service-grid">
                {SERVICES.map((svc) => {
                  const selected = selectedService === svc.title;
                  return (
                    <button
                      key={svc.slug}
                      type="button"
                      className={`calc-choice-card ${selected ? 'is-selected' : ''}`}
                      onClick={() => handleSelectService(svc.title)}
                    >
                      <span className="calc-choice-ico" aria-hidden="true">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                          <path d={svc.iconPath} />
                        </svg>
                      </span>
                      <span className="calc-choice-txt">
                        <strong>{svc.title}</strong>
                        <span>{svc.description}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="calc-screen">
              <h2>Tell us a little more about the work.</h2>
              <p className="calc-sub">
                Tailored questions for <strong>{selectedService}</strong>.
              </p>

              <div className="calc-field-group">
                <label className="calc-q-label">{serviceConfig.question}</label>
                <div className="calc-option-grid">
                  {serviceConfig.options.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      className={`calc-pill-opt ${elementDetail === opt ? 'is-selected' : ''}`}
                      onClick={() => setElementDetail(opt)}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              <div className="calc-field-group">
                <label className="calc-q-label">Do you have structural drawings or bar bending schedules?</label>
                <div className="calc-option-grid">
                  {DRAWINGS_STATUS_OPTIONS.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      className={`calc-pill-opt ${drawingsStatus === opt ? 'is-selected' : ''}`}
                      onClick={() => setDrawingsStatus(opt)}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              <div className="calc-field-group">
                <label className="calc-q-label">Approximate reinforcement scale</label>
                <div className="calc-option-grid">
                  {SCALE_OPTIONS.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      className={`calc-pill-opt ${scaleEstimate === opt ? 'is-selected' : ''}`}
                      onClick={() => setScaleEstimate(opt)}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="calc-screen">
              <h2>Where is the project?</h2>
              <p className="calc-sub">
                Confirm your London site location and preferred start timeframe.
              </p>

              <div className="calc-field-group">
                <label htmlFor="calc-postcode" className="calc-q-label">
                  Site postcode or London borough
                </label>
                <input
                  id="calc-postcode"
                  type="text"
                  className="calc-input"
                  placeholder="e.g. E14, Canary Wharf, North London"
                  value={postcode}
                  onChange={(e) => {
                    setStepError('');
                    setPostcode(e.target.value);
                  }}
                />
              </div>

              <div className="calc-field-group">
                <label className="calc-q-label">Project / development type</label>
                <div className="calc-option-grid">
                  {SITE_TYPE_OPTIONS.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      className={`calc-pill-opt ${siteType === opt ? 'is-selected' : ''}`}
                      onClick={() => setSiteType(opt)}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              <div className="calc-field-group">
                <label className="calc-q-label">Preferred start or pour timeframe</label>
                <div className="calc-option-grid">
                  {TIMEFRAME_OPTIONS.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      className={`calc-pill-opt ${timeframe === opt ? 'is-selected' : ''}`}
                      onClick={() => setTimeframe(opt)}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="calc-screen">
              <h2>Here&rsquo;s what you&rsquo;ve told us.</h2>
              <p className="calc-sub">
                Review your steel fixing scope before requesting your tailored quotation.
              </p>

              <div className="calc-summary-list">
                <div className="calc-summary-row">
                  <div>
                    <span>Selected Service</span>
                    <strong>{selectedService}</strong>
                  </div>
                  <button type="button" className="calc-edit-btn" onClick={() => setStep(1)}>
                    Edit
                  </button>
                </div>

                <div className="calc-summary-row">
                  <div>
                    <span>Technical Scope &amp; Drawings</span>
                    <strong>
                      {elementDetail} · {drawingsStatus} ({scaleEstimate})
                    </strong>
                  </div>
                  <button type="button" className="calc-edit-btn" onClick={() => setStep(2)}>
                    Edit
                  </button>
                </div>

                <div className="calc-summary-row">
                  <div>
                    <span>Location &amp; Programme</span>
                    <strong>
                      {postcode.trim() || 'London'} · {siteType} · {timeframe}
                    </strong>
                  </div>
                  <button type="button" className="calc-edit-btn" onClick={() => setStep(3)}>
                    Edit
                  </button>
                </div>
              </div>
            </div>
          )}

          {step === 5 && (
            <div className="calc-screen">
              <h2>Your next step starts here.</h2>
              <div className="calc-tailored-box">
                <strong>Your project needs a tailored quotation.</strong>
                <p>
                  Subcontract steel fixing rates depend on structural drawings, bar bending schedules, tonnage and site access. We&rsquo;ve packaged your scope details—send them to {BUSINESS.owner} for an accurate quotation.
                </p>
              </div>

              {submittedRef ? (
                <div className="calc-success-box" role="status">
                  <strong>Scope Reference {submittedRef} Ready</strong>
                  <p>
                    Your project summary has been logged. Send structural drawings directly to{' '}
                    <a href={mailtoUrl}>{BUSINESS.email}</a> to receive your quotation.
                  </p>
                  <div className="calc-success-actions">
                    <a href={mailtoUrl} className="btn">
                      Open Email With Scope <i>&rarr;</i>
                    </a>
                    <button type="button" className="btn ghost" onClick={handleCopyScope}>
                      {copied ? 'Copied Scope' : 'Copy Scope Summary'}
                    </button>
                    {BUSINESS.whatsappNumber && (
                      <a
                        href={`https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(
                          `Hi, I completed the quote calculator for ${selectedService} in ${postcode}.`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn ghost"
                      >
                        Continue on WhatsApp
                      </a>
                    )}
                  </div>
                </div>
              ) : (
                <form className="calc-contact-form" onSubmit={handleSubmit} noValidate>
                  <div className="calc-contact-grid">
                    <label>
                      <span>Your Name</span>
                      <input
                        type="text"
                        placeholder="Full name"
                        value={name}
                        onChange={(e) => {
                          setStepError('');
                          setName(e.target.value);
                        }}
                        required
                      />
                    </label>
                    <label>
                      <span>Phone Number</span>
                      <input
                        type="tel"
                        placeholder="Optional or mobile number"
                        value={phone}
                        onChange={(e) => {
                          setStepError('');
                          setPhone(e.target.value);
                        }}
                      />
                    </label>
                    <label className="calc-span-2">
                      <span>Email Address</span>
                      <input
                        type="email"
                        placeholder="you@company.co.uk"
                        value={email}
                        onChange={(e) => {
                          setStepError('');
                          setEmail(e.target.value);
                        }}
                        required
                      />
                    </label>
                  </div>

                  <div className="calc-final-actions">
                    <button type="submit" className="btn" disabled={submitting}>
                      {submitting ? 'Submitting Scope...' : 'Request My Quote'} <i>&rarr;</i>
                    </button>
                    <a href={mailtoUrl} className="btn ghost">
                      Email {BUSINESS.email} Directly
                    </a>
                  </div>
                </form>
              )}
            </div>
          )}

          {stepError && (
            <p className="calc-error" role="alert">
              {stepError}
            </p>
          )}
        </div>

        <div className="calc-footer">
          {step > 1 ? (
            <button type="button" className="btn ghost" onClick={handleBack}>
              &larr; Back
            </button>
          ) : (
            <span className="text-sm text-[#5b4f50]">No invented pricing · Tailored to your drawings</span>
          )}

          {step < 5 && (
            <button type="button" className="btn" onClick={handleNext}>
              Continue <i>&rarr;</i>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
