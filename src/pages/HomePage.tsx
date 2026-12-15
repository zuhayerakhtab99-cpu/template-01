import {
  Fragment,
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type SyntheticEvent,
  type TouchEvent,
} from 'react';
import { EnquiryForm } from '../components/EnquiryForm';
import { ImageSlot } from '../components/ImageSlot';
import { MagneticAnchor, MagneticButton, SectionHeading } from '../components/MotionPrimitives';
import {
  ABOUT_CHECKS,
  AREA_REGIONS,
  BUSINESS,
  COST_GUIDES,
  CUSTOMER_QUESTIONS,
  FAQS,
  HERO_STATS,
  PROCESS_STEPS,
  SERVICE_OPTIONS,
  SERVICES,
  TICKER_ITEMS,
  TRACK_RECORD,
  TRUST_STRIP_ITEMS,
  WHY_CHOOSE_ITEMS,
  WORKS,
  type StatItem,
  type WorkCategory,
} from '../data/siteData';
import { trackEvent } from '../lib/analytics';
import { AppLink, usePageSeo } from '../lib/router';

function StatCell({ stat }: { stat: StatItem }) {
  const [display, setDisplay] = useState(`${stat.value}${stat.suffix}`);
  const cellRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = cellRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplay(`${stat.value}${stat.suffix}`);
      return;
    }

    let rafId = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          observer.disconnect();
          const start = performance.now();
          const step = (now: number) => {
            const p = Math.min((now - start) / 1100, 1);
            const current = Math.round(stat.value * (1 - Math.pow(1 - p, 3)));
            setDisplay(`${current}${stat.suffix}`);
            if (p < 1) {
              rafId = requestAnimationFrame(step);
            }
          };
          rafId = requestAnimationFrame(step);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [stat.value, stat.suffix]);

  return (
    <div ref={cellRef}>
      <b className="tabular-nums">{display}</b>
      <span>{stat.label}</span>
    </div>
  );
}

const PROGRESS_WIDTH_CLASSES = ['w-[20%]', 'w-[40%]', 'w-[60%]', 'w-[80%]'];

function isValidContact(value: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const digits = value.replace(/[^0-9]/g, '');
  return emailRegex.test(value) || digits.length >= 7;
}

interface HomePageProps {
  onOpenCalculator: (serviceTitle?: string) => void;
}

