export default function Events() {
  return (
    <section id="events" className="band">
      <div className="wrap">
        <h2 className="ul" style={{color: "#123d2b", fontSize: "40px", marginBottom: "24px"}}>
          {"Awareness and events"}
        </h2>
        <div style={{display: "flex", flexWrap: "wrap", gap: "24px", alignItems: "center", border: "2px solid #efdcbc", background: "#fffaf2", borderRadius: "22px", padding: "24px"}}>
          <div style={{background: "#5e2075", color: "#fff", borderRadius: "14px", padding: "12px 18px", textAlign: "center", fontWeight: "800", lineHeight: "1.1"}}>
            {"Nov"}
            <span style={{display: "block", fontSize: "32px"}}>
              {"1–30"}
            </span>
          </div>
          <div style={{flex: "1 1 320px", minWidth: "0"}}>
            <span className="tag">
              {"Campaign"}
            </span>
            <h3 style={{margin: "8px 0 4px", fontSize: "22px"}}>
              {"Pancreatic Cancer Awareness Month"}
            </h3>
            <p style={{color: "#4a5a52", lineHeight: "1.55"}}>
              {"Talks in schools and workplaces, free posters to download and share, and a public expert Q&A."}
            </p>
          </div>
          <a className="btn" href="#" style={{background: "#7f2a8a", color: "#fff"}}>
            {"Register"}
          </a>
        </div>
      </div>
    </section>
  );
}
