"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./HomeV2Nav.module.css";

const LINKS = [
  { href: "/homes", label: "Our Homes" },
  { href: "/about", label: "About" },
  { href: "/vacancies", label: "Vacancies" },
  { href: "#ofsted", label: "Ofsted" },
  { href: "/contact", label: "Contact" },
];

interface Props {
  onReferral: () => void;
  onOfsted: () => void;
}

export default function HomeV2Nav({ onReferral, onOfsted }: Props) {
  const [menuOpen, setMenuOpen] = useState(false);

  const renderLink = (l: (typeof LINKS)[number], cls: string) =>
    l.href === "#ofsted" ? (
      <button
        key={l.href}
        type="button"
        className={cls}
        onClick={() => { setMenuOpen(false); onOfsted(); }}
      >
        {l.label}
      </button>
    ) : (
      <Link key={l.href} href={l.href} className={cls} onClick={() => setMenuOpen(false)}>
        {l.label}
      </Link>
    );

  return (
    <header className={styles.nav}>
      <div className={styles.inner}>
        <Link href="/" className={styles.logo} aria-label="Nurturing Nests home">
          <Image
            src="/homev2/header-stacked-logo.jpg"
            alt="Nurturing Nests"
            width={251}
            height={79}
            priority
            style={{ width: "auto", height: "100%" }}
          />
        </Link>

        <nav className={styles.links} aria-label="Main navigation">
          {LINKS.map((l) => renderLink(l, styles.link))}
        </nav>

        <div className={styles.actions}>
          <button type="button" className={styles.referralBtn} onClick={onReferral}>
            Make a Referral
          </button>
          <a href="tel:01233427012" className={styles.callBtn}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <rect x="6" y="2" width="12" height="20" rx="2.5" stroke="currentColor" strokeWidth="1.6" />
              <path d="M10.5 18.5h3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
            Call Us
          </a>
          <button
            type="button"
            className={styles.burger}
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            <span /><span /><span />
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className={styles.mobileMenu}>
          {LINKS.map((l) => renderLink(l, styles.mobileLink))}
          <button
            type="button"
            className={styles.mobileCta}
            onClick={() => { setMenuOpen(false); onReferral(); }}
          >
            Make a Referral
          </button>
        </div>
      )}
    </header>
  );
}
