import HomeV2Page from "../components/homev2/HomeV2Page";

export const metadata = {
  title: "Nurturing Nests Care | Specialist Residential Care in Kent",
  description:
    "Small children's homes in Kent providing individual care shaped around each child's needs. Ofsted Good Provider.",
  // Preview of the new homepage: keep it out of search results until it replaces "/"
  robots: { index: false, follow: false },
};

export default function Page() {
  return <HomeV2Page />;
}
