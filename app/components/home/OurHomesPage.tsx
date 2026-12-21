"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import StatementRequestModal from "./StatementRequestModal";
import OfstedModal from "./OfstedModal";
import styles from "./OurHomesPage.module.css";

interface Home {
  slug: string;
  name: string;
  urn: string;
  location: string;
  beds: number;
  ageRange: string;
  type: string;
  status: string;
  ofstedRating: string;
  summary: string;
  roundal: string;
  icon: string;
  ofstedReport: string;
  ofstedGood: boolean;
  brochure: string;
}

const HOMES: Home[] = [
  {
    slug: "ivy-cottage",
    name: "Ivy Cottage",
    urn: "2827996",
    location: "East Kent",
    beds: 2,
    ageRange: "Ages 8–12",
    type: "Children's Home",
    status: "Open",
    ofstedRating: "Good",
    summary:
      "A warm, structured two-bed home supporting children with emotional, behavioural and relational needs in East Kent. Staffed 24/7 by a consistent team trained in therapeutic relational practice.",
    roundal: "/homes/ivy-roundal.jpg",
    icon: "/homes/ivy-icon.png",
    ofstedReport: "/ofsted/ivy-inspection-report.pdf",
    ofstedGood: true,
    // Draft brochure: replace with the signed-off version before launch
    brochure: "/brochures/ivy-cottage-brochure.pdf",
  },
  {
    slug: "holly-tree-cottage",
    name: "Holly Tree Cottage",
    urn: "2827926",
    location: "East Kent",
    beds: 2,
    ageRange: "Ages 8–12",
    type: "Solo Home",
    status: "Open",
    ofstedRating: "Good",
    summary:
      "Operating as a solo placement for higher-complexity children who benefit from a dedicated, low-arousal environment. Holly Tree Cottage provides intensive, consistent support with a single-child focus.",
    roundal: "/homes/holly-roundal.jpg",
    icon: "/homes/holly-icon.png",
    ofstedReport: "/ofsted/holly-monitoring-report.pdf",
    ofstedGood: false,
    // Draft brochure: replace with the signed-off version before launch
    brochure: "/brochures/holly-tree-cottage-brochure.pdf",
  },
];

const PILLARS = [
  {
    icon: "listen",
    title: "Adults who get to know you.",
    text: "We listen and take time to learn what matters to you.",
  },
  {
    icon: "grow",
    title: "Room to grow.",
    text: "We help you follow your interests and try new things at your own pace.",
  },
  {
    icon: "connect",
    title: "Staying connected.",
    text: "We help you stay in touch with the people who matter to you.",
  },
];

