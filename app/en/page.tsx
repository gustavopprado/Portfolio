import HomePage from "@/components/HomePage";
import { en } from "@/lib/content.en";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(en, "/en");

export default function Page() {
  return <HomePage t={en} lang="en" />;
}
