import type { ReactNode } from "react";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import BackToTop from "@/components/motion/BackToTop";
import ScrollReveal from "@/components/motion/ScrollReveal";

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <div style={{ width: "100%", minWidth: 0, background: "#fff" }}>
        <Header />
        <main>{children}</main>
        <Footer />
      </div>
      <BackToTop />
      <ScrollReveal />
    </>
  );
}
