import { EnquiryForm } from '../components/EnquiryForm';
import { ImageSlot } from '../components/ImageSlot';
import {
  AREA_REGIONS,
  BUSINESS,
  COST_GUIDES,
  CUSTOMER_QUESTIONS,
  FAQS,
  PROBLEM_GUIDES,
  PROCESS_STEPS,
  SERVICES,
  TRACK_RECORD,
  TRUST_STRIP_ITEMS,
  WORKS,
} from '../data/siteData';
import { trackEvent } from '../lib/analytics';
import { AppLink, usePageSeo } from '../lib/router';

interface ServicesPageProps {
  onOpenCalculator: (serviceTitle?: string) => void;
}

const SERVICE_SECTOR_GROUPS: Array<{
  title: string;
  subtitle: string;
  key: 'Substructure & Foundations' | 'Slabs, Beams & Multi-Storey' | 'Subcontract Labour';
}> = [
  {
    title: 'Substructure, Ground Beams & Foundations',
    subtitle: 'Reinforcement below podium and ground floor level.',
    key: 'Substructure & Foundations',
  },
  {
    title: 'Slabs, Transfer Beams & Multi-Storey Frames',
    subtitle: 'High-output horizontal and vertical concrete frame steel fixing.',
    key: 'Slabs, Beams & Multi-Storey',
  },
  {
    title: 'Measured Packages & Subcontract Labour',
    subtitle: 'Scalable squads supporting London main and formwork contractors.',
    key: 'Subcontract Labour',
  },
];

