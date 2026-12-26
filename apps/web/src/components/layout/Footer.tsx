"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Footer() {
  // The design leaves the disclaimer off the home page.
  const showDisclaimer = usePathname() !== "/";

  return (
    <footer style={{background: "#123d2b", color: "#e4efe8"}}>
      <div className="wrap" style={{paddingTop: "56px", paddingBottom: "36px"}}>
        <div className="grid" style={{gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,200px),1fr))", gap: "28px"}}>
          <div style={{display: "flex", flexDirection: "column", gap: "8px", fontSize: "14px"}}>
            <b style={{color: "#fff", fontSize: "17px", fontWeight: "600", marginBottom: "8px"}}>
              {"Conditions"}
            </b>
            <Link href="/conditions" style={{textDecoration: "none"}}>
              {"•  Acute Pancreatitis"}
            </Link>
            <Link href="/conditions" style={{textDecoration: "none"}}>
              {"•  Chronic Pancreatitis"}
            </Link>
            <Link href="/conditions" style={{textDecoration: "none"}}>
              {"•  Pancreatic Cancer"}
            </Link>
            <Link href="/conditions" style={{textDecoration: "none"}}>
              {"•  Pancreatic Cysts and Tumours"}
            </Link>
            <Link href="/conditions" style={{textDecoration: "none"}}>
              {"•  Neuroendocrine Tumours"}
            </Link>
            <Link href="/conditions" style={{textDecoration: "none"}}>
              {"•  Pancreatic Diabetes"}
            </Link>
          </div>
          <div style={{display: "flex", flexDirection: "column", gap: "8px", fontSize: "14px"}}>
            <b style={{color: "#fff", fontSize: "17px", fontWeight: "600", marginBottom: "8px"}}>
              {"Treatments"}
            </b>
            <Link href="/treatments" style={{textDecoration: "none"}}>
              {"•  Robotic Surgery"}
            </Link>
            <Link href="/treatments" style={{textDecoration: "none"}}>
              {"•  Laparoscopic Surgery"}
            </Link>
            <Link href="/treatments" style={{textDecoration: "none"}}>
              {"•  Whipple Procedure"}
            </Link>
            <Link href="/treatments" style={{textDecoration: "none"}}>
              {"•  Endoscopic Procedures"}
            </Link>
            <Link href="/treatments" style={{textDecoration: "none"}}>
              {"•  Pancreas Transplantation"}
            </Link>
            <Link href="/treatments" style={{textDecoration: "none"}}>
              {"•  Pain and Nutrition Management"}
            </Link>
          </div>
          <div style={{display: "flex", flexDirection: "column", gap: "8px", fontSize: "14px"}}>
            <b style={{color: "#fff", fontSize: "17px", fontWeight: "600", marginBottom: "8px"}}>
              {"For Doctors"}
            </b>
            <Link href="/#doctors" style={{textDecoration: "none"}}>
              {"•  Training & CME"}
            </Link>
            <Link href="/#doctors" style={{textDecoration: "none"}}>
              {"•  Clinical Updates"}
            </Link>
            <Link href="/#doctors" style={{textDecoration: "none"}}>
              {"•  Join the Expert Panel"}
            </Link>
          </div>
          <div style={{display: "flex", flexDirection: "column", gap: "8px", fontSize: "14px"}}>
            <b style={{color: "#fff", fontSize: "17px", fontWeight: "600", marginBottom: "8px"}}>
              {"Get Involved"}
            </b>
            <Link href="/volunteer" style={{textDecoration: "none"}}>
              {"•  Volunteer"}
            </Link>
            <Link href="/support" style={{textDecoration: "none"}}>
              {"•  Support Group"}
            </Link>
            <Link href="/#events" style={{textDecoration: "none"}}>
              {"•  Awareness Campaigns"}
            </Link>
            <Link href="/about" style={{textDecoration: "none"}}>
              {"•  Donate / Partner (Coming Soon)"}
            </Link>
          </div>
          <div style={{display: "flex", flexDirection: "column", gap: "8px", fontSize: "14px"}}>
            <b style={{color: "#fff", fontSize: "17px", fontWeight: "600", marginBottom: "8px"}}>
              {"About Us"}
            </b>
            <Link href="/about" style={{textDecoration: "none"}}>
              {"•  Our Mission"}
            </Link>
            <Link href="/about" style={{textDecoration: "none"}}>
              {"•  Our Team"}
            </Link>
            <Link href="/about" style={{textDecoration: "none"}}>
              {"•  Our Partners"}
            </Link>
            <Link href="/contact" style={{textDecoration: "none"}}>
              {"•  Contact Us"}
            </Link>
          </div>
        </div>
      </div>
      <div style={{borderTop: "1px solid rgba(255,255,255,.2)"}}>
        <div className="wrap" style={{display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "20px", paddingTop: "24px", paddingBottom: "24px"}}>
          <div style={{maxWidth: "420px"}}>
            <b style={{color: "#fff", fontSize: "17px", fontWeight: "600"}}>
              {"Pancreas Foundation India"}
            </b>
            <p style={{fontSize: "14px", marginTop: "8px", lineHeight: "1.6"}}>
              {"Creating awareness, supporting patients and advancing pancreatic health."}
            </p>
          </div>
          <div style={{display: "flex", flexDirection: "column", gap: "10px"}}>
            <div style={{display: "flex", gap: "32px", flexWrap: "wrap", fontWeight: "600", color: "#fff", fontSize: "16px"}}>
              <Link href="/medical-disclaimer" style={{textDecoration: "none"}}>
                {"Medical Disclaimer"}
              </Link>
              <Link href="/privacy-policy" style={{textDecoration: "none"}}>
                {"Privacy Policy"}
              </Link>
              <Link href="/consent-policy" style={{textDecoration: "none"}}>
                {"Consent Policy"}
              </Link>
            </div>
            <span style={{fontSize: "15px"}}>
              {"© 2026 Pancreas Foundation India. All Rights Reserved."}
            </span>
          </div>
        </div>
      </div>
      {showDisclaimer && (
        <div style={{borderTop: "1px solid rgba(255,255,255,.2)"}}>
        <div className="wrap" style={{paddingTop: "20px", paddingBottom: "24px", fontSize: "13px", lineHeight: "1.6"}}>
          <b style={{color: "#fff"}}>
            {"Medical disclaimer:"}
          </b>
          {" The information on this website is intended for educational and awareness purposes only. It is not a substitute for professional medical advice, diagnosis or treatment. Always consult a qualified healthcare professional for medical concerns."}
        </div>
      </div>
      )}
    </footer>
  );
}
