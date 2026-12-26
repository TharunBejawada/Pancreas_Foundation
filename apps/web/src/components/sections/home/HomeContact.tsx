export default function HomeContact() {
  return (
    <section id="contact" className="band" style={{background: "#f6ead7"}}>
      <div className="wrap" style={{display: "flex", flexWrap: "wrap", gap: "36px"}}>
        <div style={{flex: "1 1 320px", minWidth: "0", display: "flex", flexDirection: "column", gap: "12px"}}>
          <h2 className="ul" style={{color: "#123d2b", fontSize: "40px"}}>
            {"Contact the foundation"}
          </h2>
          <p>
            <b>
              {"Address"}
            </b>
            <br />
            <span style={{color: "#4a5a52"}}>
              {"Plot No. XX, ABC Road, XYZ Colony, Hyderabad, Telangana 500XXX"}
            </span>
          </p>
          <p>
            <b>
              {"Helpline and WhatsApp"}
            </b>
            <br />
            <span style={{color: "#4a5a52"}}>
              {"Toll-free 1800 090 2345 (calls and WhatsApp)"}
            </span>
          </p>
          <p>
            <b>
              {"Hours"}
            </b>
            <br />
            <span style={{color: "#4a5a52"}}>
              {"Monday to Saturday, 9:00 AM to 6:00 PM"}
            </span>
          </p>
        </div>
        <div style={{flex: "1.3 1 400px", minWidth: "0", height: "300px", borderRadius: "20px", background: "#efdcbc", color: "#7a5426", display: "flex", flexDirection: "column", gap: "8px", alignItems: "center", justifyContent: "center", fontSize: "15px", fontWeight: "500"}}>
          <svg width="40" height="40" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7z" fill="#5e2075" />
            <circle cx="12" cy="9" r="2.6" fill="#fff" />
          </svg>
          {"Map: XYZ Colony, Hyderabad"}
        </div>
      </div>
    </section>
  );
}
