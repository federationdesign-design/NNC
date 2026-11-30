import { redirect } from "next/navigation";

// The preview has become the homepage; send old /homev2 links to "/"
export default function Page() {
  redirect("/");
}