export function HomePage({ onOpenCalculator }: HomePageProps) {
  usePageSeo({
    title: 'MCA Reinforcement Ltd | Steel Fixing Subcontractors in London, UK',
    description:
      'MCA Reinforcement Ltd is a specialist steel fixing subcontractor led by Max Cera in London, UK. Over 21 years experience delivering slabs, ground beams, transfer beams, crane bases and multi-storey reinforcement.',
    path: '/',
  });

  // Hero quick-quote form state
  const [activeTab, setActiveTab] = useState<'visit' | 'quote'>('visit');
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [service, setService] = useState(SERVICE_OPTIONS[0]);
  const [message, setMessage] = useState('');
  const [hasInteracted, setHasInteracted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedUrl, setSubmittedUrl] = useState('');
  const [submittedSummary, setSubmittedSummary] = useState('');
  const [copied, setCopied] = useState(false);

  // Hero background image state
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [heroLoaded, setHeroLoaded] = useState(false);
  const [mobileHeroFailed, setMobileHeroFailed] = useState(false);
  const heroImgRef = useRef<HTMLImageElement>(null);

  // Works filter + lightbox
  const [activeCategory, setActiveCategory] = useState<WorkCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  // Process timeline animation refs
  const timelineRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const img = heroImgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setHeroLoaded(true);
    }
  }, []);

  useEffect(() => {
    const revealEls = document.querySelectorAll('.rv, .rv-words');
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    revealEls.forEach((el) => revealObserver.observe(el));

    const stepEls = Array.from(document.querySelectorAll<HTMLElement>('.step-item'));
    const indexEls = Array.from(document.querySelectorAll<HTMLElement>('.process-index li'));
    const stepObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const idx = stepEls.indexOf(entry.target as HTMLElement);
          if (entry.isIntersecting) {
            entry.target.classList.add('is-active');
            if (idx >= 0 && indexEls[idx]) {
              indexEls[idx].classList.add('is-active');
            }
          }
        });
      },
      { rootMargin: '-14% 0px -22% 0px', threshold: 0.12 }
    );
    stepEls.forEach((el) => stepObserver.observe(el));

    let ticking = false;
    const updateTimeline = () => {
      const tl = timelineRef.current;
      const fill = fillRef.current;
      if (tl && fill) {
        const rect = tl.getBoundingClientRect();
        const p = Math.max(0, Math.min(1, (window.innerHeight * 0.62 - rect.top) / rect.height));
        fill.style.transform = `scaleY(${p})`;
      }
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateTimeline);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    updateTimeline();

    return () => {
      revealObserver.disconnect();
      stepObserver.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const filledCount = [name, contact, message].filter((v) => v.trim().length > 0).length;
  const progressWidthClass = hasInteracted
    ? PROGRESS_WIDTH_CLASSES[Math.min(filledCount, 3)]
    : 'w-[40%]';
  const progressStep = hasInteracted ? Math.min(5, 2 + filledCount) : 2;

  const handleHeroImgError = (e: SyntheticEvent<HTMLImageElement>) => {
    const currentSrc = e.currentTarget.currentSrc || '';
    if (!mobileHeroFailed && currentSrc.includes('hero-mobile.jpg')) {
      setMobileHeroFailed(true);
    } else {
      setHeroImgFailed(true);
    }
  };

  const handleHeroSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanContact = contact.trim();

    if (cleanName.length < 2) {
      setErrorMsg('Please enter your name (at least 2 characters).');
      return;
    }
    if (!isValidContact(cleanContact)) {
      setErrorMsg('Please enter a valid phone number or email address.');
      return;
    }

    setErrorMsg('');
    setCopied(false);
    const requestType = activeTab === 'visit' ? 'Site Enquiry' : 'Subcontract Quote';
    const subject = `${requestType}: ${service} — ${cleanName}`;
    const body = `Hi Max,\n\nI would like to discuss a steel fixing package (${requestType}).\n\nName: ${cleanName}\nContact: ${cleanContact}\nScope: ${service}\nDetails: ${message.trim() || 'Drawings available to share.'}\n`;
    const url = `${BUSINESS.emailHref}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSubmittedUrl(url);
    setSubmittedSummary(`${subject}\n\n${body}`);
    trackEvent('form_submit', { service, source: 'hero_panel' });

    const link = document.createElement('a');
    link.href = url;
    link.click();
  };

  const handleCopyDetails = async () => {
    if (!submittedSummary) return;
    try {
      await navigator.clipboard.writeText(submittedSummary);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const CATEGORIES: WorkCategory[] = ['All', 'Foundations & Beams', 'Slabs & Multi-Storey'];

  const categoryCounts = useMemo(() => {
    const counts: Record<WorkCategory, number> = {
      All: WORKS.length,
      'Foundations & Beams': 0,
      'Slabs & Multi-Storey': 0,
    };
    WORKS.forEach((w) => {
      counts[w.category] += 1;
    });
    return counts;
  }, []);

  const filteredWorks = useMemo(
    () =>
      activeCategory === 'All'
        ? WORKS
        : WORKS.filter((work) => work.category === activeCategory),
    [activeCategory]
  );

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      else if (e.key === 'ArrowRight') {
        setLightboxIndex((p) => (p === null ? null : (p + 1) % filteredWorks.length));
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((p) =>
          p === null ? null : (p - 1 + filteredWorks.length) % filteredWorks.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, filteredWorks.length]);

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || lightboxIndex === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 40) return;
    if (delta < 0) setLightboxIndex((lightboxIndex + 1) % filteredWorks.length);
    else setLightboxIndex((lightboxIndex - 1 + filteredWorks.length) % filteredWorks.length);
  };

  const activeWork = lightboxIndex !== null ? filteredWorks[lightboxIndex] : null;
  const repeatedTicker = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <>
      {/* SECTION 02 — HERO */}
      <section className="hero-shell" aria-label={`${BUSINESS.name} London hero`}>
        <div className="hero" id="top">
          <div className="hero-bg">
            {!heroImgFailed && (
              <picture>
                {!mobileHeroFailed && (
                  <source media="(max-width: 700px)" srcSet="/images/hero-mobile.jpg" />
                )}
                <img
                  ref={heroImgRef}
                  src="/images/hero.jpg"
                  alt="London construction site with tower cranes at dusk for MCA Reinforcement Ltd"
                  decoding="async"
                  fetchPriority="high"
                  referrerPolicy="no-referrer"
                  className={heroLoaded ? 'is-visible' : ''}
                  onLoad={() => setHeroLoaded(true)}
                  onError={handleHeroImgError}
                />
              </picture>
            )}
          </div>

          <div className="hero-body">
            <div>
              <p className="hero-kicker">
                TRUSTED LONDON STEEL FIXING SPECIALISTS
              </p>
              <h1>
                <span>Steel Fixing</span>
                <span className="text-gradient-hero">Across London</span>
              </h1>
              <p className="hero-lead">
                {BUSINESS.name} supports main contractors and concrete frame specialists with slab reinforcement, ground beams, crane bases, Level 1 transfer beams and Level 6+ roofs across {BUSINESS.location}.
              </p>

              <div className="hero-cta-row">
                <AppLink
                  to="/get-quote"
                  className="btn"
                  onClick={() => trackEvent('quote_click', { location: 'hero' })}
                >
                  Get a Quote <i>&rarr;</i>
                </AppLink>
                <button
                  type="button"
                  className="btn hero-btn-secondary"
                  onClick={() => onOpenCalculator()}
                >
                  Start My Estimate &rarr;
                </button>
              </div>

              <div className="h-meta">
                <div className="h-info">
                  <strong>
                    {BUSINESS.name} &middot; Led by Director {BUSINESS.owner}
                  </strong>
                  21+ years construction &amp; reinforcement experience &middot; {BUSINESS.email}
                </div>
                <div className="map-orb" aria-hidden="true">
                  <svg viewBox="0 0 100 100">
                    <path
                      d="M36 14 54 18l14 14 12 22-8 24-22 10-20-6-10-18 6-26z"
                      fill="#fff"
                      stroke="#bbb"
                      strokeWidth="1.2"
                    />
                    <path d="M44 50l14-4 10 10-6 12-14 2-8-10z" fill="#D1202F" />
                    <circle cx="53" cy="57" r="4" fill="#fff" />
                  </svg>
                </div>
              </div>
            </div>

            <form
              className="panel"
              id="quote"
              onSubmit={handleHeroSubmit}
              noValidate
            >
              <div className="tabs" role="tablist" aria-label="Inquiry type">
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'visit'}
                  className={activeTab === 'visit' ? 'active' : ''}
                  onClick={() => setActiveTab('visit')}
                >
                  Site Enquiry
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'quote'}
                  className={activeTab === 'quote' ? 'active' : ''}
                  onClick={() => setActiveTab('quote')}
                >
                  Subcontract Quote
                </button>
              </div>

              <div className="prog" aria-label={`Form progress ${progressStep} of 5`}>
                <div>
                  <i className={progressWidthClass} />
                </div>
                <span className="tabular-nums">{progressStep} of 5</span>
              </div>

              <label className="field">
                <span className="sr-only">Your name</span>
                <input
                  name="n"
                  placeholder="Your name"
                  required
                  autoComplete="name"
                  value={name}
                  onFocus={() => trackEvent('form_start', { source: 'hero_panel' })}
                  onChange={(e) => {
                    setHasInteracted(true);
                    setErrorMsg('');
                    setName(e.target.value);
                  }}
                />
              </label>

              <label className="field">
                <span className="sr-only">Phone or email</span>
                <input
                  name="p"
                  type="text"
                  placeholder="Phone or email"
                  required
                  autoComplete="email"
                  value={contact}
                  onChange={(e) => {
                    setHasInteracted(true);
                    setErrorMsg('');
                    setContact(e.target.value);
                  }}
                />
              </label>

              <label className="field">
                <span className="sr-only">Steel fixing scope</span>
                <select
                  name="s"
                  value={service}
                  onChange={(e) => {
                    setHasInteracted(true);
                    setService(e.target.value);
                  }}
                >
                  {SERVICE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </label>

              <label className="field">
                <span className="sr-only">Project details</span>
                <textarea
                  name="m"
                  placeholder="Tell us about your project (London site location, structural elements, pour dates)"
                  value={message}
                  onChange={(e) => {
                    setHasInteracted(true);
                    setMessage(e.target.value);
                  }}
                />
              </label>

              {errorMsg && (
                <p className="form-feedback is-error" role="alert">
                  {errorMsg}
                </p>
              )}

              <MagneticButton className="btn" type="submit">
                {activeTab === 'visit' ? 'Send Enquiry' : 'Request Subcontract Quote'} <i>&rarr;</i>
              </MagneticButton>

              {submittedUrl ? (
                <div className="form-feedback is-success" role="status">
                  <p>Enquiry prepared for {BUSINESS.owner}.</p>
                  <div className="form-success-actions">
                    <a href={submittedUrl}>Open email app &rarr;</a>
                    <button type="button" onClick={handleCopyDetails} className="copy-btn">
                      {copied ? 'Copied details' : 'Copy details'}
                    </button>
                  </div>
                </div>
              ) : (
                <small>Opens an email enquiry directly to {BUSINESS.email}.</small>
              )}
            </form>
          </div>

          <div className="stats-bar">
            {HERO_STATS.map((stat) => (
              <StatCell key={stat.label} stat={stat} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 03 — TRUST / CREDENTIAL STRIP + TICKER */}
      <section className="trust-strip-section" aria-label="Core business trust indicators">
        <div className="wrap">
          <div className="trust-strip-grid">
            {TRUST_STRIP_ITEMS.map((item) => (
              <div className="trust-strip-item" key={item.label}>
                <span className="trust-strip-ico" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                    <path d={item.iconPath} />
                  </svg>
                </span>
                <div>
                  <strong>{item.label}</strong>
                  <span>{item.detail}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="marq" aria-label="MCA Reinforcement Ltd services ticker">
        <div className="marq-track">
          {repeatedTicker.map((item, idx) => (
            <Fragment key={`${item.label}-${idx}`}>
              <span className="marq-item">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d={item.iconPath} />
                </svg>
                <span>{item.label}</span>
              </span>
              <span className="marq-sep" aria-hidden="true">
                &middot;
              </span>
            </Fragment>
          ))}
        </div>
      </div>

      {/* SECTION 04 — PRIMARY SERVICES */}
      <section className="services mt-12" id="services" aria-labelledby="services-heading">
        <div className="panel-glow panel-glow-red" aria-hidden="true" />
        <div className="panel-glow panel-glow-sage" aria-hidden="true" />
        <div className="wrap relative z-10">
          <div className="sv-head">
            <SectionHeading
              number="01"
              eyebrow="What We Do"
              title="How Can We Help You Today?"
              accent="Help You Today?"
              id="services-heading"
            />
            <p className="lead rv">
              From ground beams and crane bases to Level 1 transfer beams and Level 6+ roofs, explore specialist reinforcement packages across London.
            </p>
          </div>

          <div className="sv-grid">
            {SERVICES.map((serviceItem, i) => (
              <AppLink
                key={serviceItem.slug}
                to={`/services/${serviceItem.slug}`}
                className={`card rv ${serviceItem.delayClass}`}
              >
                <span className="n tabular-nums">0{i + 1}</span>
                <div className="ico">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d={serviceItem.iconPath} />
                  </svg>
                </div>
                <h3>{serviceItem.title}</h3>
                <p>{serviceItem.description}</p>
                <span className="card-benefit">{serviceItem.customerBenefit}</span>
                <span className="card-explore">Explore Service &rarr;</span>
              </AppLink>
            ))}
          </div>

          <div className="center rv">
            <AppLink to="/services" className="btn">
              View All Services <i>&rarr;</i>
            </AppLink>
          </div>
        </div>
      </section>

      {/* SECTION 05 — FEATURED PRICING FACTORS & COST GUIDES */}
      <section id="cost-guides" aria-labelledby="costs-heading">
        <div className="wrap">
          <div className="sv-head">
            <SectionHeading
              number="02"
              eyebrow="Pricing & Cost Factors"
              title="Clear Subcontract Pricing Built From Your Drawings."
              accent="From Your Drawings."
              id="costs-heading"
            />
            <p className="lead rv">
              Subcontract steel fixing rates depend on real bar schedules, tonnage and crane logistics rather than invented estimates. Explore what drives cost across each package.
            </p>
          </div>

          <div className="cost-preview-grid rv">
            {COST_GUIDES.slice(0, 4).map((guide) => (
              <article className="cost-preview-card" key={guide.slug}>
                <span className="text-xs font-bold uppercase tracking-wider text-[#8E0F1B]">
                  Cost Factor Guide
                </span>
                <h3>{guide.serviceTitle}</h3>
                <p>{guide.directAnswer}</p>
                <ul className="cost-factor-bullets">
                  {guide.pricingFactors.slice(0, 2).map((factor) => (
                    <li key={factor}>{factor}</li>
                  ))}
                </ul>
                <div className="cost-preview-actions">
                  <AppLink
                    to={`/costs/${guide.slug}`}
                    className="card-explore"
                    onClick={() => trackEvent('cost_guide_view', { guide: guide.slug })}
                  >
                    Read Cost Guide &rarr;
                  </AppLink>
                  <button
                    type="button"
                    className="service-quote-mini"
                    onClick={() => onOpenCalculator(guide.serviceTitle)}
                  >
                    Estimate Scope
                  </button>
                </div>
              </article>
            ))}
          </div>

          <div className="center rv">
            <AppLink to="/costs/slab-reinforcement" className="btn ghost">
              Explore Detailed Cost Guides &rarr;
            </AppLink>
          </div>
        </div>
      </section>

      <div className="section-divider" aria-hidden="true" />

      {/* SECTION 06 — WHY CHOOSE US */}
      <section id="why-choose-us" aria-labelledby="why-heading">
        <div className="wrap">
          <div className="sv-head">
            <SectionHeading
              number="03"
              eyebrow={`Why Choose ${BUSINESS.name}`}
              title="Good Work Matters. So Does The Experience Around It."
              accent="Experience Around It."
              id="why-heading"
            />
            <p className="lead rv">
              Every project is planned directly from structural drawings and led on site with disciplined safety and pour-date accountability.
            </p>
          </div>

          <div className="why-grid rv">
            {WHY_CHOOSE_ITEMS.map((item) => (
              <article className="why-card" key={item.title}>
                <span className="why-ico" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                    <path d={item.iconPath} />
                  </svg>
                </span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" aria-hidden="true" />

      {/* SECTION 07 — SIGNATURE WORK / PROJECTS */}
      <section id="works" aria-labelledby="works-heading">
        <div className="wrap">
          <div className="works-header-row">
            <SectionHeading
              number="04"
              eyebrow="Recent Work"
              title="See The Difference In The Details."
              accent="In The Details."
              lead="Take a look at completed reinforcement across ground beams, crane bases, Level 1 transfer beams and Level 6 roof steel."
              id="works-heading"
            />

            <div className="works-filters rv" role="tablist" aria-label="Filter projects by category">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === category}
                  className={`filter-btn ${activeCategory === category ? 'is-active' : ''}`}
                  onClick={() => {
                    setActiveCategory(category);
                    setLightboxIndex(null);
                  }}
                >
                  <span>{category}</span>
                  <span className="filter-count tabular-nums">{categoryCounts[category]}</span>
                </button>
              ))}
            </div>
          </div>

          <div className={`works-grid ${activeCategory !== 'All' ? 'is-filtered' : ''}`}>
            {filteredWorks.map((work, index) => (
              <button
                key={work.slug}
                type="button"
                className={`work-tile ${activeCategory === 'All' ? work.gridClass : 'w-filtered'}`}
                onClick={() => setLightboxIndex(index)}
                aria-label={`View ${work.label} project photo`}
              >
                <ImageSlot
                  image={work.image}
                  alt={`${work.label} by ${BUSINESS.name}`}
                  className="w-full h-full"
                >
                  <div className="work-scrim">
                    <span className="work-cat">
                      {work.category} &middot; {work.location}
                    </span>
                    <strong className="work-title">{work.label}</strong>
                    <span className="work-subline">{work.summary}</span>
                  </div>
                </ImageSlot>
              </button>
            ))}
          </div>

          <div className="center rv">
            <AppLink to="/projects" className="btn">
              View All Projects <i>&rarr;</i>
            </AppLink>
          </div>
        </div>

        {activeWork && lightboxIndex !== null && (
          <div
            className="lightbox-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={`${activeWork.label} project preview`}
            onClick={() => setLightboxIndex(null)}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div className="lightbox-dialog" onClick={(e) => e.stopPropagation()}>
              <div className="lightbox-top">
                <div>
                  <strong className="lightbox-title">{activeWork.label}</strong>
                  <span className="lightbox-meta tabular-nums">
                    {activeWork.category} &middot; {activeWork.location} &middot; {lightboxIndex + 1} /{' '}
                    {filteredWorks.length}
                  </span>
                </div>
                <button
                  type="button"
                  className="lightbox-close"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close gallery lightbox"
                >
                  &times;
                </button>
              </div>

              <div className="lightbox-media">
                <ImageSlot
                  image={activeWork.image}
                  alt={`${activeWork.label} by ${BUSINESS.name}`}
                  className="aspect-[16/10] w-full"
                  loading="eager"
                />
              </div>

              <p className="mt-3 text-sm text-white/80">{activeWork.scopeDetails}</p>

              <div className="lightbox-controls">
                <button
                  type="button"
                  className="lightbox-nav"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + filteredWorks.length) % filteredWorks.length
                    )
                  }
                >
                  &larr; Prev
                </button>
                <AppLink
                  to={`/projects/${activeWork.slug}`}
                  className="lightbox-ig"
                  onClick={() => {
                    trackEvent('project_view', { project: activeWork.slug });
                    setLightboxIndex(null);
                  }}
                >
                  View Full Project Details &rarr;
                </AppLink>
                <button
                  type="button"
                  className="lightbox-nav"
                  onClick={() => setLightboxIndex((lightboxIndex + 1) % filteredWorks.length)}
                >
                  Next &rarr;
                </button>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* SECTION 08 — HOW WE WORK (6-STEP JOURNEY) */}
      <section className="process" id="process" aria-labelledby="process-heading">
        <div className="panel-glow panel-glow-dark-red" aria-hidden="true" />
        <div className="panel-glow panel-glow-dark-right" aria-hidden="true" />
        <div className="wrap relative z-10">
          <div className="process-head">
            <SectionHeading
              number="05"
              eyebrow="Our Process"
              title="From First Enquiry To A Job Well Done."
              accent="Job Well Done."
              lead="Six structured steps from initial drawing review through on-site steel fixing and pour-ready inspection."
              id="process-heading"
            />
            <ol className="process-index process-index-6" aria-hidden="true">
              {PROCESS_STEPS.map((step, i) => (
                <li key={step.title} className="tabular-nums">
                  <span>0{i + 1}</span>
                  <span>{step.title}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="tl-story" id="tl" ref={timelineRef}>
            <div className="tl-rail" aria-hidden="true">
              <div className="tl-fill" id="fill" ref={fillRef} />
            </div>

            {PROCESS_STEPS.map((step, i) => {
              const sideClass = i % 2 === 0 ? 'is-left' : 'is-right';
              return (
                <article className={`step-item ${sideClass}`} key={step.title}>
                  <div className="step-dot tabular-nums" aria-hidden="true">
                    0{i + 1}
                  </div>
                  <div className="step-card">
                    <ImageSlot
                      image={step.image}
                      alt={`${step.title} — ${BUSINESS.name}`}
                      className="aspect-[16/10]"
                      imgClassName={step.image === 'step-4.jpg' ? 'object-top' : ''}
                    />
                    <div className="step-txt">
                      <span className="step-kicker tabular-nums">Step 0{i + 1}</span>
                      <h3>{step.title}</h3>
                      <p>{step.description}</p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="center mt-12">
            <AppLink to="/how-we-work" className="btn">
              See Our Full Working Process <i>&rarr;</i>
            </AppLink>
          </div>
        </div>
      </section>

      {/* SECTION 09 — INSTANT QUOTE CALCULATOR PREVIEW */}
      <section className="calc-cta-section" aria-labelledby="calc-cta-heading">
        <div className="wrap">
          <div className="calc-cta-banner rv">
            <div>
              <span className="eyebrow">06 &middot; Plan Your Project</span>
              <h2 id="calc-cta-heading">
                Curious About What Your Project Might Cost?
              </h2>
              <p className="lead">
                Tell us a little about the work you need—structural element, drawing readiness and London postcode—and we&rsquo;ll help you take the next step.
              </p>
            </div>
            <div className="calc-cta-actions">
              <button
                type="button"
                className="btn"
                onClick={() => onOpenCalculator()}
              >
                Get My Estimate <i>&rarr;</i>
              </button>
              <a
                href={BUSINESS.emailHref}
                className="btn ghost"
                onClick={() => trackEvent('email_click', { location: 'calculator_banner' })}
              >
                Email {BUSINESS.email}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10 — AREAS WE COVER */}
      <section id="contact" className="pt-0" aria-labelledby="contact-heading">
        <div className="wrap">
          <SectionHeading
            number="07"
            eyebrow="Local To You"
            title="Serving Contractors Across London & Greater London."
            accent="London & Greater London."
            id="contact-heading"
          />
          <div className="mapbox rv">
            <div className="info">
              <h3>Covering construction sites across Central, North, South, East &amp; West London.</h3>
              <p className="text-white/80 text-[15.5px]">
                Based in {BUSINESS.location}, we mobilise experienced steel fixing gangs for slabs, ground beams, transfer beams, crane bases and multi-storey roofs across London and surrounding UK projects.
              </p>
              <div className="row">
                <i aria-hidden="true">&#9874;</i>
                <span>
                  {BUSINESS.owner} &mdash; {BUSINESS.role}
                </span>
              </div>
              <div className="row">
                <i aria-hidden="true">&#9993;</i>
                <a
                  href={BUSINESS.emailHref}
                  onClick={() => trackEvent('email_click', { location: 'home_map' })}
                >
                  {BUSINESS.email}
                </a>
              </div>
              <div className="areas-block">
                <span className="areas-label">Regional Pages</span>
                <div className="flex flex-wrap gap-2 mt-2">
                  {AREA_REGIONS.map((region) => (
                    <AppLink
                      key={region.slug}
                      to={`/areas/${region.slug}`}
                      className="text-xs font-semibold px-3 py-1.5 rounded-full bg-white/10 hover:bg-[#D1202F] text-white transition-colors"
                    >
                      {region.name}
                    </AppLink>
                  ))}
                </div>
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <AppLink to="/areas" className="btn">
                  View All Areas <i>&rarr;</i>
                </AppLink>
                <a
                  href={BUSINESS.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn ft-btn-secondary"
                  onClick={() => trackEvent('google_maps_click', { location: 'home_map' })}
                >
                  Find Us on Google Maps &rarr;
                </a>
              </div>
            </div>

            <iframe
              title="London service area map for MCA Reinforcement Ltd"
              loading="lazy"
              src="https://www.google.com/maps?q=London,United+Kingdom&output=embed"
            />
          </div>
        </div>
      </section>

      <div className="section-divider" aria-hidden="true" />

      {/* SECTION 11 — FAQ */}
      <section id="faq" aria-labelledby="faq-heading">
        <div className="wrap faq">
          <div>
            <SectionHeading
              number="08"
              eyebrow="Common Questions"
              title="Everything You May Want To Know Before Getting Started."
              accent="Getting Started."
              id="faq-heading"
            />
            <div className="flex flex-wrap gap-3">
              <MagneticAnchor
                className="btn ghost rv"
                href={BUSINESS.emailHref}
                onClick={() => trackEvent('email_click', { location: 'faq' })}
              >
                Got drawings? Email Max
              </MagneticAnchor>
              <AppLink to="/faq" className="btn ghost rv">
                View All FAQs &rarr;
              </AppLink>
            </div>
          </div>

          <div className="rv">
            {FAQS.map((item) => (
              <details key={item.question} open={item.defaultOpen}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" aria-hidden="true" />

      {/* SECTION 12 — REAL CUSTOMER QUESTIONS & STRAIGHT ANSWERS */}
      <section id="questions-preview" aria-labelledby="questions-heading">
        <div className="wrap">
          <div className="sv-head">
            <SectionHeading
              number="09"
              eyebrow="Real Questions. Straight Answers."
              title="Questions Contractors Actually Ask Us."
              accent="Actually Ask Us."
              id="questions-heading"
            />
            <p className="lead rv">
              Practical, technical answers drawn from common site, programme and tender conversations on London concrete frames.
            </p>
          </div>

          <div className="qa-preview-grid rv">
            {CUSTOMER_QUESTIONS.slice(0, 4).map((q) => (
              <article className="qa-card" key={q.id}>
                <span className="qa-cat">{q.category}</span>
                <h3>{q.question}</h3>
                <p>{q.shortAnswer}</p>
                <div className="qa-card-foot">
                  <AppLink to={`/services/${q.serviceSlug}`} className="card-explore">
                    Related: {q.serviceTitle} &rarr;
                  </AppLink>
                </div>
              </article>
            ))}
          </div>

          <div className="center rv">
            <AppLink to="/questions" className="btn ghost">
              Browse Full Questions &amp; Answers &rarr;
            </AppLink>
          </div>
        </div>
      </section>

      {/* SECTION 13 — CUSTOMER REVIEWS / SITE TRACK RECORD */}
      <section id="reviews" aria-labelledby="reviews-heading">
        <div className="wrap">
          <div className="rev-head">
            <SectionHeading
              number="10"
              eyebrow="Client Trust"
              title="Trusted By Contractors Who Value Quality Workmanship."
              accent="Quality Workmanship."
              id="reviews-heading"
            />
            <div className="score rv">
              <b className="tabular-nums">21+</b>
              <div>
                <div className="score-title">Years in UK construction</div>
                <span className="font-medium opacity-70">
                  Led by {BUSINESS.owner} &middot; 500+ trade connections
                </span>
              </div>
            </div>
          </div>

          <div className="track-grid rv">
            {TRACK_RECORD.map((item) => (
              <article className="rcard" key={item.title}>
                <div className="rcard-meta">
                  <span className="tabular-nums font-bold text-[#8E0F1B]">{item.metric}</span>
                  <span aria-hidden="true">&middot;</span>
                  <span>{item.scope}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>

          <div className="center rv">
            <AppLink to="/reviews" className="btn ghost">
              View Track Record &amp; Leave Feedback &rarr;
            </AppLink>
          </div>
        </div>
      </section>

      {/* SECTION 14 — ABOUT THE BUSINESS PREVIEW */}
      <section id="about" className="pt-0" aria-labelledby="about-heading">
        <div className="wrap about">
          <ImageSlot
            image="about.jpg"
            alt="MCA Reinforcement Ltd steel fixers setting a heavy foundation rebar cage on site"
            className="rv"
          >
            <div className="tag">
              <i>&#9874;</i>
              <div>
                21+ Years
                <br />
                <small className="font-medium opacity-75">Construction &amp; steel fixing</small>
              </div>
            </div>
          </ImageSlot>

          <div>
            <SectionHeading
              number="11"
              eyebrow="The People Behind The Work"
              title="A Little About The People You Are Trusting With Your Project."
              accent="With Your Project."
              id="about-heading"
            />
            <p className="lead rv">
              {BUSINESS.name} is led by Director {BUSINESS.owner}, backed by 21 years in the UK construction industry. From ground beams and crane bases to Level 1 transfer beams and Level 6 roofs, our crews deliver clean finishes and safe sites every single day.
            </p>
            <ul className="checks rv">
              {ABOUT_CHECKS.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3 rv">
              <AppLink className="btn" to="/team">
                Meet {BUSINESS.owner} &amp; Team <i>&rarr;</i>
              </AppLink>
              <AppLink className="btn ghost" to="/why-us">
                Why Choose Us &rarr;
              </AppLink>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 15 — FINAL CONVERSION CTA */}
      <section className="pt-0 pb-16" aria-labelledby="final-cta-heading">
        <div className="wrap">
          <div className="final-conv-box rv">
            <div>
              <span className="eyebrow">Ready To Book Or Tender?</span>
              <h2 id="final-cta-heading">Ready To Get Your Project Moving?</h2>
              <p className="lead">
                Tell us what you need and we&rsquo;ll help you take the next step—whether that is pricing drawings, confirming pour-date capacity, or arranging a fast callback.
              </p>
              <div className="subpage-cta-row">
                <AppLink
                  to="/get-quote"
                  className="btn"
                  onClick={() => trackEvent('quote_click', { location: 'home_final_cta' })}
                >
                  Request a Quote <i>&rarr;</i>
                </AppLink>
                <a
                  href={BUSINESS.emailHref}
                  className="btn ghost"
                  onClick={() => trackEvent('email_click', { location: 'home_final_cta' })}
                >
                  Email {BUSINESS.email}
                </a>
              </div>
            </div>

            <div className="subpage-white-panel">
              <span className="eyebrow">Quick Response</span>
              <h3 className="mb-3">Request a Short Callback</h3>
              <EnquiryForm
                variant="callback"
                source="home_final_callback"
                formId="home-callback-form"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
