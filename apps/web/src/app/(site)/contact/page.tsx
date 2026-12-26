import Sections from "@/components/sections/contact";
import { PAGE_SEO, toMetadata } from "@/lib/seo";

export const metadata = toMetadata(PAGE_SEO.contact);

export default function Page() {
  return <Sections />;
}
