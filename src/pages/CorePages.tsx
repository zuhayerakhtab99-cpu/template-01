import { useMemo, useState } from 'react';
import { EnquiryForm } from '../components/EnquiryForm';
import { ImageSlot } from '../components/ImageSlot';
import {
  AREA_REGIONS,
  BUSINESS,
  FAQS,
  SERVICES,
  TRACK_RECORD,
  WORKS,
  type WorkCategory,
} from '../data/siteData';
import { trackEvent } from '../lib/analytics';
import { AppLink, usePageSeo } from '../lib/router';

export interface PageActionProps {
  onOpenCalculator: (serviceTitle?: string) => void;
}

/* ==================== AREAS OVERVIEW PAGE ==================== */
export function AreasPage({ onOpenCalculator }: PageActionProps) {
  usePageSeo({
    title: 'Areas We Cover in London & UK | MCA Reinforcement Ltd',
    description:
      'MCA Reinforcement Ltd provides specialist steel fixing subcontracting across Central, North, South, East and West London as well as Greater London and UK sites.',
    path: '/areas',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Areas We Cover', path: '/areas' },
    ],
  });

  return (
    <div className="subpage-shell">
      <section className="subpage-hero">
        <div className="wrap">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <AppLink to="/">Home</AppLink>
            <span aria-hidden="true">/</span>
            <span>Areas We Cover</span>
          </nav>
          <span className="eyebrow">London &amp; UK Mobilisation</span>
          <h1>Areas We Cover Across London &amp; Greater London.</h1>
          <p className="lead">
            Based in {BUSINESS.location}, Director {BUSINESS.owner} and our steel fixing gangs travel directly to commercial, residential and civil construction sites across every London zone.
          </p>
          <div className="subpage-cta-row">
            <AppLink to="/get-quote" className="btn">
              Check Site Availability <i>&rarr;</i>
            </AppLink>
            <a
              href={BUSINESS.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn ghost"
              onClick={() => trackEvent('google_maps_click', { location: 'areas_page' })}
            >
              Find Us on Google Maps &rarr;
            </a>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="wrap mapbox">
          <div className="info">
            <h3>Site-Led Mobilisation Across Every London Borough.</h3>
            <p className="text-white/80">
              We operate as an on-site subcontract trade partner rather than a walk-in premises—mobilising experienced gangs directly to your concrete frame, groundworks or crane base site.
            </p>
            <div className="row">
              <i aria-hidden="true">&#9993;</i>
              <a href={BUSINESS.emailHref}>{BUSINESS.email}</a>
            </div>
            <div className="row">
              <i aria-hidden="true">&#9874;</i>
              <span>{BUSINESS.openingHours}</span>
            </div>
          </div>

          <iframe
            title="London coverage map for MCA Reinforcement Ltd"
            loading="lazy"
            src="https://www.google.com/maps?q=London,United+Kingdom&output=embed"
          />
        </div>
      </section>

      <section className="py-12">
        <div className="wrap">
          <span className="eyebrow">Regional Coverage</span>
          <h2>London Zones &amp; Regional UK Coverage</h2>
          <div className="areas-grid mt-8">
            {AREA_REGIONS.map((region) => (
              <article className="subpage-white-panel flex flex-col" id={region.slug} key={region.slug}>
                <span className="text-xs font-bold uppercase tracking-wider text-[#8E0F1B]">
                  Active Site Coverage
                </span>
                <h3 className="text-2xl font-bold mt-2 mb-2">{region.name}</h3>
                <p className="text-sm font-semibold text-[#0F0B0B]/80 mb-2">{region.boroughs}</p>
                <p className="text-sm text-[#4a3f40] mb-3">{region.summary}</p>
                <p className="text-xs font-medium text-[#5b4f50] mb-4">
                  Typical packages: {region.typicalPackages}
                </p>
                <AppLink to={`/areas/${region.slug}`} className="card-explore mt-auto pt-2">
                  View {region.name} Coverage &rarr;
                </AppLink>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="wrap subpage-two-col">
          <div className="subpage-white-panel">
            <span className="eyebrow">Available Packages</span>
            <h2>Services Delivered Across London</h2>
            <div className="flex flex-wrap gap-2 mt-4">
              {SERVICES.map((svc) => (
                <AppLink key={svc.slug} to={`/services/${svc.slug}`} className="mega-shortcut">
                  {svc.title} &rarr;
                </AppLink>
              ))}
            </div>
          </div>
          <div className="subpage-white-panel">
            <span className="eyebrow">Coverage FAQs</span>
            <h2>Mobilisation &amp; Travel</h2>
            <div className="mt-4 space-y-3">
              {FAQS.slice(1, 4).map((f) => (
                <details key={f.question}>
                  <summary>{f.question}</summary>
                  <p>{f.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="wrap">
          <div className="calc-cta-banner">
            <div>
              <span className="eyebrow">London &amp; UK Tenders</span>
              <h2>Planning A Concrete Frame Or Substructure Package?</h2>
              <p className="lead">
                Send your site postcode and drawings to confirm gang availability.
              </p>
            </div>
            <div className="calc-cta-actions">
              <button type="button" className="btn" onClick={() => onOpenCalculator()}>
                Get My Estimate <i>&rarr;</i>
              </button>
              <AppLink to="/get-quote" className="btn ghost">
                Request a Quote &rarr;
              </AppLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ==================== INDIVIDUAL LOCATION PAGE ==================== */
export function AreaDetailPage({
  slug,
  onOpenCalculator,
}: PageActionProps & { slug: string }) {
  const region = AREA_REGIONS.find((a) => a.slug === slug) || AREA_REGIONS[0];
  const featuredWorks = WORKS.filter((w) => region.featuredWorkSlugs.includes(w.slug));
  const otherAreas = AREA_REGIONS.filter((a) => a.slug !== region.slug);

  usePageSeo({
    title: `Steel Fixing Subcontractors in ${region.name} | ${BUSINESS.name}`,
    description: `${region.summary} Active coverage across ${region.boroughs} led by Director ${BUSINESS.owner}.`,
    path: `/areas/${region.slug}`,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Areas', path: '/areas' },
      { name: region.name, path: `/areas/${region.slug}` },
    ],
  });

  return (
    <div className="subpage-shell">
      <section className="subpage-hero">
        <div className="wrap">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <AppLink to="/">Home</AppLink>
            <span aria-hidden="true">/</span>
            <AppLink to="/areas">Areas</AppLink>
            <span aria-hidden="true">/</span>
            <span>{region.name}</span>
          </nav>
          <span className="eyebrow">Regional Site Coverage</span>
          <h1>Steel Fixing Services Across {region.name}.</h1>
          <p className="lead">{region.contextDetail}</p>
          <div className="subpage-cta-row">
            <AppLink to="/get-quote" className="btn">
              Check {region.name} Availability <i>&rarr;</i>
            </AppLink>
            <button type="button" className="btn ghost" onClick={() => onOpenCalculator()}>
              Build Scope Estimate &rarr;
            </button>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="wrap subpage-two-col">
          <div className="subpage-white-panel">
            <span className="eyebrow">Boroughs &amp; Corridors</span>
            <h2>Where We Mobilise In {region.name}</h2>
            <p className="font-semibold text-[#0F0B0B] mt-3 mb-2">{region.boroughs}</p>
            <p className="text-[#4a3f40] mb-4">{region.summary}</p>
            <h3 className="mt-4 mb-1">Site Logistics &amp; Package Context</h3>
            <p className="text-sm text-[#4a3f40]">{region.accessConsiderations}</p>
          </div>

          <div className="subpage-white-panel">
            <span className="eyebrow">Available Services</span>
            <h2>Reinforcement Scope In {region.name}</h2>
            <p className="text-sm text-[#4a3f40] mt-2 mb-4">
              Typical work delivered: {region.typicalPackages}.
            </p>
            <div className="flex flex-wrap gap-2">
              {SERVICES.map((svc) => (
                <AppLink key={svc.slug} to={`/services/${svc.slug}`} className="mega-shortcut">
                  {svc.title} &rarr;
                </AppLink>
              ))}
            </div>
          </div>
        </div>
      </section>

      {featuredWorks.length > 0 && (
        <section className="py-10">
          <div className="wrap">
            <span className="eyebrow">Relevant Packages</span>
            <h2>Structural Examples Suited To {region.name} Sites</h2>
            <div className="works-grid is-filtered mt-6">
              {featuredWorks.map((work) => (
                <AppLink
                  key={work.slug}
                  to={`/projects/${work.slug}`}
                  className="work-tile w-filtered"
                  onClick={() => trackEvent('project_view', { project: work.slug })}
                >
                  <ImageSlot image={work.image} alt={work.label} className="w-full h-full">
                    <div className="work-scrim">
                      <span className="work-cat">{work.category}</span>
                      <strong className="work-title">{work.label}</strong>
                      <span className="work-subline">{work.summary}</span>
                    </div>
                  </ImageSlot>
                </AppLink>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-12">
        <div className="wrap subpage-two-col">
          <div className="subpage-white-panel">
            <span className="eyebrow">{region.name} FAQs</span>
            <div className="mt-4">
              {[...region.areaFaqs, ...FAQS.slice(1, 3)].map((item, idx) => (
                <details key={item.question} open={idx === 0}>
                  <summary>{item.question}</summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>

          <div className="subpage-white-panel">
            <span className="eyebrow">Other London Regions</span>
            <h3>Explore Nearby Areas</h3>
            <div className="flex flex-wrap gap-2 mt-4 mb-6">
              {otherAreas.map((area) => (
                <AppLink key={area.slug} to={`/areas/${area.slug}`} className="mega-shortcut">
                  {area.name} &rarr;
                </AppLink>
              ))}
            </div>
            <AppLink to="/get-quote" className="btn">
              Request {region.name} Subcontract Quote <i>&rarr;</i>
            </AppLink>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ==================== PROJECTS / PORTFOLIO PAGE ==================== */
export function ProjectsPage({ onOpenCalculator }: PageActionProps) {
  usePageSeo({
    title: 'Projects & Completed Steel Fixing Work | MCA Reinforcement Ltd',
    description:
      'View real on-site steel fixing photographs and technical scopes from MCA Reinforcement Ltd: slab reinforcement, ground beams, crane bases, Level 1 transfer beams and Level 6 roof steel in London.',
    path: '/projects',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Projects', path: '/projects' },
    ],
  });

  const [activeCategory, setActiveCategory] = useState<WorkCategory>('All');
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);

  const CATEGORIES: WorkCategory[] = ['All', 'Foundations & Beams', 'Slabs & Multi-Storey'];

  const filtered = useMemo(
    () =>
      activeCategory === 'All'
        ? WORKS
        : WORKS.filter((w) => w.category === activeCategory),
    [activeCategory]
  );

  const activeWork = WORKS.find((w) => w.slug === selectedSlug) || null;

  return (
    <div className="subpage-shell">
      <section className="subpage-hero">
        <div className="wrap">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <AppLink to="/">Home</AppLink>
            <span aria-hidden="true">/</span>
            <span>Projects</span>
          </nav>
          <span className="eyebrow">Completed Site Packages</span>
          <h1>Our Steel Fixing Projects &amp; Site Portfolio.</h1>
          <p className="lead">
            Every photograph below shows genuine steel fixing carried out on site—ground beams, heavy tower crane bases, Level 1 transfer beams, core decks and Level 6 roof reinforcement.
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="wrap">
          <div className="works-header-row">
            <h2>Project Showcase</h2>
            <div className="works-filters" role="tablist" aria-label="Filter projects">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === category}
                  className={`filter-btn ${activeCategory === category ? 'is-active' : ''}`}
                  onClick={() => setActiveCategory(category)}
                >
                  <span>{category}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="works-page-grid mt-8">
            {filtered.map((work) => (
              <article key={work.slug} className="work-detail-card">
                <button
                  type="button"
                  className="work-detail-img-btn"
                  onClick={() => setSelectedSlug(work.slug)}
                  aria-label={`Inspect ${work.label} photo`}
                >
                  <ImageSlot
                    image={work.image}
                    alt={`${work.label} by ${BUSINESS.name}`}
                    className="aspect-[16/10] w-full"
                  />
                </button>
                <div className="work-detail-body">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#8E0F1B]">
                    {work.category} &middot; {work.location}
                  </span>
                  <h3>{work.label}</h3>
                  <p>{work.scopeDetails}</p>
                  <div className="flex items-center justify-between gap-3 mt-auto pt-3">
                    <AppLink
                      to={`/projects/${work.slug}`}
                      className="card-explore"
                      onClick={() => trackEvent('project_view', { project: work.slug })}
                    >
                      View Details &rarr;
                    </AppLink>
                    <button
                      type="button"
                      className="service-quote-mini"
                      onClick={() => setSelectedSlug(work.slug)}
                    >
                      Zoom Photo
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {activeWork && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activeWork.label}
          onClick={() => setSelectedSlug(null)}
        >
          <div className="lightbox-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="lightbox-top">
              <div>
                <strong className="lightbox-title">{activeWork.label}</strong>
                <span className="lightbox-meta">
                  {activeWork.category} &middot; {activeWork.location}
                </span>
              </div>
              <button
                type="button"
                className="lightbox-close"
                onClick={() => setSelectedSlug(null)}
                aria-label="Close project view"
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
            <div className="mt-4 flex justify-end">
              <AppLink
                to={`/projects/${activeWork.slug}`}
                className="lightbox-ig"
                onClick={() => setSelectedSlug(null)}
              >
                Open Full Technical Case Study &rarr;
              </AppLink>
            </div>
          </div>
        </div>
      )}

      <section className="py-12">
        <div className="wrap">
          <div className="calc-cta-banner">
            <div>
              <span className="eyebrow">Next Step</span>
              <h2>Have An Upcoming Slab, Beam Or Crane Base Package?</h2>
              <p className="lead">
                Request a tailored quote from your drawings or use our scope estimator.
              </p>
            </div>
            <div className="calc-cta-actions">
              <AppLink to="/get-quote" className="btn">
                Request a Quote <i>&rarr;</i>
              </AppLink>
              <button type="button" className="btn ghost" onClick={() => onOpenCalculator()}>
                Get My Estimate &rarr;
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ==================== INDIVIDUAL PROJECT CASE PAGE ==================== */
export function ProjectDetailPage({
  slug,
  onOpenCalculator,
}: PageActionProps & { slug: string }) {
  const work = WORKS.find((w) => w.slug === slug) || WORKS[0];
  const relatedService =
    SERVICES.find((s) => s.slug === work.relatedServiceSlug) || SERVICES[0];
  const otherProjects = WORKS.filter((w) => w.slug !== work.slug).slice(0, 3);

  usePageSeo({
    title: `${work.label} — Project Details | ${BUSINESS.name}`,
    description: `${work.summary} ${work.scopeDetails}`,
    path: `/projects/${work.slug}`,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Projects', path: '/projects' },
      { name: work.label, path: `/projects/${work.slug}` },
    ],
  });

  return (
    <div className="subpage-shell">
      <section className="subpage-hero">
        <div className="wrap">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <AppLink to="/">Home</AppLink>
            <span aria-hidden="true">/</span>
            <AppLink to="/projects">Projects</AppLink>
            <span aria-hidden="true">/</span>
            <span>{work.label}</span>
          </nav>
          <span className="eyebrow">
            {work.category} &middot; {work.location}
          </span>
          <h1>{work.label} — Site Package Scope &amp; Delivery.</h1>
          <p className="lead">{work.summary}</p>
        </div>
      </section>

      <section className="py-12">
        <div className="wrap subpage-two-col">
          <div>
            <ImageSlot
              image={work.image}
              alt={`${work.label} by ${BUSINESS.name}`}
              className="aspect-[16/11] w-full"
              loading="eager"
            />
          </div>

          <div className="space-y-4">
            <div className="subpage-white-panel">
              <span className="eyebrow">1. Original Requirement</span>
              <p className="text-[#4a3f40] mt-2">{work.requirementSummary}</p>
            </div>
            <div className="subpage-white-panel">
              <span className="eyebrow">2. Site Challenge</span>
              <p className="text-[#4a3f40] mt-2">{work.challenge}</p>
            </div>
            <div className="subpage-white-panel">
              <span className="eyebrow">3. Work Completed</span>
              <p className="text-[#4a3f40] mt-2">{work.workCompleted}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-8">
        <div className="wrap subpage-two-col">
          <div className="subpage-white-panel">
            <span className="eyebrow">Materials &amp; Methods</span>
            <h2>How The Steel Was Fixed</h2>
            <p className="text-[#4a3f40] mt-3">{work.materialsAndMethods}</p>
          </div>
          <div className="subpage-dark-panel">
            <span className="eyebrow text-[#ff8a94]">Final Outcome</span>
            <h3>Handover &amp; Pour Result</h3>
            <p className="text-white/85">{work.finalOutcome}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <AppLink to={`/services/${relatedService.slug}`} className="btn">
                Related Service: {relatedService.shortTitle} <i>&rarr;</i>
              </AppLink>
              <button
                type="button"
                className="btn ft-btn-secondary"
                onClick={() => onOpenCalculator(relatedService.title)}
              >
                Scope Similar Package &rarr;
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="wrap">
          <span className="eyebrow">More Site Examples</span>
          <h2>Explore Other Packages</h2>
          <div className="works-page-grid mt-6">
            {otherProjects.map((other) => (
              <AppLink key={other.slug} to={`/projects/${other.slug}`} className="work-detail-card">
                <div className="work-detail-img-btn">
                  <ImageSlot image={other.image} alt={other.label} className="aspect-[16/10] w-full" />
                </div>
                <div className="work-detail-body">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#8E0F1B]">
                    {other.category}
                  </span>
                  <h3>{other.label}</h3>
                  <p>{other.summary}</p>
                </div>
              </AppLink>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

/* ==================== REVIEWS & QR REVIEW PAGE ==================== */
export function ReviewsPage({ onOpenCalculator }: PageActionProps) {
  usePageSeo({
    title: 'Customer Track Record & Leave a Review | MCA Reinforcement Ltd',
    description:
      'Review MCA Reinforcement Ltd’s 21+ years UK construction track record and leave verified project feedback for Max Cera and the London steel fixing team.',
    path: '/reviews',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Reviews', path: '/reviews' },
    ],
  });

  const googleReviewUrl = BUSINESS.googleReviewUrl;
  const qrImageUrl = googleReviewUrl
    ? `https://api.qrserver.com/v1/create-qr-code/?size=240x240&margin=12&data=${encodeURIComponent(
        googleReviewUrl
      )}`
    : null;

  return (
    <div className="subpage-shell">
      <section className="subpage-hero">
        <div className="wrap">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <AppLink to="/">Home</AppLink>
            <span aria-hidden="true">/</span>
            <span>Reviews</span>
          </nav>
          <span className="eyebrow">Reputation &amp; Track Record</span>
          <h1>What Our Customers Say &amp; Verified Track Record.</h1>
          <p className="lead">
            Backed by 21+ years in UK construction, 3,000+ industry followers and 500+ trade connections across London concrete frame and groundwork contractors. Verified third-party review ratings will appear here once linked to your Google Business Profile.
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="wrap">
          <div className="track-grid mt-0">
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
        </div>
      </section>

      {/* LEAVE US A REVIEW — EXACT TWO-COLUMN LAYOUT */}
      <section className="py-12">
        <div className="wrap">
          <div className="review-qr-card">
            <div className="review-qr-left">
              {qrImageUrl ? (
                <div className="qr-frame">
                  <img
                    src={qrImageUrl}
                    alt="Scan to review MCA Reinforcement Ltd on Google"
                    width={220}
                    height={220}
                    referrerPolicy="no-referrer"
                  />
                </div>
              ) : (
                <div className="qr-pending-box" role="status">
                  <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                    <rect x="3" y="3" width="7" height="7" />
                    <rect x="14" y="3" width="7" height="7" />
                    <rect x="3" y="14" width="7" height="7" />
                    <path d="M14 14h3v3h-3zM17 17h4v4h-4zM14 20h2" />
                  </svg>
                  <strong>Google Review QR Ready</strong>
                  <span>
                    Configure your genuine Google Business Profile review URL in central business settings to activate the scannable QR code.
                  </span>
                </div>
              )}
              <span className="qr-caption">SCAN TO REVIEW US ON GOOGLE</span>
            </div>

            <div className="review-qr-right">
              <span className="eyebrow">YOUR FEEDBACK MATTERS</span>
              <h2>Had a great experience with us?</h2>
              <p className="lead">
                Your feedback helps other customers choose with confidence. Thank you for taking a moment to share your experience working with {BUSINESS.owner} and the team.
              </p>

              {googleReviewUrl ? (
                <a
                  href={googleReviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn"
                  onClick={() => trackEvent('review_link_click')}
                >
                  Leave a Google Review <i>&rarr;</i>
                </a>
              ) : (
                <a
                  href={`${BUSINESS.emailHref}?subject=${encodeURIComponent(
                    'Contractor Feedback for MCA Reinforcement Ltd'
                  )}`}
                  className="btn"
                  onClick={() => trackEvent('review_link_click')}
                >
                  Send Feedback to {BUSINESS.owner} <i>&rarr;</i>
                </a>
              )}
              <p className="text-sm text-[#5b4f50] mt-3">
                Thank you for partnering with {BUSINESS.name} across London &amp; UK concrete packages.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="wrap">
          <div className="calc-cta-banner">
            <div>
              <span className="eyebrow">Work With Us</span>
              <h2>Need Reliable Steel Fixers On Your Next Site?</h2>
              <p className="lead">
                Discuss your drawings and target pour dates with Max today.
              </p>
            </div>
            <div className="calc-cta-actions">
              <button type="button" className="btn" onClick={() => onOpenCalculator()}>
                Get My Estimate <i>&rarr;</i>
              </button>
              <AppLink to="/get-quote" className="btn ghost">
                Request a Quote &rarr;
              </AppLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ==================== CONTACT PAGE (SHORT CALLBACK + DETAILED QUOTE) ==================== */
export function ContactPage({ onOpenCalculator }: PageActionProps) {
  usePageSeo({
    title: 'Contact & Request a Subcontract Quote | MCA Reinforcement Ltd',
    description:
      'Contact Max Cera at MCA Reinforcement Ltd in London. Request a callback or detailed steel fixing subcontract quote for slabs, ground beams, transfer beams, crane bases or multi-storey frames.',
    path: '/contact',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Contact', path: '/contact' },
    ],
  });

  const [formMode, setFormMode] = useState<'detailed' | 'callback'>('detailed');

  return (
    <div className="subpage-shell">
      <section className="subpage-hero">
        <div className="wrap">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <AppLink to="/">Home</AppLink>
            <span aria-hidden="true">/</span>
            <span>Contact</span>
          </nav>
          <span className="eyebrow">Contact MCA Reinforcement Ltd</span>
          <h1>Tell Us What You Need. Let&rsquo;s Get Started.</h1>
          <p className="lead">
            Choose a quick callback request or submit a detailed project enquiry below—or email structural drawings and bar bending schedules directly to {BUSINESS.owner} at {BUSINESS.email}.
          </p>
        </div>
      </section>

      <section className="py-10">
        <div className="wrap">
          <div className="contact-cards-grid">
            {BUSINESS.phone && BUSINESS.phoneHref && (
              <a
                href={BUSINESS.phoneHref}
                className="subpage-white-panel contact-method-card"
                onClick={() => trackEvent('phone_click', { location: 'contact_card' })}
              >
                <span className="eyebrow">Phone</span>
                <h3>Call Us</h3>
                <p>{BUSINESS.phone}</p>
              </a>
            )}

            {BUSINESS.whatsappNumber && (
              <a
                href={`https://wa.me/${BUSINESS.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="subpage-white-panel contact-method-card"
                onClick={() => trackEvent('whatsapp_click', { location: 'contact_card' })}
              >
                <span className="eyebrow">WhatsApp</span>
                <h3>Chat on WhatsApp</h3>
                <p>Quick site &amp; drawing enquiries</p>
              </a>
            )}

            <a
              href={BUSINESS.emailHref}
              className="subpage-white-panel contact-method-card"
              onClick={() => trackEvent('email_click', { location: 'contact_card' })}
            >
              <span className="eyebrow">Direct Email</span>
              <h3>{BUSINESS.email}</h3>
              <p>Send drawings, BBS &amp; pour dates to {BUSINESS.owner}</p>
            </a>

            <button
              type="button"
              className="subpage-white-panel contact-method-card text-left"
              onClick={() => onOpenCalculator()}
            >
              <span className="eyebrow">Guided Scope</span>
              <h3>Scope Estimate Builder</h3>
              <p>Answer 4 quick steps for a structured quotation summary &rarr;</p>
            </button>

            <a
              href={BUSINESS.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="subpage-white-panel contact-method-card"
              onClick={() => trackEvent('google_maps_click', { location: 'contact_card' })}
            >
              <span className="eyebrow">Service Area</span>
              <h3>{BUSINESS.location}</h3>
              <p>Covering Central, North, South, East &amp; West London &rarr;</p>
            </a>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="wrap contact-form-split">
          <div className="subpage-white-panel">
            <div className="works-filters mb-5" role="tablist" aria-label="Choose form style">
              <button
                type="button"
                role="tab"
                aria-selected={formMode === 'detailed'}
                className={`filter-btn ${formMode === 'detailed' ? 'is-active' : ''}`}
                onClick={() => setFormMode('detailed')}
              >
                Detailed Project Quote
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={formMode === 'callback'}
                className={`filter-btn ${formMode === 'callback' ? 'is-active' : ''}`}
                onClick={() => setFormMode('callback')}
              >
                Quick Callback Request
              </button>
            </div>

            {formMode === 'detailed' ? (
              <>
                <span className="eyebrow">Project Quotation</span>
                <h2>Send Your Project Details</h2>
                <p className="text-[#4a3f40] mb-6">
                  Complete the essential fields below and we&rsquo;ll respond to arrange drawings review.
                </p>
                <EnquiryForm variant="detailed" source="contact_page_detailed" />
              </>
            ) : (
              <>
                <span className="eyebrow">Fast Response</span>
                <h2>Request a Callback</h2>
                <p className="text-[#4a3f40] mb-6">
                  Short on time between pours? Leave your name and preferred contact for a prompt reply.
                </p>
                <EnquiryForm
                  variant="callback"
                  source="contact_page_callback"
                  formId="callback-form"
                />
              </>
            )}
          </div>

          <div className="space-y-6">
            <div className="info">
              <h3>London Site Coverage</h3>
              <p className="text-white/80">
                {BUSINESS.openingHours}. Covering ground beams, crane bases, transfer beams, core decks and multi-storey roof slabs.
              </p>
              <div className="areas-block">
                <span className="areas-label">Regions Covered</span>
                <p className="areas-list">
                  {AREA_REGIONS.map((r) => r.name).join(' · ')}
                </p>
              </div>
              <a
                href={BUSINESS.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn w-fit"
                onClick={() => trackEvent('google_maps_click', { location: 'contact_info' })}
              >
                Directions &amp; Area Map <i>&rarr;</i>
              </a>
            </div>

            <div className="subpage-white-panel">
              <span className="eyebrow">Quote FAQs</span>
              <div className="mt-4 space-y-3">
                {FAQS.slice(3).map((f) => (
                  <details key={f.question} open>
                    <summary>{f.question}</summary>
                    <p>{f.answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ==================== DEDICATED GET A QUOTE PAGE ==================== */
export function GetQuotePage({ onOpenCalculator }: PageActionProps) {
  usePageSeo({
    title: `Request a Steel Fixing Quote | ${BUSINESS.name}`,
    description:
      'Request a detailed subcontract steel fixing quote or launch the step-by-step Scope Estimate Builder with MCA Reinforcement Ltd in London.',
    path: '/get-quote',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Get a Quote', path: '/get-quote' },
    ],
  });

  return (
    <div className="subpage-shell">
      <section className="subpage-hero">
        <div className="wrap">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <AppLink to="/">Home</AppLink>
            <span aria-hidden="true">/</span>
            <span>Get a Quote</span>
          </nav>
          <span className="eyebrow">Subcontract Tender &amp; Pricing</span>
          <h1>Request A Steel Fixing Quotation.</h1>
          <p className="lead">
            Submit your drawings scope below for a tailored written price, or launch our 4-step Scope Estimate Builder to package your technical requirements fast.
          </p>
          <div className="subpage-cta-row">
            <button type="button" className="btn" onClick={() => onOpenCalculator()}>
              Launch Scope Estimate Builder <i>&rarr;</i>
            </button>
            <a
              href={BUSINESS.emailHref}
              className="btn ghost"
              onClick={() => trackEvent('email_click', { location: 'get_quote_hero' })}
            >
              Email Drawings: {BUSINESS.email}
            </a>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="wrap contact-form-split">
          <div className="subpage-white-panel">
            <span className="eyebrow">Project Tender Form</span>
            <h2>Tell Us About Your Drawings &amp; Pour Dates</h2>
            <p className="text-[#4a3f40] mb-6">
              Required details take under a minute; add optional site category and start urgency if needed.
            </p>
            <EnquiryForm variant="detailed" source="get_quote_page" formId="get-quote-form" />
          </div>

          <div className="space-y-6">
            <div className="subpage-dark-panel">
              <span className="eyebrow text-[#ff8a94]">Quick Callback Alternative</span>
              <h3>Need A Call About Urgent Site Cover?</h3>
              <p className="text-white/80 mb-4">
                Leave your number and brief note for Director {BUSINESS.owner} to arrange an assessment.
              </p>
              <EnquiryForm
                variant="callback"
                source="get_quote_callback"
                formId="get-quote-callback"
              />
            </div>

            <div className="subpage-white-panel">
              <span className="eyebrow">Helpful Pricing Links</span>
              <h3>Cost Guides Before You Enquire</h3>
              <div className="flex flex-wrap gap-2 mt-3">
                {SERVICES.map((svc) => (
                  <AppLink
                    key={svc.slug}
                    to={`/costs/${svc.relatedCostSlug}`}
                    className="mega-shortcut"
                  >
                    {svc.shortTitle} Cost Factors &rarr;
                  </AppLink>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ==================== PRIVACY POLICY PAGE ==================== */
export function PrivacyPage() {
  usePageSeo({
    title: `Privacy Policy | ${BUSINESS.name}`,
    description: `How ${BUSINESS.name} handles enquiry and project contact details.`,
    path: '/privacy',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Privacy Policy', path: '/privacy' },
    ],
  });

  return (
    <div className="subpage-shell">
      <section className="subpage-hero">
        <div className="wrap">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <AppLink to="/">Home</AppLink>
            <span aria-hidden="true">/</span>
            <span>Privacy Policy</span>
          </nav>
          <span className="eyebrow">Privacy Notice</span>
          <h1>How We Handle Your Enquiry Details.</h1>
          <p className="lead">
            Information submitted via {BUSINESS.name} enquiry forms, callback requests, or the Scope Estimate tool is used solely to review your structural reinforcement requirements and reply to your enquiry.
          </p>
        </div>
      </section>
      <section className="py-12">
        <div className="wrap max-w-3xl">
          <div className="subpage-white-panel space-y-4">
            <h3>1. Information Collected</h3>
            <p className="text-[#4a3f40]">
              When you request a subcontract quotation, we collect your name, email address, optional phone number, project location/postcode and reinforcement scope details.
            </p>
            <h3>2. How It Is Used</h3>
            <p className="text-[#4a3f40]">
              We use those details strictly to respond to your tender or site enquiry, review drawings and coordinate steel fixing availability. We do not sell or share your contact details for third-party marketing.
            </p>
            <h3>3. Voice &amp; AI Assistant Notice</h3>
            <p className="text-[#4a3f40]">
              Microphone recording only begins when you explicitly tap &ldquo;Start Talking&rdquo; and grant browser microphone access. Spoken enquiries are processed solely to answer your project query.
            </p>
            <h3>4. Contact</h3>
            <p className="text-[#4a3f40]">
              For any privacy questions or to request removal of enquiry correspondence, email{' '}
              <a href={BUSINESS.emailHref} className="underline font-semibold">
                {BUSINESS.email}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
