"use client";

import { useState } from "react";
import Link from "next/link";
import JobApplicationModal from "../home/JobApplicationModal";
import { CAREERS_FLAGS, RECRUITMENT_EMAIL, ROLE_TERMS, type Role } from "./roles";
import styles from "./Careers.module.css";

export default function RolePage({ role }: { role: Role }) {
  const [applyOpen, setApplyOpen] = useState(false);

  return (
    <main className={styles.page}>
      <section className={styles.roleHero}>
        <Link href="/vacancies#vacancies" className={styles.backLink}>&larr; All vacancies</Link>
        <h1 className={styles.heading}>{role.title}</h1>
        <p className={styles.roleTerms}>{ROLE_TERMS}</p>
        <p className={styles.lead}>{role.summary}</p>
        <div className={styles.rolePay}>
          {role.pay.map((line) => <p key={line}>{line}</p>)}
        </div>
      </section>

      <section className={styles.roleBody}>
        <div className={styles.roleCol}>
          <h2 className={styles.subHeading}>What you&rsquo;ll do</h2>
          <ul className={styles.list}>
            {role.duties.map((d) => <li key={d}>{d}</li>)}
          </ul>
        </div>
        <div className={styles.roleCol}>
          <h2 className={styles.subHeading}>What you&rsquo;ll need</h2>
          <ul className={styles.list}>
            {role.essentials.map((e) => <li key={e}>{e}</li>)}
          </ul>
        </div>
      </section>

      <section className={styles.apply}>
        <h2 className={styles.subHeading}>How to apply</h2>
        <p className={styles.applyCopy}>
          Use the button below to send us your details. We&rsquo;ll get in touch to talk about the role and the next
          steps. If you need an adjustment during recruitment, please let us know.
        </p>
        <button type="button" className={styles.primaryBtn} onClick={() => setApplyOpen(true)}>
          Apply for this role
        </button>
        <p className={styles.questions}>
          <strong>Questions about a role?</strong>{" "}
          {CAREERS_FLAGS.recruitmentEmailLive ? (
            <a href={`mailto:${RECRUITMENT_EMAIL}`}>{RECRUITMENT_EMAIL}</a>
          ) : (
            <span>{RECRUITMENT_EMAIL}</span>
          )}
        </p>
      </section>

      <JobApplicationModal open={applyOpen} onClose={() => setApplyOpen(false)} jobTitle={role.title} />
    </main>
  );
}
