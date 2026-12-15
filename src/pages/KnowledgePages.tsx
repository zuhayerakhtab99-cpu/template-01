import { useState } from 'react';
import { ImageSlot } from '../components/ImageSlot';
import {
  ABOUT_CHECKS,
  AREA_REGIONS,
  BUSINESS,
  COST_GUIDES,
  CUSTOMER_QUESTIONS,
  FAQS,
  PROBLEM_GUIDES,
  PROCESS_STEPS,
  SECTOR_GROUPS,
  SERVICES,
  TRACK_RECORD,
  WHY_CHOOSE_ITEMS,
} from '../data/siteData';
import { trackEvent } from '../lib/analytics';
import { AppLink, usePageSeo } from '../lib/router';
import type { PageActionProps } from './CorePages';

/* ==================== WHY US / ABOUT PAGE ==================== */
export function WhyUsPage({ onOpenCalculator }: PageActionProps) {
  usePageSeo({
    title: `Why Choose ${BUSINESS.name} | Steel Fixing Specialists London`,
    description:
      `Learn why London main contractors and RC frame specialists trust Director ${BUSINESS.owner} and ${BUSINESS.name} — 21+ years construction experience, safety-first decks and pour-ready precision.`,
    path: '/why-us',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Why Us', path: '/why-us' },
    ],
  });

  return (
    <div className="subpage-shell">
      <section className="subpage-hero">
        <div className="wrap">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <AppLink to="/">Home</AppLink>
            <span aria-hidden="true">/</span>
            <span>Why Us</span>
          </nav>
          <span className="eyebrow">About &amp; Why Choose Us</span>
          <h1>A London Steel Fixing Subcontractor Built Around Doing The Job Properly.</h1>
          <p className="lead">
            {BUSINESS.name} is a specialist concrete reinforcement and steel fixing contractor led by Director {BUSINESS.owner} with over 21 years of hands-on UK construction experience.
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="wrap about">
          <ImageSlot
            image="about.jpg"
            alt="MCA Reinforcement Ltd steel fixing team setting heavy rebar on site"
          >
            <div className="tag">
              <i>&#9874;</i>
              <div>
                21+ Years
                <br />
                <small className="font-medium opacity-75">UK construction track record</small>
              </div>
            </div>
          </ImageSlot>

          <div>
            <span className="eyebrow">What MCA Reinforcement Ltd Does</span>
            <h2>Disciplined Rebar Fixing From Ground Beams To Level 6+ Roofs.</h2>
            <p className="lead">
              We partner with main contractors, formwork contractors, groundwork firms and concrete frame specialists to assemble slabs, ground beams, tower crane bases, Level 1 transfer beams and multi-storey columns and cores cleanly on programme.
            </p>
            <ul className="checks">
              {ABOUT_CHECKS.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3">
              <AppLink to="/get-quote" className="btn">
                Discuss Your Project <i>&rarr;</i>
              </AppLink>
              <button type="button" className="btn ghost" onClick={() => onOpenCalculator()}>
                Get My Estimate &rarr;
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="wrap">
          <span className="eyebrow">Core Differentiators</span>
          <h2>Working Standards On Every Concrete Pour</h2>
          <div className="why-grid mt-8">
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

      <section className="py-12">
        <div className="wrap subpage-two-col">
          <div className="subpage-white-panel">
            <span className="eyebrow">Who We Work With</span>
            <h2>Contractors &amp; Sectors Served</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
              {SECTOR_GROUPS.map((sector) => (
                <AppLink
                  key={sector.slug}
                  to={sector.targetRoute}
                  className="p-4 rounded-2xl bg-[#FAF8F5] border border-black/10 hover:border-[#D1202F] transition-colors"
                >
                  <strong className="block text-base">{sector.title}</strong>
                  <span className="text-xs text-[#4a3f40]">{sector.description}</span>
                </AppLink>
              ))}
            </div>
          </div>

          <div className="subpage-white-panel">
            <span className="eyebrow">Verified Business Facts</span>
            <h2>Credentials &amp; Track Record</h2>
            <ul className="checks mt-4">
              <li>Led directly by Director {BUSINESS.owner}</li>
              <li>21+ years hands-on UK construction &amp; reinforcement fixing experience</li>
              <li>500+ UK trade connections and 3,000+ construction industry followers</li>
              <li>Active coverage across {AREA_REGIONS.map((a) => a.name).join(', ')}</li>
            </ul>
            <p className="text-xs text-[#5b4f50]">
              Project-specific RAMS, site cards and formal subcontractor packs are shared directly upon tender enquiry via {BUSINESS.email}.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ==================== HOW WE WORK PAGE ==================== */
export function HowWeWorkPage({ onOpenCalculator }: PageActionProps) {
  usePageSeo({
    title: `How We Work — 6-Step Subcontract Process | ${BUSINESS.name}`,
    description:
      'A straightforward 6-step process from first drawing enquiry to on-site steel fixing and pour-ready engineer sign-off in London.',
    path: '/how-we-work',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'How We Work', path: '/how-we-work' },
    ],
  });

  return (
    <div className="subpage-shell">
      <section className="subpage-hero">
        <div className="wrap">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <AppLink to="/">Home</AppLink>
            <span aria-hidden="true">/</span>
            <span>How We Work</span>
          </nav>
          <span className="eyebrow">Our Working Process</span>
          <h1>A Straightforward Process From Enquiry To Pour Completion.</h1>
          <p className="lead">
            Concrete pumps and tower crane schedules cannot afford ambiguity. Here is how MCA Reinforcement Ltd reviews drawings, quotes fairly, and hands over pour-ready reinforcement.
          </p>
        </div>
      </section>

      <section className="py-14">
        <div className="wrap">
          <div className="works-page-grid">
            {PROCESS_STEPS.map((step, idx) => (
              <article className="work-detail-card" key={step.title}>
                <ImageSlot
                  image={step.image}
                  alt={step.title}
                  className="aspect-[16/10] w-full"
                  imgClassName={step.image === 'step-4.jpg' ? 'object-top' : ''}
                />
                <div className="work-detail-body">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#8E0F1B] tabular-nums">
                    Step 0{idx + 1}
                  </span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="wrap subpage-two-col">
          <div className="subpage-white-panel">
            <span className="eyebrow">Quotation &amp; Scheduling</span>
            <h2>Transparent Pricing &amp; Gang Allocation</h2>
            <p className="text-[#4a3f40] mt-3 mb-4">
              Every quotation is issued directly against your general arrangement drawings and Bar Bending Schedules (BBS). Once dates are confirmed, gang sizes are matched to your formwork cycle so vertical and horizontal pours hit target dates without wasted standing time.
            </p>
            <AppLink to="/costs/slab-reinforcement" className="card-explore">
              View Pricing &amp; Cost Factors &rarr;
            </AppLink>
          </div>

          <div className="subpage-dark-panel">
            <span className="eyebrow text-[#ff8a94]">Inspection &amp; Handover</span>
            <h3>Quality Standards Before Concrete Arrives</h3>
            <ul className="space-y-2.5 text-sm text-white/85">
              <li>&bull; Correct soffit cover spacers and side wheel spacers positioned cleanly</li>
              <li>&bull; Top mats supported solidly on continuous chairs/stools</li>
              <li>&bull; Shear links, perimeter U-bars and lap lengths verified to drawing</li>
              <li>&bull; Protruding starter dowels capped and loose tie wire cleared</li>
            </ul>
            <button
              type="button"
              className="btn mt-6"
              onClick={() => onOpenCalculator()}
            >
              Start Scope Estimate <i>&rarr;</i>
            </button>
          </div>
        </div>
      </section>

      <section className="py-10">
        <div className="wrap faq pt-0">
          <div>
            <span className="eyebrow">Process Questions</span>
            <h2>Preparing Your Site &amp; Drawings</h2>
          </div>
          <div>
            {FAQS.slice(2, 6).map((f) => (
              <details key={f.question}>
                <summary>{f.question}</summary>
                <p>{f.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

/* ==================== LEADERSHIP / TEAM PAGE ==================== */
export function TeamPage({ onOpenCalculator }: PageActionProps) {
  usePageSeo({
    title: `Leadership & Team — ${BUSINESS.owner} | ${BUSINESS.name}`,
    description:
      `Meet Director ${BUSINESS.owner} of ${BUSINESS.name}, bringing 21+ years of UK construction and steel fixing leadership across London concrete frames.`,
    path: '/team',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Leadership & Team', path: '/team' },
    ],
  });

  return (
    <div className="subpage-shell">
      <section className="subpage-hero">
        <div className="wrap">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <AppLink to="/">Home</AppLink>
            <span aria-hidden="true">/</span>
            <span>Leadership &amp; Team</span>
          </nav>
          <span className="eyebrow">Director-Led Supervision</span>
          <h1>Led Hands-On By Director {BUSINESS.owner}.</h1>
          <p className="lead">
            Rather than distant project layers, every quotation, site programme and pre-pour handover is overseen personally by Director {BUSINESS.owner} alongside dedicated experienced fixing squads.
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="wrap about">
          <ImageSlot
            image="step-4.jpg"
            alt={`${BUSINESS.name} steel fixing site supervision in London`}
            imgClassName="object-top"
          >
            <div className="tag">
              <i>&#9874;</i>
              <div>
                {BUSINESS.owner}
                <br />
                <small className="font-medium opacity-75">{BUSINESS.role} &middot; 21+ Years Experience</small>
              </div>
            </div>
          </ImageSlot>

          <div>
            <span className="eyebrow">Founder &amp; Director</span>
            <h2>{BUSINESS.owner} &mdash; 21+ Years In UK Construction</h2>
            <p className="lead">
              With over two decades on UK commercial and residential concrete frames, {BUSINESS.owner} leads {BUSINESS.name} with practical drawing interpretation, clear communication with main contractors, and strict site safety accountability.
            </p>
            <ul className="checks">
              <li>Direct point of contact from initial BBS tender review to deck completion</li>
              <li>Proven supervision across crane bases, Level 1 transfer beams and Level 6+ roofs</li>
              <li>500+ active construction trade connections &amp; 3,000+ industry followers</li>
            </ul>
            <div className="flex flex-wrap gap-3">
              <a
                href={BUSINESS.emailHref}
                className="btn"
                onClick={() => trackEvent('email_click', { location: 'team_page' })}
              >
                Email {BUSINESS.owner} Directly <i>&rarr;</i>
              </a>
              <button type="button" className="btn ghost" onClick={() => onOpenCalculator()}>
                Start Scope Estimate &rarr;
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="wrap">
          <span className="eyebrow">On-Site Fixing Gangs</span>
          <h2>How Our Site Crews Operate</h2>
          <div className="track-grid mt-6">
            {TRACK_RECORD.map((tr) => (
              <article className="rcard" key={tr.title}>
                <span className="text-xs font-bold uppercase tracking-wider text-[#8E0F1B]">
                  {tr.metric} &middot; {tr.scope}
                </span>
                <h3>{tr.title}</h3>
                <p>{tr.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

/* ==================== DEDICATED COST GUIDE PAGE ==================== */
export function CostGuidePage({
  slug,
  onOpenCalculator,
}: PageActionProps & { slug: string }) {
  const guide = COST_GUIDES.find((g) => g.slug === slug) || COST_GUIDES[0];
  const otherGuides = COST_GUIDES.filter((g) => g.slug !== guide.slug);

  usePageSeo({
    title: `${guide.heroTitle} | ${BUSINESS.name}`,
    description: guide.directAnswer,
    path: `/costs/${guide.slug}`,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Cost Guides', path: '/costs/slab-reinforcement' },
      { name: guide.shortLabel, path: `/costs/${guide.slug}` },
    ],
  });

  return (
    <div className="subpage-shell">
      <section className="subpage-hero">
        <div className="wrap">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <AppLink to="/">Home</AppLink>
            <span aria-hidden="true">/</span>
            <AppLink to={`/services/${guide.serviceSlug}`}>{guide.serviceTitle}</AppLink>
            <span aria-hidden="true">/</span>
            <span>Cost Guide</span>
          </nav>
          <span className="eyebrow">Subcontract Cost Guidance</span>
          <h1>{guide.heroTitle}</h1>
          <p className="lead">{guide.directAnswer}</p>
          <div className="subpage-cta-row">
            <AppLink
              to="/get-quote"
              className="btn"
              onClick={() => trackEvent('quote_click', { location: `cost_${guide.slug}` })}
            >
              Get a Quote for Your Project <i>&rarr;</i>
            </AppLink>
            <button
              type="button"
              className="btn ghost"
              onClick={() => onOpenCalculator(guide.serviceTitle)}
            >
              Start Scope Estimate &rarr;
            </button>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="wrap subpage-two-col">
          <div className="subpage-white-panel">
            <span className="eyebrow">Indicative Scope vs Fixed Quotation</span>
            <h2>No Guessing. Tailored Written Pricing.</h2>
            <p className="text-[#4a3f40] mt-3 mb-4">{guide.quoteBasisSummary}</p>
            <h3 className="mt-4 mb-2">Primary Cost Drivers</h3>
            <ul className="checks mt-2 mb-0">
              {guide.pricingFactors.map((pf) => (
                <li key={pf}>{pf}</li>
              ))}
            </ul>
          </div>

          <div className="subpage-white-panel">
            <span className="eyebrow">Scope Breakdown</span>
            <h2>Typical Inclusions &amp; Possible Extras</h2>
            <h3 className="mt-3 mb-2">Included In Subcontract Fixing Scope</h3>
            <ul className="checks mt-2 mb-5">
              {guide.includedItems.map((inc) => (
                <li key={inc}>{inc}</li>
              ))}
            </ul>
            <h3 className="mb-2">Potential Additional Charges / Variations</h3>
            <ul className="space-y-2 text-sm text-[#4a3f40]">
              {guide.additionalCostTriggers.map((extra) => (
                <li key={extra}>&bull; {extra}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-10">
        <div className="wrap">
          <span className="eyebrow">Project Size Examples</span>
          <h2>How Package Scale Changes Fixing Speed</h2>
          <div className="why-grid mt-6">
            {guide.scaleScenarios.map((sc) => (
              <article className="why-card" key={sc.title}>
                <h3>{sc.title}</h3>
                <p>{sc.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-10">
        <div className="wrap subpage-two-col">
          <div className="subpage-white-panel">
            <span className="eyebrow">How To Obtain An Accurate Quote</span>
            <h2>{guide.howToGetAccurateQuote}</h2>
            <div className="mt-4 space-y-2 text-sm text-[#4a3f40]">
              {guide.upgradesOrOptions.map((up) => (
                <p key={up}>&bull; Option: {up}</p>
              ))}
            </div>
            <div className="flex flex-wrap gap-3 mt-6">
              <AppLink to={`/services/${guide.serviceSlug}`} className="btn ghost">
                View {guide.serviceTitle} Service Page &rarr;
              </AppLink>
            </div>
          </div>

          <div className="subpage-white-panel">
            <span className="eyebrow">Pricing FAQs</span>
            <div className="mt-4">
              {guide.faqs.map((f, idx) => (
                <details key={f.question} open={idx === 0}>
                  <summary>{f.question}</summary>
                  <p>{f.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-8">
        <div className="wrap">
          <span className="eyebrow">Other Cost Guides</span>
          <div className="flex flex-wrap gap-2 mt-4">
            {otherGuides.map((og) => (
              <AppLink key={og.slug} to={`/costs/${og.slug}`} className="mega-shortcut">
                {og.serviceTitle} Cost Guide &rarr;
              </AppLink>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

/* ==================== PROBLEM-SPECIFIC PAGE ==================== */
export function ProblemGuidePage({
  slug,
  onOpenCalculator,
}: PageActionProps & { slug: string }) {
  const problem = PROBLEM_GUIDES.find((p) => p.slug === slug) || PROBLEM_GUIDES[0];
  const relatedServices = SERVICES.filter((s) => problem.relatedServiceSlugs.includes(s.slug));
  const otherProblems = PROBLEM_GUIDES.filter((p) => p.slug !== problem.slug);

  usePageSeo({
    title: `${problem.shortLabel} — Site Solutions | ${BUSINESS.name}`,
    description: problem.heroSummary,
    path: `/problems/${problem.slug}`,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Site Problems', path: `/problems/${problem.slug}` },
      { name: problem.shortLabel, path: `/problems/${problem.slug}` },
    ],
  });

  return (
    <div className="subpage-shell">
      <section className="subpage-hero">
        <div className="wrap">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <AppLink to="/">Home</AppLink>
            <span aria-hidden="true">/</span>
            <span>Site Problems</span>
            <span aria-hidden="true">/</span>
            <span>{problem.shortLabel}</span>
          </nav>
          <span className="eyebrow">Steel Fixing Troubleshooting</span>
          <h1>{problem.title}</h1>
          <p className="lead">{problem.heroSummary}</p>
          <div className="subpage-cta-row">
            <AppLink to="/get-quote" className="btn">
              Speak With {BUSINESS.owner} About Your Site <i>&rarr;</i>
            </AppLink>
            <button type="button" className="btn ghost" onClick={() => onOpenCalculator()}>
              Scope Package Support &rarr;
            </button>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="wrap subpage-two-col">
          <div className="subpage-white-panel">
            <span className="eyebrow">Visible Site Symptoms</span>
            <h2>What To Watch For On Deck Or In Trench</h2>
            <ul className="checks mt-4 mb-0">
              {problem.symptoms.map((sym) => (
                <li key={sym}>{sym}</li>
              ))}
            </ul>
          </div>

          <div className="subpage-white-panel">
            <span className="eyebrow">Root Causes</span>
            <h2>Why It Matters &amp; Common Causes</h2>
            <p className="text-[#4a3f40] mt-2 mb-4">{problem.whyItMatters}</p>
            <ul className="space-y-2 text-sm text-[#4a3f40]">
              {problem.causes.map((c) => (
                <li key={c}>&bull; {c}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-10">
        <div className="wrap subpage-two-col">
          <div className="subpage-white-panel">
            <span className="eyebrow">Pre-Fixing Checks</span>
            <h2>What Site Teams Can Check Safely First</h2>
            <ul className="checks mt-4 mb-0">
              {problem.safeChecks.map((sc) => (
                <li key={sc}>{sc}</li>
              ))}
            </ul>
          </div>

          <div className="subpage-dark-panel">
            <span className="eyebrow text-[#ff8a94]">Specialist Execution</span>
            <h3>How Qualified Steel Fixers Solve It</h3>
            <ul className="space-y-2.5 text-sm text-white/85 mb-4">
              {problem.professionalWork.map((pw) => (
                <li key={pw}>&bull; {pw}</li>
              ))}
            </ul>
            <p className="text-sm text-white/80">{problem.howMcaHelps}</p>
          </div>
        </div>
      </section>

      <section className="py-10">
        <div className="wrap subpage-two-col">
          <div className="subpage-white-panel">
            <span className="eyebrow">Connected Guides</span>
            <h2>Related Services &amp; Problem Topics</h2>
            <div className="flex flex-wrap gap-2 mt-4">
              {relatedServices.map((svc) => (
                <AppLink key={svc.slug} to={`/services/${svc.slug}`} className="mega-shortcut">
                  {svc.title} &rarr;
                </AppLink>
              ))}
              <AppLink to={`/costs/${problem.relatedCostSlug}`} className="mega-shortcut">
                Cost Factor Guide &rarr;
              </AppLink>
            </div>
            <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-black/10">
              {otherProblems.map((op) => (
                <AppLink key={op.slug} to={`/problems/${op.slug}`} className="mega-shortcut">
                  {op.shortLabel} &rarr;
                </AppLink>
              ))}
            </div>
          </div>

          <div className="subpage-white-panel">
            <span className="eyebrow">FAQs</span>
            <div className="mt-4">
              {problem.faqs.map((f) => (
                <details key={f.question} open>
                  <summary>{f.question}</summary>
                  <p>{f.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ==================== DEDICATED FAQ PAGE ==================== */
export function FaqPage({ onOpenCalculator }: PageActionProps) {
  usePageSeo({
    title: `Frequently Asked Questions | ${BUSINESS.name}`,
    description:
      'Answers to common questions about MCA Reinforcement Ltd steel fixing subcontracting, London coverage, pouring programmes and quoting.',
    path: '/faq',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'FAQ', path: '/faq' },
    ],
  });

  const combinedFaqs = [
    ...FAQS,
    ...SERVICES.flatMap((s) => s.faqs.slice(0, 1)),
  ];

  return (
    <div className="subpage-shell">
      <section className="subpage-hero">
        <div className="wrap">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <AppLink to="/">Home</AppLink>
            <span aria-hidden="true">/</span>
            <span>FAQs</span>
          </nav>
          <span className="eyebrow">Frequently Asked Questions</span>
          <h1>Everything You May Want To Know Before Getting Started.</h1>
          <p className="lead">
            Straightforward answers covering subcontract tendering, London mobilisation, drawings readiness and on-site standards.
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="wrap max-w-4xl">
          {combinedFaqs.map((item, idx) => (
            <details key={item.question} open={idx === 0}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
          <div className="mt-8 flex flex-wrap gap-3">
            <AppLink to="/questions" className="btn">
              Read Technical Q&amp;A Library <i>&rarr;</i>
            </AppLink>
            <button type="button" className="btn ghost" onClick={() => onOpenCalculator()}>
              Get My Estimate &rarr;
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ==================== CUSTOMER QUESTIONS & ANSWERS PAGE ==================== */
export function QuestionsPage({ onOpenCalculator }: PageActionProps) {
  usePageSeo({
    title: `Contractor Questions & Straight Answers | ${BUSINESS.name}`,
    description:
      'Realistic site and tendering questions answered clearly by MCA Reinforcement Ltd across slabs, ground beams, transfer beams, crane bases and site safety.',
    path: '/questions',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Questions & Answers', path: '/questions' },
    ],
  });

  const categories = ['All', ...Array.from(new Set(CUSTOMER_QUESTIONS.map((q) => q.category)))];
  const [selectedCategory, setSelectedCategory] = useState('All');

  const items =
    selectedCategory === 'All'
      ? CUSTOMER_QUESTIONS
      : CUSTOMER_QUESTIONS.filter((q) => q.category === selectedCategory);

  return (
    <div className="subpage-shell">
      <section className="subpage-hero">
        <div className="wrap">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <AppLink to="/">Home</AppLink>
            <span aria-hidden="true">/</span>
            <span>Questions &amp; Answers</span>
          </nav>
          <span className="eyebrow">Real Questions. Straight Answers.</span>
          <h1>Questions Contractors &amp; QSs Actually Ask Before Fixing Starts.</h1>
          <p className="lead">
            Clear technical answers developed from typical pre-tender, slab pour, transfer beam and crane base conversations on UK sites.
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="wrap">
          <div className="works-filters mb-8" role="tablist" aria-label="Filter question topic">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat}
                className={`filter-btn ${selectedCategory === cat ? 'is-active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="qa-preview-grid">
            {items.map((item) => (
              <article className="qa-card" key={item.id}>
                <span className="qa-cat">{item.category}</span>
                <h3>{item.question}</h3>
                <p className="font-semibold text-[#0F0B0B] mb-2">{item.shortAnswer}</p>
                <p>{item.detailedAnswer}</p>
                <div className="qa-card-foot">
                  <AppLink to={`/services/${item.serviceSlug}`} className="card-explore">
                    Explore {item.serviceTitle} &rarr;
                  </AppLink>
                </div>
              </article>
            ))}
          </div>

          <div className="calc-cta-banner mt-12">
            <div>
              <span className="eyebrow">Need Specific Drawing Advice?</span>
              <h2>Ask Director {BUSINESS.owner} About Your Package</h2>
              <p className="lead">
                Send structural general arrangements or BBS files to {BUSINESS.email} or use our Scope Builder.
              </p>
            </div>
            <div className="calc-cta-actions">
              <AppLink to="/get-quote" className="btn">
                Request a Quote <i>&rarr;</i>
              </AppLink>
              <button type="button" className="btn ghost" onClick={() => onOpenCalculator()}>
                Start Scope Estimate &rarr;
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
