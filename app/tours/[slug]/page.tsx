import Link from "next/link";
import { notFound } from "next/navigation";
import SiteNav from "../../components/home/SiteNav";
import { TOURS } from "../../components/tours/tours";
import styles from "../../components/tours/Tour.module.css";

export function generateStaticParams() {
  return TOURS.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tour = TOURS.find((t) => t.slug === slug);
  if (!tour) return {};
  return {
    title: { absolute: `${tour.name} video tour | Nurturing Nests Care` },
    description: `Take a video tour of ${tour.name}, a Nurturing Nests Care children's home near Ashford, Kent.`,
    alternates: { canonical: `/tours/${tour.slug}` },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tour = TOURS.find((t) => t.slug === slug);
  if (!tour) notFound();
  return (
    <>
      <SiteNav />
      <main className={styles.page}>
        <p className={styles.eyebrow}>Video tour</p>
        <h1 className={styles.heading}>{tour.name}</h1>
        <div className={styles.player}>
          <iframe
            src={tour.embedUrl}
            title={`${tour.name} video tour`}
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
          />
        </div>
        <div className={styles.actions}>
          <Link href={`/homes/${tour.slug}`} className={styles.primaryBtn}>Explore {tour.name} &rarr;</Link>
          <Link href="/contact" className={styles.outlineBtn}>Contact us</Link>
        </div>
      </main>
    </>
  );
}
