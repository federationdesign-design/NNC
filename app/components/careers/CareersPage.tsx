import Image from "next/image";
import Link from "next/link";
import { CAREERS_FLAGS, RECRUITMENT_EMAIL, ROLES, ROLE_TERMS } from "./roles";
import styles from "./Careers.module.css";

export function QuestionsLine() {
  return (
    <p className={styles.questions}>
      <strong>Questions about a role?</strong>{" "}
      {CAREERS_FLAGS.recruitmentEmailLive ? (
        <a href={`mailto:${RECRUITMENT_EMAIL}`}>{RECRUITMENT_EMAIL}</a>
      ) : (
        <span>{RECRUITMENT_EMAIL}</span>
      )}
    </p>
  );
}

export default function CareersPage() {
  return (
    <main className={styles.page}>
      {/* ── HANNAH ── */}
      <section className={styles.intro}>
        <div className={styles.introCopy}>
          <p className={styles.eyebrow}>Careers</p>
          <h1 className={styles.heading}>Work with us at Nurturing Nests Care</h1>
          <p className={styles.lead}>
            &ldquo;I&rsquo;m Hannah, one of the founders of Nurturing Nests Care. I lead recruitment. I&rsquo;ll tell
            you what the job involves, including the harder parts. Ask me about the rota, who you&rsquo;ll work with
            or what happens when you need a hand on shift.&rdquo;
          </p>
          <div className={styles.ctas}>
            <a href="#vacancies" className={styles.primaryBtn}>View current vacancies</a>
            <a href="#day-in-the-life" className={styles.outlineBtn}>Read about a shift</a>
          </div>
        </div>
        <figure className={styles.portrait}>
          <div className={styles.portraitFrame}>
            {CAREERS_FLAGS.hannahPhoto ? (
              <Image
                src={CAREERS_FLAGS.hannahPhoto}
                alt="Hannah, Co-founder and Director of Nurturing Nests Care"
                fill
                sizes="(max-width: 860px) 100vw, 40vw"
                style={{ objectFit: "cover" }}
              />
            ) : (
              <span className={styles.placeholderLabel}>Portrait of Hannah to follow</span>
            )}
          </div>
          <figcaption className={styles.caption}>Hannah Ball, Co-founder and Director</figcaption>
        </figure>
      </section>

      {/* ── BADGES ── */}
      <section className={styles.badges}>
        <div className={styles.badgeLogos}>
          <Image
            src="/homev2/disability-confident.jpg"
            alt="Disability Confident Committed"
            width={320}
            height={156}
            className={styles.badgeImg}
          />
          {CAREERS_FLAGS.showLivingWageBadge && (
            <Image src="/LW_Employer.png" alt="Living Wage Employer" width={160} height={104} className={styles.badgeImg} />
          )}
        </div>
        <p className={styles.badgeCopy}>If you need an adjustment during recruitment, please let us know.</p>
      </section>

      {/* ── DAY IN THE LIFE ── */}
      <section id="day-in-the-life" className={styles.dayLife}>
        <h2 className={styles.sectionHeading}>A day in the life of a residential support worker</h2>
        <div className={styles.dayGrid}>
          <div className={`${styles.placeholder} ${styles.dayPhoto}`}>
            <span className={styles.placeholderLabel}>Staff portrait or team event photo to follow</span>
          </div>
          <div className={styles.dayStory}>
            <div className={`${styles.placeholder} ${styles.storyBlock}`}>
              <span className={styles.placeholderLabel}>
                Staff member&rsquo;s own account of a shift to follow: an ordinary moment, a decision they made and how a
                colleague helped.
              </span>
            </div>
            <div className={styles.quotes}>
              <div className={`${styles.placeholder} ${styles.quoteBlock}`}>
                <span className={styles.placeholderLabel}>Staff quote to follow</span>
              </div>
              <div className={`${styles.placeholder} ${styles.quoteBlock}`}>
                <span className={styles.placeholderLabel}>Staff quote to follow</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── GROW WITH US ── */}
      <section className={styles.grow}>
        <h2 className={styles.sectionHeadingLight}>Grow with us</h2>
        <p className={styles.growCopy}>
          We&rsquo;ll help you gain the qualifications you need for your role. After you complete probation, we&rsquo;ll
          fund the Level 4 Diploma in Residential Childcare.
        </p>
      </section>

      {/* ── VACANCIES ── */}
      <section id="vacancies" className={styles.vacancies}>
        <h2 className={styles.sectionHeading}>Current vacancies</h2>
        <div className={styles.roleGrid}>
          {ROLES.map((r) => (
            <article key={r.slug} className={styles.roleCard}>
              <h3 className={styles.roleTitle}>{r.title}</h3>
              <p className={styles.roleTerms}>{ROLE_TERMS}</p>
              <p className={styles.roleSummary}>{r.summary}</p>
              <div className={styles.rolePay}>
                {r.pay.map((line) => <p key={line}>{line}</p>)}
              </div>
              <Link href={`/vacancies/${r.slug}`} className={styles.roleLink}>View role &rarr;</Link>
            </article>
          ))}
        </div>
        <QuestionsLine />
      </section>
    </main>
  );
}
