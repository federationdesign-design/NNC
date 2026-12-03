"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./SiteNav.module.css";

const LINKS = [
  { href: "/homes", label: "Our Homes" },
  { href: "/about", label: "About" },
  { href: "/vacancies", label: "Vacancies" },
  { href: "/contact", label: "Contact" },
];

export default function SiteNav() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className={styles.nav}>
      <div className={styles.inner}>
        <Link href="/" className={styles.logo}>
          <Image src="/long logo copy.svg" alt="Nurturing Nests" width={180} height={36} style={{ objectFit: "contain", objectPosition: "left" }} />
        </Link>

        <nav className={styles.links} aria-label="Main navigation">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className={styles.link}>{l.label}</Link>
          ))}
        </nav>

        <div className={styles.actions}>
          <a href="tel:01233427012" className={styles.callBtn}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <rect x="6" y="2" width="12" height="20" rx="2.5" stroke="currentColor" strokeWidth="1.6" />
              <path d="M10.5 18.5h3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
            <span className={styles.callLabel}>Call Us:</span> <span className={styles.callNum}>01233 427012</span>
          </a>
          <Link href="/" className={styles.referralBtn}>Make a referral</Link>
          <button className={styles.burger} onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
            <span /><span /><span />
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className={styles.mobileMenu}>
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className={styles.mobileLink} onClick={() => setMenuOpen(false)}>{l.label}</Link>
          ))}
          <Link href="/" className={styles.mobileCta} onClick={() => setMenuOpen(false)}>Make a referral</Link>
        </div>
      )}
    </header>
  );
}
