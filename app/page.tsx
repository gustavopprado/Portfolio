import HomePage from "@/components/HomePage";
import { pt } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(pt, "/");

export default function Page() {
  return <HomePage t={pt} lang="pt-BR" />;
}
