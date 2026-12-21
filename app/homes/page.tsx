import SiteNav from "../components/home/SiteNav";
import OurHomesPage from "../components/home/OurHomesPage";

export const metadata = {
  title: { absolute: "Children’s Homes in Kent | Nurturing Nests Care" },
  description:
    "Explore Ivy Cottage and Holly Tree Cottage, two Ofsted-registered children’s homes near Ashford, Kent. Find out who we support and how to get in touch.",
  // Preferred search URL is this page itself, not the homepage
  alternates: { canonical: "/homes" },
};

export default function Page() {
  return (
    <>
      <SiteNav />
      <OurHomesPage />
    </>
  );
}