// Simple line illustrations for the pale-blue strip
function PillarIcon({ name }: { name: string }) {
  const common = { width: 48, height: 48, viewBox: "0 0 48 48", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
  if (name === "listen") {
    return (
      <svg {...common}>
        <path d="M8 12a4 4 0 0 1 4-4h24a4 4 0 0 1 4 4v15a4 4 0 0 1-4 4H22l-8 7v-7h-2a4 4 0 0 1-4-4z" />
        <path d="M24 25s-6-3.6-6-7.6A3.2 3.2 0 0 1 24 16a3.2 3.2 0 0 1 6 1.4c0 4-6 7.6-6 7.6z" />
      </svg>
    );
  }
  if (name === "grow") {
    return (
      <svg {...common}>
        <path d="M24 42V22" />
        <path d="M24 26c0-7 5-11 13-11 0 8-5 11-13 11z" />
        <path d="M24 22c0-6-4-10-11-10 0 7 4 10 11 10z" />
        <path d="M14 42h20" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <circle cx="15" cy="15" r="5" />
      <circle cx="33" cy="15" r="5" />
      <path d="M6 36c0-6 4-10 9-10s9 4 9 10" />
      <path d="M24 36c0-6 4-10 9-10s9 4 9 10" />
      <path d="M20 22c2.5 2 5.5 2 8 0" />
    </svg>
  );
}

export default function OurHomesPage() {
  const [statementOpen, setStatementOpen] = useState(false);
  const [ofstedUrl, setOfstedUrl] = useState<string | null>(null);
  const [activeHome, setActiveHome] = useState<string | null>(null);

  return (
    <main className={styles.page}>

      {/* ── HERO ── */}
      <div className={styles.hero}>
        <Image
          src="/homes/homes-hero-games.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          style={{ objectFit: "cover", objectPosition: "center 35%" }}
        />
        <div className={styles.heroGradient} />
        <div className={styles.heroContent}>
          <p className={styles.eyebrow}>Our Homes</p>
          <h1 className={styles.heading}>Our children&rsquo;s homes near Ashford</h1>
          <p className={styles.sub}>
            Nurturing Nests Care has two Ofsted-registered children&rsquo;s homes near Ashford,
            Kent. Explore Ivy Cottage and Holly Tree Cottage to see the homes, find out who
            each home supports and get a feel for everyday life.
          </p>
        </div>
      </div>

      {/* ── BLUE FLASH ── */}
      <div className={styles.flash}>
        {PILLARS.map((p) => (
          <div key={p.title} className={styles.flashCol}>
            <span className={styles.flashIcon}><PillarIcon name={p.icon} /></span>
            <p className={styles.flashText}>
              <strong>{p.title}</strong> {p.text}
            </p>
          </div>
        ))}
      </div>

      {/* ── HOME CARDS ── */}
      <div className={styles.list}>
        {HOMES.map((home, i) => (
          <article
            key={home.slug}
            className={styles.card}
          >
            {/* Roundal */}
            <div className={styles.roundalWrap}>
              <Link href={`/homes/${home.slug}`}>
                <div className={styles.roundal}>
                  <Image
                    src={home.roundal}
                    alt={home.name}
                    fill
                    sizes="420px"
                    style={{ objectFit: "cover" }}
                  />
                </div>
              </Link>
            </div>

            {/* Body */}
            <div className={styles.body}>
              {/* Icon + Ofsted badge row */}
              <div className={styles.badgeRow}>
                <div className={styles.homeIcon}>
                  <Image src={home.icon} alt={`${home.name} icon`} fill sizes="52px" style={{ objectFit: "contain" }} />
                </div>
                {home.ofstedGood && (
                  <div className={styles.ofstedBadge}>
                    <Image src="/ofsted.png" alt="Ofsted Good Provider" fill sizes="52px" style={{ objectFit: "contain" }} />
                  </div>
                )}
              </div>

              <h2 className={styles.title}>{home.name}</h2>
              <p className={styles.desc}>{home.summary}</p>

              {/* Pills */}
              <div className={styles.pills}>
                <span className={styles.pill}>{home.location}</span>
                <span className={styles.pill}>Home for {home.beds} children</span>
                <span className={styles.pill}>{home.ageRange}</span>
              </div>

              {/* Buttons */}
              <div className={styles.iconActions}>
                <Link href={`/homes/${home.slug}`} className={styles.iconAction}>
                  <span className={styles.iconImg}>
                    <Image src="/homes/buttons/icon-home.png" alt="" fill sizes="48px" style={{ objectFit: "contain" }} />
                  </span>
                  <span className={styles.iconLabel}>Explore<br />{home.name}</span>
                </Link>
                <button
                  type="button"
                  className={styles.iconAction}
                  onClick={() => { setActiveHome(home.slug); setStatementOpen(true); }}
                >
                  <span className={styles.iconImg}>
                    <Image src="/homes/buttons/icon-sop.png" alt="" fill sizes="48px" style={{ objectFit: "contain" }} />
                  </span>
                  <span className={styles.iconLabel}>Statement<br />of Purpose</span>
                </button>
                <button type="button" className={styles.iconAction} onClick={() => setOfstedUrl(home.ofstedReport)}>
                  <span className={styles.iconImg}>
                    <Image src={home.ofstedGood ? "/ofsted.png" : "/homev2/ofsted-blue.jpg"} alt="" fill sizes="48px" style={{ objectFit: "contain" }} />
                  </span>
                  <span className={styles.iconLabel}>Ofsted<br />report</span>
                </button>
                <a href={home.brochure} className={styles.iconAction} target="_blank" rel="noopener noreferrer" download>
                  <span className={styles.iconImg}>
                    <Image src="/homes/buttons/icon-brochure.png" alt="" fill sizes="48px" style={{ objectFit: "contain" }} />
                  </span>
                  <span className={styles.iconLabel}>Download<br />brochure</span>
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      <StatementRequestModal
        open={statementOpen}
        homeName={HOMES.find(h => h.slug === activeHome)?.name ?? ""}
        onClose={() => { setStatementOpen(false); setActiveHome(null); }}
      />
      <OfstedModal open={ofstedUrl !== null} onClose={() => setOfstedUrl(null)} pdfUrl={ofstedUrl ?? undefined} />
    </main>
  );
}
