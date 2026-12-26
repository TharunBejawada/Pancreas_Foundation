import ContactForm from "@/components/forms/ContactForm";

export default function ContactPanel() {
  return (
    <section className="band" style={{background: "#fff"}}>
      <div className="wrap" style={{display: "flex", flexWrap: "wrap", gap: "36px", alignItems: "flex-start"}}>
        <ContactForm />
        <div style={{flex: "1 1 380px", minWidth: "0", display: "flex", flexDirection: "column", gap: "18px"}}>
          <div style={{background: "#f6ead7", borderRadius: "22px", padding: "26px", display: "flex", flexDirection: "column", gap: "18px"}}>
            <div style={{display: "flex", gap: "14px"}}>
              <span style={{width: "44px", height: "44px", borderRadius: "12px", background: "#fff", display: "inline-flex", alignItems: "center", justifyContent: "center", flex: "none"}}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#5e2075" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7z" />
                  <circle cx="12" cy="9" r="2.5" />
                </svg>
              </span>
              <div>
                <b style={{display: "block", fontSize: "18px", color: "#4a1660"}}>
                  {"Address"}
                </b>
                <span style={{fontSize: "16px", lineHeight: "1.55", color: "#4a3a2c"}}>
                  {"Pancreas Foundation India"}
                  <br />
                  {"Plot No. XX, ABC Road"}
                  <br />
                  {"XYZ Colony, Hyderabad"}
                  <br />
                  {"Telangana 500XXX"}
                </span>
              </div>
            </div>
            <div style={{display: "flex", gap: "14px"}}>
              <span style={{width: "44px", height: "44px", borderRadius: "12px", background: "#fff", display: "inline-flex", alignItems: "center", justifyContent: "center", flex: "none"}}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#5e2075" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
                </svg>
              </span>
              <div>
                <b style={{display: "block", fontSize: "18px", color: "#4a1660"}}>
                  {"Helpline and WhatsApp"}
                </b>
                <span style={{fontSize: "16px", lineHeight: "1.55", color: "#4a3a2c"}}>
                  {"1800 090 2345 (toll-free)"}
                </span>
              </div>
            </div>
            <div style={{display: "flex", gap: "14px"}}>
              <span style={{width: "44px", height: "44px", borderRadius: "12px", background: "#fff", display: "inline-flex", alignItems: "center", justifyContent: "center", flex: "none"}}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#5e2075" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v5l3 2" />
                </svg>
              </span>
              <div>
                <b style={{display: "block", fontSize: "18px", color: "#4a1660"}}>
                  {"Opening hours"}
                </b>
                <span style={{fontSize: "16px", lineHeight: "1.55", color: "#4a3a2c"}}>
                  {"Monday to Saturday, 9:00 AM to 6:00 PM"}
                  <br />
                  {"Closed on Sundays and public holidays"}
                </span>
              </div>
            </div>
          </div>
          <div style={{height: "300px", borderRadius: "22px", background: "#efdcbc", color: "#7a5426", display: "flex", flexDirection: "column", gap: "8px", alignItems: "center", justifyContent: "center", fontSize: "16px", fontWeight: "500"}}>
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#5e2075" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7z" />
              <circle cx="12" cy="9" r="2.5" />
            </svg>
            {"Google Map: XYZ Colony, Hyderabad"}
            <a href="#" style={{fontSize: "14px", fontWeight: "600", color: "#5e2075"}}>
              {"Get directions"}
            </a>
          </div>
          <div style={{background: "#fff2ed", border: "1.5px solid #f6c9b8", borderRadius: "18px", padding: "18px 20px", display: "flex", gap: "12px", alignItems: "flex-start"}}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#a3321a" strokeWidth="2" strokeLinecap="round" aria-hidden="true" style={{flex: "none", marginTop: "2px"}}>
              <path d="M12 3l10 18H2z" />
              <path d="M12 10v5M12 18v.5" />
            </svg>
            <p style={{fontSize: "14px", lineHeight: "1.55", color: "#7a2a17"}}>
              <b>
                {"Medical emergency?"}
              </b>
              {" Do not wait for a reply. Go to the nearest hospital emergency department straight away."}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
