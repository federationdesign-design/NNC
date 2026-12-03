"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import HomeV2Nav from "./HomeV2Nav";
import ReferralModal from "../home/ReferralModal";
import OfstedModal from "../home/OfstedModal";
import StatementRequestModal from "../home/StatementRequestModal";
import JobApplicationModal from "../home/JobApplicationModal";
import styles from "./HomeV2.module.css";

const PARTNER_LOGOS = [
  { src: "/kent-council.png", alt: "Kent County Council", w: 130, h: 60 },
  { src: "/Lewisham-Council-logo-black.png.webp", alt: "London Borough of Lewisham", w: 70, h: 60 },
  { src: "/homev2/ofsted-blue.jpg", alt: "Ofsted", w: 140, h: 60 },
  { src: "/homev2/disability-confident.jpg", alt: "Disability Confident Committed", w: 160, h: 60 },
  { src: "/LW_Employer.png", alt: "Living Wage Employer", w: 90, h: 60 },
  { src: "/homev2/medway-council.png", alt: "Medway Council", w: 118, h: 60 },
  { src: "/homev2/ico.png", alt: "Information Commissioner's Office", w: 105, h: 60 },
];

const APPROACH = [
  { icon: "/homev2/icon-matching.svg", label: "Careful matching", text: "Considering each child’s needs and wishes, the support we can provide and the children already living in the home." },
  { icon: "/homev2/icon-welcome.svg", label: "A thoughtful welcome", text: "Preparing for arrival, getting to know each other and helping children become familiar with their home and routines." },
  { icon: "/homev2/icon-trust.svg", label: "Building trust", text: "Providing dependable relationships, clear boundaries and support through difficult moments." },
  { icon: "/homev2/icon-progress.svg", label: "Supporting progress", text: "Agreeing individual goals, supporting learning and interests, and reviewing care as needs change." },
  { icon: "/homev2/icon-transitions.svg", label: "Planned transitions", text: "Preparing for next steps, whether returning to family, moving to foster care, changing school or developing greater independence. Each transition is planned around the child and their care plan." },
];

const TEAM = [
  {
    name: "Hannah Neeworth",
    role: "Director",
    image: "/team/hannah-neeworth.jpg",
    bio: "Co-founder and Director, leading on quality assurance, regulatory compliance and the development of the Nurturing Nests model of care.",
  },
  {
    name: "George Ball",
    role: "Director",
    image: "/team/george-ball.jpg",
    bio: "Co-founder of Nurturing Nests with extensive experience in children's residential care governance and strategic development across Kent.",
  },
];

const HOMES = [
  {
    slug: "ivy-cottage",
    name: "Ivy Cottage",
    image: "/homes/ivy-cottage.jpg",
    icon: "/homes/ivy-icon.png",
    summary:
      "A two-place children's home in a village near Ashford, Kent, supporting children with emotional and social needs. Individual care, dependable relationships and predictable routines help children feel safe, build confidence, with space to enjoy shared activities, develop interests and feel part of everyday home life.",
    pills: ["East Kent", "Home for 2 children", "Ages 8–12"],
    report: "/ofsted/ivy-inspection-report.pdf",
  },
  {
    slug: "holly-tree-cottage",
    name: "Holly Tree Cottage",
    image: "/homes/holly-tree-cottage.jpg",
    icon: "/homes/holly-icon.png",
    summary:
      "Operating as a solo placement for higher-complexity children who benefit from a dedicated, low-arousal environment. Holly Tree Cottage provides intensive, consistent support with a single-child focus.",
    pills: ["East Kent", "Home for 2 children", "Ages 8–12"],
    report: "/ofsted/holly-monitoring-report.pdf",
  },
];

const JOBS = [
  {
    tag: "Flexible",
    title: "Bank Children's Residential Support Worker",
    location: "Kent",
    contract: "Bank / Zero-hours",
    pay: "£13.00 – £15.00 per hour",
    sleepIn: "£60 per sleep-in",
    summary: "Support our homes on a flexible, as-required basis covering sickness, annual leave, and periods of increased need.",
  },
  {
    tag: "Full-time",
    title: "Residential Support Worker",
    location: "Kent",
    contract: "Full-time",
    pay: "£30,500 – £36,500 per year",
    sleepIn: "£60 per sleep-in · avg 5–9/month",
    summary: "Play a vital role in supporting children's daily wellbeing in a safe, nurturing environment. Build independence skills and act as a key worker.",
  },
  {
    tag: "Senior",
    title: "Senior Residential Support Worker",
    location: "Kent",
    contract: "Full-time",
    pay: "£36,640 per year",
    sleepIn: "£60 per sleep-in · avg 9/month",
    summary: "Lead day-to-day care operations, oversee safeguarding compliance, and mentor a team of support workers.",
  },
];

