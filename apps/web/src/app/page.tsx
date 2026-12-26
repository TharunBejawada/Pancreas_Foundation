import Sections from "@/components/sections/home";
import { PAGE_SEO, toMetadata } from "@/lib/seo";

export const metadata = toMetadata(PAGE_SEO.home);

export default function Page() {
  return <Sections />;
}
