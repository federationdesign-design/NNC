import SiteNav from "../components/home/SiteNav";
import CareersPage from "../components/careers/CareersPage";

export const metadata = {
  title: "Careers | Nurturing Nests Care",
  description: "Work with us at Nurturing Nests Care. Current vacancies in our children's homes in Kent.",
};

export default function Page() {
  return (
    <>
      <SiteNav />
      <CareersPage />
    </>
  );
}
