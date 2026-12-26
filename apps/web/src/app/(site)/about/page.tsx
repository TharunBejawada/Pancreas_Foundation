import Sections from "@/components/sections/about";
import { PAGE_SEO, toMetadata } from "@/lib/seo";

export const metadata = toMetadata(PAGE_SEO.about);

export default function Page() {
  return <Sections />;
}
