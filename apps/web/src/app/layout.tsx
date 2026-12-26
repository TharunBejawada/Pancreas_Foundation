import "@fontsource/poppins/400.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/600.css";
import "@fontsource/poppins/700.css";
import "./globals.css";

import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import BackToTop from "@/components/motion/BackToTop";
import ScrollReveal from "@/components/motion/ScrollReveal";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = { metadataBase: new URL(SITE_URL), title: "Pancreas Foundation India" };
export const viewport: Viewport = { themeColor: "#123d2b" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <div style={{ width: "100%", minWidth: 0, background: "#fff" }}>
          <Header />
          <main>{children}</main>
          <Footer />
        </div>
        <BackToTop />
        <ScrollReveal />
      </body>
    </html>
  );
}
