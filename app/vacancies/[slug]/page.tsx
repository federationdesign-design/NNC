import { notFound } from "next/navigation";
import SiteNav from "../../components/home/SiteNav";
import RolePage from "../../components/careers/RolePage";
import { ROLES } from "../../components/careers/roles";

export function generateStaticParams() {
  return ROLES.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const role = ROLES.find((r) => r.slug === slug);
  if (!role) return {};
  return { title: `${role.title} | Careers | Nurturing Nests Care`, description: role.summary };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const role = ROLES.find((r) => r.slug === slug);
  if (!role) notFound();
  return (
    <>
      <SiteNav />
      <RolePage role={role} />
    </>
  );
}