const Arrow = () => (
  <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path d="M4 10h12M10 4l6 6-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function HomeV2Page() {
  const [referralOpen, setReferralOpen] = useState(false);
  const [ofstedUrl, setOfstedUrl] = useState<string | null>(null);
  const [statementHome, setStatementHome] = useState<string | null>(null);
  const [applyJob, setApplyJob] = useState<string | null>(null);

  const openIvyReport = () => setOfstedUrl("/ofsted/ivy-inspection-report.pdf");

  return (
    <div className={styles.page}>
      <HomeV2Nav onReferral={() => setReferralOpen(true)} />

      {/* ── HERO ── */}
      <section className={styles.hero}>
        <Image
          src="/homev2/hero-boy.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className={styles.heroImg}
        />
        <div className={styles.heroContent}>
          <h1 className={styles.heroHeading}>Specialist residential care for children in Kent</h1>
          <p className={styles.heroSub}>
            Our small children&rsquo;s homes provide care shaped around each child&rsquo;s needs.
            Through dependable relationships, predictable routines and individual support, we help
            children feel safe, build confidence and develop a sense of belonging.
          </p>
          <div className={styles.heroCtas}>
            <button type="button" className={styles.heroBtn} onClick={() => setReferralOpen(true)}>
              Make a Referral
            </button>
            <Link href="/contact" className={styles.heroBtn}>Contact Us Now</Link>
          </div>
          <a href="tel:01233427012" className={styles.heroPhone}>Call us on 01233 427012</a>
        </div>
      </section>

      {/* ── PARTNER LOGOS ── */}
      <div className={styles.logoStripWrap}>
        <div className={styles.logoStrip}>
          {PARTNER_LOGOS.map((l) => (
            <div key={l.src} className={styles.logoItem}>
              <Image src={l.src} alt={l.alt} width={l.w} height={l.h} style={{ objectFit: "contain", width: "100%", height: "100%" }} />
            </div>
          ))}
        </div>
      </div>

      {/* ── CARE SHAPED AROUND EACH CHILD ── */}
      <section className={styles.care}>
        <p className={styles.eyebrow}>Individual care for children</p>
        <h2 className={styles.careHeading}>Care shaped around each child</h2>
        <div className={styles.careText}>
          <p>
            At Nurturing Nests Care, our children&rsquo;s homes in Kent provide individual care for children who
            need support with their emotional and social development. We carefully consider each referral,
            including the child&rsquo;s needs and wishes, the support we can provide and the children already
            living in the home.
          </p>
          <p>
            Day to day, we build trust through dependable relationships, predictable routines and clear
            boundaries. We work with social workers, education providers, families where appropriate and other
            professionals to agree goals, review progress and adapt support as needs change.
          </p>
          <p>
            Transitions are planned as part of each child&rsquo;s care. This may mean returning to family, moving
            to foster care, starting or returning to school, or developing greater independence. We help children
            understand what comes next and work with those involved to prepare for the change.
          </p>
          <p className={styles.careBold}>Each child&rsquo;s needs, wishes and care plan guide their next steps.</p>
        </div>

        <ul className={styles.approach}>
          {APPROACH.map((a) => (
            <li key={a.label} className={styles.approachItem}>
              <div className={styles.approachIcon}>
                <Image src={a.icon} alt="" fill sizes="140px" />
              </div>
              <span className={styles.approachLabel}>{a.label}</span>
              <p className={styles.approachText}>{a.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* ── OFSTED QUOTE ── */}
      <section className={styles.panelWrap}>
        <div className={styles.ofstedCard}>
          <div className={styles.ofstedText}>
            <blockquote className={styles.ofstedQuote}>
              &ldquo;The staff create a nurturing environment in which children can progress. They keep children
              at the forefront of their practice and continue to build strong, supportive relationships with
              them.&rdquo;
            </blockquote>
            <p className={styles.ofstedCite}>
              <strong>Ofsted Inspection Report</strong>
              <br />
              Ivy Cottage &mdash; Rated Good, May 2026
            </p>
          </div>
          <button type="button" className={styles.ofstedLogo} onClick={openIvyReport} aria-label="View Ofsted report">
            <Image src="/homev2/ofsted-good-provider-navy.jpg" alt="Ofsted Good Provider" fill sizes="240px" style={{ objectFit: "contain" }} />
          </button>
        </div>
      </section>

      {/* ── MODEL / CTA ── */}
      <section className={styles.panelWrap}>
        <div className={styles.modelCard}>
          <div className={styles.modelLogo}>
            <Image src="/homev2/nn-white-logo.png" alt="Nurturing Nests" fill sizes="200px" style={{ objectFit: "contain" }} />
          </div>
          <div className={styles.modelBody}>
            <p className={styles.modelText}>
              Our model has been intentionally designed around the real referral patterns we receive, providing
              stability, structure and relational consistency for children with complex needs.
            </p>
            <div className={styles.modelCtas}>
              <button type="button" className={styles.blueBtn} onClick={() => setReferralOpen(true)}>
                Make a referral <Arrow />
              </button>
              <button type="button" className={styles.blueBtn} onClick={openIvyReport}>
                View Report <Arrow />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── TEAM ── */}
      <section className={styles.team}>
        <div className={styles.teamIntro}>
          <p className={styles.eyebrow}>The people behind the homes</p>
          <h2 className={styles.teamHeading}>Our senior team are widely experienced in children&rsquo;s residential care.</h2>
        </div>
        {TEAM.map((m) => (
          <article key={m.name} className={styles.teamCard}>
            <div className={styles.teamPhoto}>
              <Image src={m.image} alt={m.name} fill sizes="72px" style={{ objectFit: "cover" }} />
            </div>
            <h3 className={styles.teamName}>
              {m.name}
              <span>{m.role}</span>
            </h3>
            <p className={styles.teamBio}>{m.bio}</p>
          </article>
        ))}
      </section>

      {/* ── HOMES ── */}
      <section className={styles.homes}>
        <p className={styles.eyebrow}>The homes</p>
        <div className={styles.homesGrid}>
          {HOMES.map((h) => (
            <article key={h.slug} className={styles.homeCard}>
              <Link href={`/homes/${h.slug}`} className={styles.homeImage}>
                <Image src={h.image} alt={h.name} fill sizes="(max-width: 860px) 100vw, 50vw" style={{ objectFit: "cover" }} />
                <span className={styles.homeName}>{h.name}</span>
                <span className={styles.homeBadges}>
                  <span className={styles.homeBadge}>
                    <Image src={h.icon} alt="" fill sizes="56px" style={{ objectFit: "contain" }} />
                  </span>
                  <span className={styles.homeBadge}>
                    <Image src="/ofsted.png" alt="Ofsted Good Provider" fill sizes="56px" style={{ objectFit: "contain" }} />
                  </span>
                </span>
              </Link>
              <div className={styles.homeBody}>
                <p className={styles.homeSummary}>{h.summary}</p>
                <div className={styles.pills}>
                  {h.pills.map((p) => <span key={p} className={styles.pill}>{p}</span>)}
                </div>
                <div className={styles.homeActions}>
                  <Link href={`/homes/${h.slug}`} className={styles.outlineBtn}>View home &rarr;</Link>
                  <button type="button" className={styles.primaryBtn} onClick={() => setStatementHome(h.name)}>
                    Request Statement of Purpose
                  </button>
                </div>
                <button type="button" className={styles.ghostBtn} onClick={() => setOfstedUrl(h.report)}>
                  View Ofsted report &rarr;
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ── VACANCIES ── */}
      <section className={styles.vacancies}>
        <div className={styles.vacHeader}>
          <div>
            <p className={styles.vacEyebrow}>Work with us</p>
            <h2 className={styles.vacHeading}>Current vacancies</h2>
          </div>
          <p className={styles.vacIntro}>Join a values-led team making a genuine difference to children in residential care.</p>
        </div>
        <div className={styles.vacGrid}>
          {JOBS.map((j) => (
            <article key={j.title} className={styles.vacCard}>
              <span className={styles.vacTag}>{j.tag}</span>
              <h3 className={styles.vacTitle}>{j.title}</h3>
              <dl className={styles.vacMeta}>
                <dt>Location</dt><dd>{j.location}</dd>
                <dt>Contract</dt><dd>{j.contract}</dd>
                <dt>Pay</dt><dd>{j.pay}</dd>
                <dt>Sleep-ins</dt><dd>{j.sleepIn}</dd>
              </dl>
              <p className={styles.vacSummary}>{j.summary}</p>
              <button type="button" className={styles.vacApply} onClick={() => setApplyJob(j.title)}>
                Apply now &rarr;
              </button>
            </article>
          ))}
        </div>
      </section>

      <ReferralModal open={referralOpen} onClose={() => setReferralOpen(false)} />
      <OfstedModal open={ofstedUrl !== null} onClose={() => setOfstedUrl(null)} pdfUrl={ofstedUrl ?? undefined} />
      <StatementRequestModal
        open={statementHome !== null}
        onClose={() => setStatementHome(null)}
        homeName={statementHome ?? ""}
      />
      <JobApplicationModal open={applyJob !== null} onClose={() => setApplyJob(null)} jobTitle={applyJob ?? undefined} />
    </div>
  );
}
