import { useEffect, useRef, useState } from 'react';
import { BUSINESS, COST_GUIDES, SECTOR_GROUPS, SERVICES } from '../data/siteData';
import { trackEvent } from '../lib/analytics';
import { AppLink, useRouter } from '../lib/router';

type MenuKey = 'services' | 'company' | null;

interface GlobalHeaderProps {
  onOpenCalculator: (serviceTitle?: string) => void;
  onOpenVoiceAssistant: () => void;
}

export function GlobalHeader({
  onOpenCalculator,
  onOpenVoiceAssistant,
}: GlobalHeaderProps) {
  const { pathname, navigate } = useRouter();
  const [activeMenu, setActiveMenu] = useState<MenuKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<MenuKey>(null);
  const [isScrolled, setIsScrolled] = useState(false);

  const headerRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  const clearCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const openMenu = (key: MenuKey) => {
    clearCloseTimer();
    setActiveMenu(key);
  };

  const scheduleClose = () => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setActiveMenu(null);
    }, 150);
  };

  useEffect(() => {
    setActiveMenu(null);
    setMobileOpen(false);
    setMobileAccordion(null);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 44);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveMenu(null);
        setMobileOpen(false);
      }
    };
    const onPointerDown = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setActiveMenu(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onPointerDown);
      clearCloseTimer();
    };
  }, []);

  const handleLinkAction = () => {
    setActiveMenu(null);
    setMobileOpen(false);
  };

  const isCompanyRoute =
    pathname === '/why-us' ||
    pathname === '/about' ||
    pathname === '/how-we-work' ||
    pathname === '/team' ||
    pathname.startsWith('/projects') ||
    pathname === '/our-work' ||
    pathname === '/faq' ||
    pathname === '/questions' ||
    pathname === '/privacy';

  return (
    <div ref={headerRef} className={`global-header-wrap ${isScrolled ? 'is-scrolled' : ''}`}>
      {/* ROW 1 — TOP UTILITY / TRUST BAR */}
      <div className="utility-bar" role="region" aria-label="Company credentials and direct contact">
        <div className="utility-bar-inner">
          <div className="utility-left">
            <span className="utility-item">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
              <span>21+ Years Construction Experience</span>
            </span>
            <span className="utility-sep" aria-hidden="true" />
            <span className="utility-item utility-hide-sm">
              <span>Director-Led by {BUSINESS.owner}</span>
            </span>
            <span className="utility-sep utility-hide-md" aria-hidden="true" />
            <span className="utility-item utility-hide-md">
              <span>100% H&amp;S Site Focus</span>
            </span>
          </div>

          <div className="utility-right">
            {BUSINESS.phone && BUSINESS.phoneHref && (
              <a
                href={BUSINESS.phoneHref}
                className="utility-link"
                onClick={() => trackEvent('phone_click', { location: 'utility_bar' })}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <span>{BUSINESS.phone}</span>
              </a>
            )}

            {BUSINESS.whatsappNumber && (
              <a
                href={`https://wa.me/${BUSINESS.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="utility-whatsapp"
                onClick={() => trackEvent('whatsapp_click', { location: 'utility_bar' })}
              >
                <span>WhatsApp</span>
              </a>
            )}

            <a
              href={BUSINESS.emailHref}
              className="utility-link"
              onClick={() => trackEvent('email_click', { location: 'utility_bar' })}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
              <span>{BUSINESS.email}</span>
            </a>

            <span className="utility-sep utility-hide-xs" aria-hidden="true" />

            <AppLink to="/areas" className="utility-link utility-hide-xs">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <span>London, UK</span>
            </AppLink>
          </div>
        </div>
      </div>

      {/* ROW 2 — PRIMARY NAVIGATION (HOME · SERVICES ▼ · AREAS · REVIEWS · CONTACT · COMPANY ▼ · GET A QUOTE →) */}
      <header className="primary-nav-bar">
        <div className="primary-nav-inner">
          <AppLink className="brand-lockup" to="/" aria-label={`${BUSINESS.name} home`}>
            <span className="brand-mark" aria-hidden="true">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4 8h16M4 16h16M8 4v16M16 4v16" />
              </svg>
            </span>
            <span className="brand-text">{BUSINESS.shortName}</span>
          </AppLink>

          <nav className="primary-nav-links" aria-label="Main navigation">
            <AppLink
              to="/"
              className={`nav-item ${pathname === '/' ? 'is-current' : ''}`}
              onClick={handleLinkAction}
            >
              Home
            </AppLink>

            <div
              className="nav-trigger-wrap"
              onMouseEnter={() => openMenu('services')}
              onMouseLeave={scheduleClose}
            >
              <button
                type="button"
                className={`nav-item nav-dropdown-btn ${
                  pathname.startsWith('/services') || pathname.startsWith('/costs') || pathname.startsWith('/problems')
                    ? 'is-current'
                    : ''
                } ${activeMenu === 'services' ? 'is-open' : ''}`}
                aria-expanded={activeMenu === 'services'}
                aria-haspopup="true"
                onClick={() =>
                  setActiveMenu((prev) => (prev === 'services' ? null : 'services'))
                }
              >
                <span>Services</span>
                <svg className="nav-chevron" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>
            </div>

            <AppLink
              to="/areas"
              className={`nav-item ${pathname.startsWith('/areas') ? 'is-current' : ''}`}
              onClick={handleLinkAction}
            >
              Areas
            </AppLink>

            <AppLink
              to="/reviews"
              className={`nav-item ${pathname === '/reviews' ? 'is-current' : ''}`}
              onClick={handleLinkAction}
            >
              Reviews
            </AppLink>

            <AppLink
              to="/contact"
              className={`nav-item ${pathname === '/contact' ? 'is-current' : ''}`}
              onClick={handleLinkAction}
            >
              Contact
            </AppLink>

            <div
              className="nav-trigger-wrap"
              onMouseEnter={() => openMenu('company')}
              onMouseLeave={scheduleClose}
            >
              <button
                type="button"
                className={`nav-item nav-dropdown-btn ${
                  isCompanyRoute ? 'is-current' : ''
                } ${activeMenu === 'company' ? 'is-open' : ''}`}
                aria-expanded={activeMenu === 'company'}
                aria-haspopup="true"
                onClick={() =>
                  setActiveMenu((prev) => (prev === 'company' ? null : 'company'))
                }
              >
                <span>Company</span>
                <svg className="nav-chevron" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>
            </div>
          </nav>

          <div className="primary-nav-actions">
            <AppLink
              to="/get-quote"
              className="btn nav-cta-btn"
              onClick={() => {
                handleLinkAction();
                trackEvent('quote_click', { location: 'header' });
              }}
            >
              <span>Get a Quote</span>
              <i aria-hidden="true">&rarr;</i>
            </AppLink>

            <button
              type="button"
              className="mobile-menu-toggle"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                {mobileOpen ? (
                  <path d="M18 6 6 18M6 6l12 12" />
                ) : (
                  <path d="M4 7h16M4 12h16M4 17h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* DESKTOP MEGA-MENU BACKDROP */}
        {activeMenu && (
          <div
            className="mega-backdrop"
            aria-hidden="true"
            onClick={() => setActiveMenu(null)}
          />
        )}

        {/* SERVICES MEGA MENU — ~980px, Dark Left Panel + 2x4 Grid + 2 Bottom Groups */}
        {activeMenu === 'services' && (
          <div
            className="mega-overlay-wrap"
            role="region"
            aria-label="Services menu"
            onMouseEnter={clearCloseTimer}
            onMouseLeave={scheduleClose}
          >
            <div className="mega-card-shell mega-services-shell">
              <div className="mega-accent-line" aria-hidden="true" />
              <div className="mega-shell-grid mega-services-cols">
                <div className="mega-dark-panel">
                  <span className="mega-eyebrow-dark">OUR SERVICES</span>
                  <h3>Built for slabs, ground beams, transfer beams and multi-storey frames.</h3>
                  <p>
                    Specialist steel fixing and concrete reinforcement subcontract packages serving main contractors and RC frame builders across London &amp; the UK.
                  </p>
                  <ul className="mega-dark-list">
                    <li>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                      </svg>
                      <span>21+ years construction leadership by {BUSINESS.owner}</span>
                    </li>
                    <li>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                        <path d="m9 12 2 2 4-4m6 2a9 9 0 1 1-18 0 9 9 0 0 1 18 0z" />
                      </svg>
                      <span>Pour-ready cover, laps &amp; deck housekeeping checked</span>
                    </li>
                    <li>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                      </svg>
                      <span>Fast gang mobilisation across London &amp; Greater London</span>
                    </li>
                  </ul>
                  <AppLink
                    to="/services"
                    className="btn mega-left-cta"
                    onClick={handleLinkAction}
                  >
                    Explore All Services <i>&rarr;</i>
                  </AppLink>
                </div>

                <div className="mega-right">
                  <div className="mega-grid-2col">
                    <AppLink
                      to="/services"
                      className="mega-card"
                      onClick={handleLinkAction}
                    >
                      <span className="mega-card-ico" aria-hidden="true">
                        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
                          <path d="M3 7h18M3 12h18M3 17h18" />
                        </svg>
                      </span>
                      <span className="mega-card-body">
                        <strong>All Services</strong>
                        <span>Overview of structural substructure, slab &amp; frame fixing.</span>
                      </span>
                      <span className="mega-card-arrow" aria-hidden="true">&rarr;</span>
                    </AppLink>

                    {SERVICES.map((svc) => (
                      <AppLink
                        key={svc.slug}
                        to={`/services/${svc.slug}`}
                        className="mega-card"
                        onClick={handleLinkAction}
                      >
                        <span className="mega-card-ico" aria-hidden="true">
                          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                            <path d={svc.iconPath} />
                          </svg>
                        </span>
                        <span className="mega-card-body">
                          <strong>{svc.title}</strong>
                          <span>{svc.customerBenefit}</span>
                        </span>
                        <span className="mega-card-arrow" aria-hidden="true">&rarr;</span>
                      </AppLink>
                    ))}

                    <button
                      type="button"
                      className="mega-card"
                      onClick={() => {
                        handleLinkAction();
                        onOpenCalculator();
                      }}
                    >
                      <span className="mega-card-ico" aria-hidden="true">
                        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                          <rect width="16" height="20" x="4" y="2" rx="2" />
                          <path d="M8 6h8M8 10h8M8 14h2M14 14h2M8 18h2M14 18h2" />
                        </svg>
                      </span>
                      <span className="mega-card-body">
                        <strong>Scope Estimate Builder</strong>
                        <span>Build a tailored subcontract quote summary in 4 steps.</span>
                      </span>
                      <span className="mega-card-arrow" aria-hidden="true">&rarr;</span>
                    </button>
                  </div>

                  <div className="mega-bottom mega-bottom-split">
                    <div className="mega-bottom-group">
                      <span className="mega-bottom-label">POPULAR COST GUIDES</span>
                      <div className="mega-pills">
                        {COST_GUIDES.slice(0, 5).map((cg) => (
                          <AppLink
                            key={cg.slug}
                            to={`/costs/${cg.slug}`}
                            className="mega-shortcut"
                            onClick={handleLinkAction}
                          >
                            {cg.shortLabel}
                          </AppLink>
                        ))}
                      </div>
                    </div>

                    <div className="mega-bottom-group">
                      <span className="mega-bottom-label">WHO WE WORK WITH</span>
                      <div className="mega-pills">
                        {SECTOR_GROUPS.map((sector) => (
                          <AppLink
                            key={sector.slug}
                            to={sector.targetRoute}
                            className="mega-shortcut"
                            onClick={handleLinkAction}
                          >
                            {sector.title}
                          </AppLink>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* COMPANY MEGA MENU — ~760px, Dark Left Panel + 2x5 Grid, NO bottom pills */}
        {activeMenu === 'company' && (
          <div
            className="mega-overlay-wrap"
            role="region"
            aria-label="Company navigation menu"
            onMouseEnter={clearCloseTimer}
            onMouseLeave={scheduleClose}
          >
            <div className="mega-card-shell mega-company-shell">
              <div className="mega-accent-line" aria-hidden="true" />
              <div className="mega-shell-grid mega-company-cols">
                <div className="mega-dark-panel">
                  <span className="mega-eyebrow-dark">WHY CLIENTS CHOOSE US</span>
                  <h3>Clear scope, clean work zones, reliable pour dates.</h3>
                  <ul className="mega-dark-list">
                    <li>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      </svg>
                      <span>Clear communication from drawings before start</span>
                    </li>
                    <li>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                        <path d="m9 12 2 2 4-4m6 2a9 9 0 1 1-18 0 9 9 0 0 1 18 0z" />
                      </svg>
                      <span>Tidy decks &amp; pour-ready pre-inspection sign-off</span>
                    </li>
                    <li>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                        <circle cx="9" cy="7" r="4" />
                      </svg>
                      <span>Director-led squads backed by 21+ years on site</span>
                    </li>
                  </ul>
                </div>

                <div className="mega-right">
                  <div className="mega-grid-2col">
                    <AppLink to="/why-us" className="mega-card" onClick={handleLinkAction}>
                      <span className="mega-card-ico" aria-hidden="true">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
                          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                        </svg>
                      </span>
                      <span className="mega-card-body">
                        <strong>Why Us</strong>
                        <span>Experience, working standards &amp; London capabilities.</span>
                      </span>
                    </AppLink>

                    <AppLink to="/how-we-work" className="mega-card" onClick={handleLinkAction}>
                      <span className="mega-card-ico" aria-hidden="true">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
                          <path d="M3 12h18M15 6l6 6-6 6" />
                        </svg>
                      </span>
                      <span className="mega-card-body">
                        <strong>How We Work</strong>
                        <span>6 steps from drawings review to pour-ready handover.</span>
                      </span>
                    </AppLink>

                    <AppLink to="/projects" className="mega-card" onClick={handleLinkAction}>
                      <span className="mega-card-ico" aria-hidden="true">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
                          <rect width="18" height="18" x="3" y="3" rx="2" />
                          <circle cx="9" cy="9" r="2" />
                          <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
                        </svg>
                      </span>
                      <span className="mega-card-body">
                        <strong>Projects</strong>
                        <span>Real ground beams, crane bases, transfer beams &amp; roofs.</span>
                      </span>
                    </AppLink>

                    <button
                      type="button"
                      className="mega-card"
                      onClick={() => {
                        handleLinkAction();
                        onOpenVoiceAssistant();
                      }}
                    >
                      <span className="mega-card-ico" aria-hidden="true">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
                          <rect x="9" y="2" width="6" height="11" rx="3" />
                          <path d="M5 10a7 7 0 0 0 14 0" />
                          <path d="M12 17v5M8 22h8" />
                        </svg>
                      </span>
                      <span className="mega-card-body">
                        <strong>Ask AI / Voice Assistant</strong>
                        <span>Speak or type questions about scope &amp; coverage.</span>
                      </span>
                    </button>

                    <AppLink to="/team" className="mega-card" onClick={handleLinkAction}>
                      <span className="mega-card-ico" aria-hidden="true">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
                          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                          <circle cx="12" cy="7" r="4" />
                        </svg>
                      </span>
                      <span className="mega-card-body">
                        <strong>Leadership &amp; Team</strong>
                        <span>Meet Director {BUSINESS.owner} and our supervision model.</span>
                      </span>
                    </AppLink>

                    <AppLink to="/get-quote" className="mega-card" onClick={handleLinkAction}>
                      <span className="mega-card-ico" aria-hidden="true">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
                          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                          <path d="M9 15l2 2 4-4" />
                        </svg>
                      </span>
                      <span className="mega-card-body">
                        <strong>Request a Quote</strong>
                        <span>Send drawings, BBS or arrange a site assessment.</span>
                      </span>
                    </AppLink>

                    <AppLink to="/questions" className="mega-card" onClick={handleLinkAction}>
                      <span className="mega-card-ico" aria-hidden="true">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
                          <circle cx="12" cy="12" r="10" />
                          <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3M12 17h.01" />
                        </svg>
                      </span>
                      <span className="mega-card-body">
                        <strong>Customer Q&amp;A</strong>
                        <span>Straight technical answers for contractors &amp; QSs.</span>
                      </span>
                    </AppLink>

                    <AppLink to="/faq" className="mega-card" onClick={handleLinkAction}>
                      <span className="mega-card-ico" aria-hidden="true">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
                          <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
                        </svg>
                      </span>
                      <span className="mega-card-body">
                        <strong>Common FAQs</strong>
                        <span>Clear answers on tendering, areas &amp; mobilisation.</span>
                      </span>
                    </AppLink>

                    <AppLink to="/privacy" className="mega-card" onClick={handleLinkAction}>
                      <span className="mega-card-ico" aria-hidden="true">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
                          <rect width="18" height="11" x="3" y="11" rx="2" />
                          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                        </svg>
                      </span>
                      <span className="mega-card-body">
                        <strong>Policies &amp; Privacy</strong>
                        <span>How drawings and enquiry details are handled safely.</span>
                      </span>
                    </AppLink>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* MOBILE DRAWER WITH ACCORDIONS */}
        {mobileOpen && (
          <div className="mobile-nav-panel" role="dialog" aria-label="Mobile navigation">
            <div className="mobile-nav-scroll">
              <AppLink to="/" className="mobile-nav-link" onClick={handleLinkAction}>
                Home
              </AppLink>

              <div className="mobile-accordion">
                <button
                  type="button"
                  className="mobile-accordion-trigger"
                  aria-expanded={mobileAccordion === 'services'}
                  onClick={() =>
                    setMobileAccordion((prev) => (prev === 'services' ? null : 'services'))
                  }
                >
                  <span>Services</span>
                  <span>{mobileAccordion === 'services' ? '−' : '+'}</span>
                </button>
                {mobileAccordion === 'services' && (
                  <div className="mobile-accordion-list">
                    <AppLink to="/services" onClick={handleLinkAction}>
                      All Steel Fixing Services
                    </AppLink>
                    {SERVICES.map((svc) => (
                      <AppLink
                        key={svc.slug}
                        to={`/services/${svc.slug}`}
                        onClick={handleLinkAction}
                      >
                        {svc.title}
                      </AppLink>
                    ))}
                    <AppLink to="/costs/slab-reinforcement" onClick={handleLinkAction}>
                      Pricing &amp; Cost Factors
                    </AppLink>
                    <AppLink to="/problems/pour-date-delays" onClick={handleLinkAction}>
                      Site Problem Guides
                    </AppLink>
                  </div>
                )}
              </div>

              <AppLink to="/areas" className="mobile-nav-link" onClick={handleLinkAction}>
                Areas
              </AppLink>
              <AppLink to="/reviews" className="mobile-nav-link" onClick={handleLinkAction}>
                Reviews
              </AppLink>
              <AppLink to="/contact" className="mobile-nav-link" onClick={handleLinkAction}>
                Contact
              </AppLink>

              <div className="mobile-accordion">
                <button
                  type="button"
                  className="mobile-accordion-trigger"
                  aria-expanded={mobileAccordion === 'company'}
                  onClick={() =>
                    setMobileAccordion((prev) => (prev === 'company' ? null : 'company'))
                  }
                >
                  <span>Company</span>
                  <span>{mobileAccordion === 'company' ? '−' : '+'}</span>
                </button>
                {mobileAccordion === 'company' && (
                  <div className="mobile-accordion-list">
                    <AppLink to="/why-us" onClick={handleLinkAction}>
                      Why Us &amp; About {BUSINESS.shortName}
                    </AppLink>
                    <AppLink to="/how-we-work" onClick={handleLinkAction}>
                      How We Work (6 Steps)
                    </AppLink>
                    <AppLink to="/projects" onClick={handleLinkAction}>
                      Projects Gallery
                    </AppLink>
                    <AppLink to="/team" onClick={handleLinkAction}>
                      Leadership ({BUSINESS.owner})
                    </AppLink>
                    <AppLink to="/questions" onClick={handleLinkAction}>
                      Customer Q&amp;A
                    </AppLink>
                    <AppLink to="/faq" onClick={handleLinkAction}>
                      Common FAQs
                    </AppLink>
                    <button
                      type="button"
                      className="text-left px-3 py-2.5 text-[14.5px] font-semibold text-[#8E0F1B]"
                      onClick={() => {
                        handleLinkAction();
                        onOpenVoiceAssistant();
                      }}
                    >
                      Ask AI / Voice Assistant
                    </button>
                  </div>
                )}
              </div>

              <div className="mobile-nav-ctas">
                <button
                  type="button"
                  className="btn w-full justify-center"
                  onClick={() => {
                    handleLinkAction();
                    navigate('/get-quote');
                    trackEvent('quote_click', { location: 'mobile_drawer' });
                  }}
                >
                  Get a Quote <i>&rarr;</i>
                </button>
                <button
                  type="button"
                  className="btn ghost w-full justify-center"
                  onClick={() => {
                    handleLinkAction();
                    onOpenCalculator();
                  }}
                >
                  Start Scope Estimate &rarr;
                </button>
              </div>
            </div>
          </div>
        )}
      </header>
    </div>
  );
}
