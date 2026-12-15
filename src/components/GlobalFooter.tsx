import { BUSINESS, SERVICES } from '../data/siteData';
import { trackEvent } from '../lib/analytics';
import { AppLink } from '../lib/router';

interface GlobalFooterProps {
  onOpenCalculator: (serviceTitle?: string) => void;
}

export function GlobalFooter({ onOpenCalculator }: GlobalFooterProps) {
  return (
    <footer className="ft">
      <div className="cta">
        <h2>
          Ready To Get Your <span className="text-gradient-hero">Project Moving?</span>
        </h2>
        <div className="ft-cta-row">
          <AppLink
            className="btn"
            to="/get-quote"
            onClick={() => trackEvent('quote_click', { location: 'footer_banner' })}
          >
            Request a Quote <i>&rarr;</i>
          </AppLink>
          <button
            type="button"
            className="btn ft-btn-secondary"
            onClick={() => onOpenCalculator()}
          >
            Get My Estimate &rarr;
          </button>
        </div>
      </div>

      <div className="gp">
        <div className="cols">
          <div>
            <AppLink to="/" className="footer-brand">
              <span className="footer-brand-mark" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1">
                  <path d="M4 8h16M4 16h16M8 4v16M16 4v16" />
                </svg>
              </span>
              <span>{BUSINESS.name}</span>
            </AppLink>
            <p className="mt-3">
              Specialist steel fixing &amp; concrete reinforcement subcontractor led by Director {BUSINESS.owner} with 21+ years in UK construction.
            </p>
            <p>{BUSINESS.coverageLabel}</p>
          </div>

          <div>
            <h4>Services</h4>
            {SERVICES.map((svc) => (
              <AppLink key={svc.slug} to={`/services/${svc.slug}`}>
                {svc.shortTitle}
              </AppLink>
            ))}
            <AppLink to="/services">View All Services</AppLink>
          </div>

          <div>
            <h4>Quick Links</h4>
            <AppLink to="/why-us">Why Us / About</AppLink>
            <AppLink to="/projects">Projects</AppLink>
            <AppLink to="/reviews">Reviews</AppLink>
            <AppLink to="/areas">Areas We Cover</AppLink>
            <AppLink to="/how-we-work">How We Work</AppLink>
            <AppLink to="/questions">Customer Q&amp;A</AppLink>
            <AppLink to="/faq">FAQs</AppLink>
            <AppLink to="/contact">Contact</AppLink>
          </div>

          <div>
            <h4>Get In Touch</h4>
            {BUSINESS.phone && BUSINESS.phoneHref && (
              <a
                href={BUSINESS.phoneHref}
                onClick={() => trackEvent('phone_click', { location: 'footer' })}
              >
                {BUSINESS.phone}
              </a>
            )}
            {BUSINESS.whatsappNumber && (
              <a
                href={`https://wa.me/${BUSINESS.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', { location: 'footer' })}
              >
                Chat on WhatsApp
              </a>
            )}
            <a
              href={BUSINESS.emailHref}
              onClick={() => trackEvent('email_click', { location: 'footer' })}
            >
              {BUSINESS.email}
            </a>
            <p>{BUSINESS.location}</p>
            <p className="text-sm opacity-80">{BUSINESS.openingHours}</p>
          </div>
        </div>

        <div className="copy">
          <span>&copy; 2026 {BUSINESS.name}. All rights reserved.</span>
          <div className="copy-links">
            <AppLink to="/privacy">Privacy Policy</AppLink>
            <span aria-hidden="true">&middot;</span>
            <AppLink to="/team">Leadership</AppLink>
            <span aria-hidden="true">&middot;</span>
            <AppLink to="/get-quote">Request a Quote</AppLink>
          </div>
        </div>

        <div className="big in" id="big">
          MCA
        </div>
      </div>
    </footer>
  );
}