export function ServicesPage({ onOpenCalculator }: ServicesPageProps) {
  usePageSeo({
    title: 'Steel Fixing Services in London | MCA Reinforcement Ltd',
    description:
      'Explore all concrete reinforcement and steel fixing subcontract services offered by MCA Reinforcement Ltd across London: slabs, ground beams, transfer beams, crane bases, and multi-storey frames.',
    path: '/services',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
    ],
  });

  return (
    <div className="subpage-shell">
      <section className="subpage-hero">
        <div className="wrap">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <AppLink to="/">Home</AppLink>
            <span aria-hidden="true">/</span>
            <span>Services</span>
          </nav>
          <span className="eyebrow">Specialist Steel Fixing Subcontractor</span>
          <h1>Our Steel Fixing &amp; Concrete Reinforcement Services.</h1>
          <p className="lead">
            From substructure ground beams and heavy crane bases to Level 1 transfer beams and Level 6 roof slabs, {BUSINESS.name} delivers clean, pour-ready steel fixing packages led by Director {BUSINESS.owner}.
          </p>
          <div className="subpage-cta-row">
            <AppLink
              to="/get-quote"
              className="btn"
              onClick={() => trackEvent('service_page_cta_click', { service: 'all_services' })}
            >
              Get a Quote <i>&rarr;</i>
            </AppLink>
            <button
              type="button"
              className="btn ghost"
              onClick={() => onOpenCalculator()}
            >
              Get My Estimate &rarr;
            </button>
          </div>
        </div>
      </section>

      <section className="trust-strip-section">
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

      {/* Grouped Service Categories */}
      <section className="py-16">
        <div className="wrap space-y-16">
          {SERVICE_SECTOR_GROUPS.map((group) => {
            const items = SERVICES.filter((s) => s.sectorGroup === group.key);
            return (
              <div key={group.key}>
                <div className="mb-6">
                  <span className="eyebrow">{group.key}</span>
                  <h2>{group.title}</h2>
                  <p className="lead">{group.subtitle}</p>
                </div>
                <div className="sv-grid">
                  {items.map((svc, idx) => (
                    <article key={svc.slug} className="card service-directory-card">
                      <span className="n tabular-nums">0{idx + 1}</span>
                      <div className="ico">
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                          <path d={svc.iconPath} />
                        </svg>
                      </div>
                      <span className="service-cat-kicker">{svc.category}</span>
                      <h3>{svc.title}</h3>
                      <p>{svc.description}</p>
                      <span className="card-benefit">{svc.customerBenefit}</span>
                      <div className="service-card-actions">
                        <AppLink to={`/services/${svc.slug}`} className="card-explore">
                          Explore Service &rarr;
                        </AppLink>
                        <button
                          type="button"
                          className="service-quote-mini"
                          onClick={() => onOpenCalculator(svc.title)}
                        >
                          Estimate Scope
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Cost Factors & How Services Are Delivered */}
      <section className="py-12">
        <div className="wrap subpage-two-col">
          <div className="subpage-white-panel">
            <span className="eyebrow">Cost Guidance</span>
            <h2>Package Cost Factors</h2>
            <p className="text-[#4a3f40] mt-2 mb-4">
              View detailed structural pricing breakdowns without invented tables across our dedicated cost guides:
            </p>
            <div className="flex flex-wrap gap-2">
              {COST_GUIDES.map((cg) => (
                <AppLink key={cg.slug} to={`/costs/${cg.slug}`} className="mega-shortcut">
                  {cg.shortLabel} &rarr;
                </AppLink>
              ))}
            </div>
          </div>

          <div className="subpage-dark-panel">
            <span className="eyebrow text-[#ff8a94]">Delivery Process</span>
            <h3>How Services Are Delivered</h3>
            <ol className="service-steps-list">
              {PROCESS_STEPS.slice(0, 4).map((st, idx) => (
                <li key={st.title}>
                  <span className="tabular-nums">0{idx + 1}</span>
                  <div>
                    <strong>{st.title}</strong>
                    <p>{st.description}</p>
                  </div>
                </li>
              ))}
            </ol>
            <AppLink to="/how-we-work" className="btn mt-6">
              See Full 6-Step Process <i>&rarr;</i>
            </AppLink>
          </div>
        </div>
      </section>

      {/* Recent Projects & Areas */}
      <section className="py-12">
        <div className="wrap">
          <span className="eyebrow">Completed Site Proof</span>
          <h2>Recent Reinforcement Projects</h2>
          <div className="works-page-grid mt-6">
            {WORKS.slice(0, 3).map((work) => (
              <AppLink key={work.slug} to={`/projects/${work.slug}`} className="work-detail-card">
                <div className="work-detail-img-btn">
                  <ImageSlot image={work.image} alt={work.label} className="aspect-[16/10] w-full" />
                </div>
                <div className="work-detail-body">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#8E0F1B]">
                    {work.category} &middot; {work.location}
                  </span>
                  <h3>{work.label}</h3>
                  <p>{work.summary}</p>
                  <span className="card-explore mt-auto">Inspect Project Case Study &rarr;</span>
                </div>
              </AppLink>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs + Quote CTA */}
      <section className="py-12">
        <div className="wrap subpage-two-col">
          <div className="subpage-white-panel">
            <span className="eyebrow">Areas Covered</span>
            <h2>London &amp; UK Coverage</h2>
            <p className="text-[#4a3f40] mt-2 mb-4">
              Site-led mobilisation across Central, North, South, East and West London plus major UK projects.
            </p>
            <div className="flex flex-wrap gap-2">
              {AREA_REGIONS.map((region) => (
                <AppLink key={region.slug} to={`/areas/${region.slug}`} className="mega-shortcut">
                  {region.name} &rarr;
                </AppLink>
              ))}
            </div>
          </div>

          <div className="subpage-white-panel">
            <span className="eyebrow">Service FAQs</span>
            <div className="mt-4">
              {FAQS.slice(0, 3).map((item) => (
                <details key={item.question}>
                  <summary>{item.question}</summary>
                  <p>{item.answer}</p>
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
              <span className="eyebrow">Programme &amp; Tender Support</span>
              <h2>Send Drawings For A Tailored Package Quote</h2>
              <p className="lead">
                Share structural drawings, bar bending schedules and pour dates to receive a clear written subcontract price.
              </p>
            </div>
            <div className="calc-cta-actions">
              <button type="button" className="btn" onClick={() => onOpenCalculator()}>
                Start My Estimate <i>&rarr;</i>
              </button>
              <AppLink to="/get-quote" className="btn ghost">
                Open Quote Request Form &rarr;
              </AppLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

interface ServiceDetailPageProps {
  slug: string;
  onOpenCalculator: (serviceTitle?: string) => void;
}

export function ServiceDetailPage({ slug, onOpenCalculator }: ServiceDetailPageProps) {
  const service = SERVICES.find((s) => s.slug === slug) || SERVICES[0];
  const relatedWorks = WORKS.filter((w) => service.relatedWorkSlugs.includes(w.slug));
  const relatedProblems = PROBLEM_GUIDES.filter((p) =>
    service.relatedProblemSlugs.includes(p.slug)
  );
  const costGuide = COST_GUIDES.find((c) => c.slug === service.relatedCostSlug);
  const otherServices = SERVICES.filter((s) => s.slug !== service.slug).slice(0, 3);
  const relatedCustomerQuestions = CUSTOMER_QUESTIONS.filter(
    (q) => q.serviceSlug === service.slug
  );

  usePageSeo({
    title: `${service.title} in London | ${BUSINESS.name}`,
    description: `${service.heroSummary} Led by Director ${BUSINESS.owner} with 21+ years experience.`,
    path: `/services/${service.slug}`,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
      { name: service.title, path: `/services/${service.slug}` },
    ],
  });

  return (
    <div className="subpage-shell">
      {/* SECTION 02 + 03 — BREADCRUMB & SERVICE-SPECIFIC HERO WITH REAL PHOTO */}
      <section className="subpage-hero">
        <div className="wrap">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <AppLink to="/">Home</AppLink>
            <span aria-hidden="true">/</span>
            <AppLink to="/services">Services</AppLink>
            <span aria-hidden="true">/</span>
            <span>{service.title}</span>
          </nav>

          <div className="service-hero-split">
            <div>
              <span className="eyebrow">{service.category}</span>
              <h1>{service.heroHeadline}</h1>
              <p className="lead">{service.heroSummary}</p>

              <div className="subpage-cta-row">
                <a
                  href="#service-quote-form"
                  className="btn"
                  onClick={() =>
                    trackEvent('service_page_cta_click', { service: service.slug })
                  }
                >
                  Get a Quote for {service.shortTitle} <i>&rarr;</i>
                </a>
                <button
                  type="button"
                  className="btn ghost"
                  onClick={() => onOpenCalculator(service.title)}
                >
                  Build Scope Estimate &rarr;
                </button>
              </div>
              <p className="subpage-trust-line">
                21+ years construction experience &middot; Led by {BUSINESS.owner} &middot; {BUSINESS.location}
              </p>
            </div>

            <div className="service-hero-media">
              <ImageSlot
                image={service.heroImage}
                alt={`${service.title} by ${BUSINESS.name}`}
                className="aspect-[16/11] w-full"
                loading="eager"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 04 — IMMEDIATE SERVICE TRUST */}
      <section className="trust-strip-section">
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

      {/* SECTION 05 — UNDERSTANDING THE CUSTOMER'S PROBLEM */}
      <section className="py-16">
        <div className="wrap subpage-two-col">
          <div>
            <span className="eyebrow">Site Challenges Solved</span>
            <h2>{service.problemHeading}</h2>
            <p className="lead">{service.problemSummary}</p>
            <div className="mt-6">
              <a href="#service-quote-form" className="btn ghost">
                Discuss Your {service.shortTitle} Programme &rarr;
              </a>
            </div>
          </div>
          <div className="subpage-white-panel">
            <h3>Typical {service.shortTitle} Site Requirements</h3>
            <ul className="checks mb-0 mt-4">
              {service.problemPoints.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* SECTION 06 — WHAT THE SERVICE INCLUDES */}
      <section className="services">
        <div className="wrap relative z-10">
          <span className="eyebrow">What We Can Help With</span>
          <h2>Scope Of Work For {service.title}</h2>
          <div className="why-grid mt-8">
            {service.inclusions.map((inc) => (
              <article className="why-card" key={inc.title}>
                <h3>{inc.title}</h3>
                <p>{inc.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 07 — DETAILED TECHNICAL SERVICE EXPLANATION */}
      <section className="py-16">
        <div className="wrap">
          <span className="eyebrow">Technical Execution &amp; Methods</span>
          <h2>How {service.title} Is Fixed On Site</h2>
          <div className="why-grid mt-8">
            {service.technicalSpecs.map((spec) => (
              <article className="subpage-white-panel" key={spec.heading}>
                <h3 className="mb-2">{spec.heading}</h3>
                <p className="text-[14.5px] text-[#4a3f40] leading-relaxed">{spec.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 08 — PRICING & COST GUIDANCE */}
      <section className="py-8">
        <div className="wrap subpage-two-col">
          <div className="subpage-white-panel">
            <span className="eyebrow">Cost Guidance</span>
            <h2>How Much Does {service.title} Cost?</h2>
            <p className="text-[#4a3f40] mt-2 mb-4">
              We quote every reinforcement package directly from structural drawings and bar bending schedules so you never pay inflated guesswork rates. Key quotation drivers include:
            </p>
            <ul className="checks mt-2 mb-6">
              {service.pricingFactors.map((factor) => (
                <li key={factor}>{factor}</li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3">
              <a href="#service-quote-form" className="btn">
                Get a Tailored Quote <i>&rarr;</i>
              </a>
              {costGuide && (
                <AppLink
                  to={`/costs/${costGuide.slug}`}
                  className="btn ghost"
                  onClick={() => trackEvent('cost_guide_view', { guide: costGuide.slug })}
                >
                  Full {service.shortTitle} Cost Guide &rarr;
                </AppLink>
              )}
            </div>
          </div>

          {/* SECTION 09 — HOW THIS PARTICULAR SERVICE WORKS */}
          <div className="subpage-dark-panel">
            <span className="eyebrow text-[#ff8a94]">Delivery Sequence</span>
            <h3>How We Deliver {service.shortTitle}</h3>
            <ol className="service-steps-list">
              {service.processSteps.map((st, idx) => (
                <li key={st.title}>
                  <span className="tabular-nums">0{idx + 1}</span>
                  <div>
                    <strong>{st.title}</strong>
                    <p>{st.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* SECTION 10 — WHAT TO EXPECT & CONTRACTOR PREPARATION */}
      <section className="py-12">
        <div className="wrap subpage-two-col">
          <div className="subpage-white-panel">
            <span className="eyebrow">Finished Deliverables</span>
            <h2>What To Expect At Pour Handover</h2>
            <ul className="checks mt-4 mb-0">
              {service.deliverables.map((deliv) => (
                <li key={deliv}>{deliv}</li>
              ))}
            </ul>
          </div>

          <div className="subpage-white-panel">
            <span className="eyebrow">Site Readiness</span>
            <h2>What Should Be Prepared Before Start</h2>
            <ul className="checks mt-4 mb-0">
              {service.prepareChecklist.map((prep) => (
                <li key={prep}>{prep}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* SECTION 11 — RELEVANT COMPLETED PROJECTS */}
      {relatedWorks.length > 0 && (
        <section className="py-12">
          <div className="wrap">
            <span className="eyebrow">Related Site Work</span>
            <h2>Completed {service.shortTitle} Packages</h2>
            <div className="works-grid is-filtered mt-6">
              {relatedWorks.map((work) => (
                <AppLink
                  key={work.slug}
                  to={`/projects/${work.slug}`}
                  className="work-tile w-filtered"
                  onClick={() => trackEvent('project_view', { project: work.slug })}
                >
                  <ImageSlot image={work.image} alt={`${work.label} by ${BUSINESS.name}`} className="w-full h-full">
                    <div className="work-scrim">
                      <span className="work-cat">{work.category} &middot; {work.location}</span>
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

      {/* SECTION 12 & 13 — SERVICE QUESTIONS & TRACK RECORD */}
      <section className="py-12">
        <div className="wrap subpage-two-col">
          <div>
            <span className="eyebrow">Questions &amp; Answers</span>
            <h2>Common Questions About {service.shortTitle}</h2>
            <div className="mt-6">
              {[
                ...service.faqs,
                ...relatedCustomerQuestions.map((cq) => ({
                  question: cq.question,
                  answer: cq.detailedAnswer,
                })),
              ].map((item, idx) => (
                <details key={item.question} open={idx === 0}>
                  <summary>{item.question}</summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>

          <div className="subpage-white-panel">
            <span className="eyebrow">Suitability &amp; Track Record</span>
            <h2>Why Choose MCA For {service.shortTitle}</h2>
            <ul className="checks mt-4">
              {service.whySuitable.map((reason) => (
                <li key={reason}>{reason}</li>
              ))}
            </ul>
            <div className="space-y-4 pt-4 border-t border-black/10">
              {TRACK_RECORD.slice(0, 2).map((tr) => (
                <div key={tr.title}>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#8E0F1B]">
                    {tr.metric} &middot; {tr.scope}
                  </span>
                  <h4 className="font-bold text-lg">{tr.title}</h4>
                  <p className="text-sm text-[#4a3f40]">{tr.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 14 & 15 — SERVICE AREAS, RELATED PROBLEMS & ASSOCIATED SERVICES */}
      <section className="py-10">
        <div className="wrap subpage-two-col">
          <div className="subpage-white-panel">
            <span className="eyebrow">Service Areas</span>
            <h3>Available Across London</h3>
            <p className="text-sm text-[#4a3f40] mt-2 mb-4">
              We mobilise {service.title.toLowerCase()} gangs across all London boroughs and UK developments:
            </p>
            <div className="flex flex-wrap gap-2">
              {AREA_REGIONS.map((region) => (
                <AppLink key={region.slug} to={`/areas/${region.slug}`} className="mega-shortcut">
                  {region.name} &rarr;
                </AppLink>
              ))}
            </div>
          </div>

          <div className="subpage-white-panel">
            <span className="eyebrow">Related Guides &amp; Services</span>
            <h3>Solve Related Site Issues</h3>
            <div className="space-y-4 mt-3">
              {relatedProblems.length > 0 && (
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#5b4f50]">
                    Common Site Challenges
                  </span>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {relatedProblems.map((prob) => (
                      <AppLink key={prob.slug} to={`/problems/${prob.slug}`} className="mega-shortcut">
                        {prob.shortLabel} &rarr;
                      </AppLink>
                    ))}
                  </div>
                </div>
              )}
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#5b4f50]">
                  Associated Capabilities
                </span>
                <div className="flex flex-wrap gap-2 mt-2">
                  {otherServices.map((other) => (
                    <AppLink key={other.slug} to={`/services/${other.slug}`} className="mega-shortcut">
                      {other.shortTitle} &rarr;
                    </AppLink>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 16 — EMBEDDED SERVICE-SPECIFIC QUOTE FORM */}
      <section className="py-12" id="service-quote-form">
        <div className="wrap contact-form-split">
          <div className="subpage-white-panel">
            <span className="eyebrow">Request A Quote For {service.shortTitle}</span>
            <h2>Tell Us About Your {service.shortTitle} Package</h2>
            <p className="text-[#4a3f40] mb-6">
              {service.title} is preselected below. Share your London site postcode and pour schedule for a prompt reply from {BUSINESS.owner}.
            </p>
            <EnquiryForm
              defaultService={service.title}
              source={`service_${service.slug}`}
              formId={`form-${service.slug}`}
            />
          </div>

          {/* SECTION 17 — FINAL SERVICE CTA */}
          <div className="info">
            <span className="eyebrow text-[#ff8a94]">Direct Engineering Contact</span>
            <h3>Need Help With {service.title}?</h3>
            <p className="text-white/80">
              Tell us what you&rsquo;re dealing with on programme and we&rsquo;ll help you scope the next step.
            </p>
            <div className="row">
              <i aria-hidden="true">&#9993;</i>
              <a
                href={BUSINESS.emailHref}
                onClick={() => trackEvent('email_click', { location: `service_${service.slug}` })}
              >
                {BUSINESS.email}
              </a>
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                className="btn"
                onClick={() => onOpenCalculator(service.title)}
              >
                Request a {service.shortTitle} Estimate <i>&rarr;</i>
              </button>
              <AppLink to="/projects" className="btn ft-btn-secondary">
                Inspect Completed Work &rarr;
              </AppLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
