export default function OurStory() {
  return (
    <section className="band" style={{background: "#fff"}}>
      <div className="wrap" style={{display: "flex", flexWrap: "wrap", gap: "48px", alignItems: "flex-start"}}>
        <div style={{flex: "1 1 440px", minWidth: "0", display: "flex", flexDirection: "column", gap: "16px"}}>
          <h2 className="ul" style={{color: "#4a1660", fontSize: "40px"}}>
            {"Our story"}
          </h2>
          <p style={{fontSize: "17px", lineHeight: "1.7", color: "#4a3a2c"}}>
            {"Diseases of the pancreas are often found late. Symptoms like stomach pain, weight loss or indigestion are easy to dismiss, and many families spend months moving between clinics before they meet the right specialist."}
          </p>
          <p style={{fontSize: "17px", lineHeight: "1.7", color: "#4a3a2c"}}>
            {"Pancreas Foundation India was started in Hyderabad by pancreatic specialists, patients and their families who had lived this journey. We wanted one trusted place where people could understand their condition in their own language, find expert care they can afford, and talk to others who have been through it."}
          </p>
        </div>
        <div style={{flex: "1 1 380px", minWidth: "0", display: "grid", gap: "16px"}}>
          <div style={{background: "#fbf3e6", borderRadius: "18px", padding: "28px", display: "flex", gap: "24px", alignItems: "center", borderLeft: "5px solid #5e2075"}}>
            <span style={{flex: "none"}}>
              <svg width="92" height="92" viewBox="0 0 92 92" aria-hidden="true">
                <circle cx="46" cy="46" r="44" fill="#f6ecf7" />
                <circle cx="42" cy="50" r="26" fill="#fff" stroke="#5e2075" strokeWidth="4" />
                <circle cx="42" cy="50" r="16" fill="none" stroke="#9b30c0" strokeWidth="4" />
                <circle cx="42" cy="50" r="6" fill="#5e2075" />
                <path d="M42 50L72 20" stroke="#f28c1b" strokeWidth="4" strokeLinecap="round" />
                <path d="M64 18l10-2-2 10z" fill="#f28c1b" stroke="#f28c1b" strokeWidth="3" strokeLinejoin="round" />
                <path d="M58 30l6 6" stroke="#f28c1b" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </span>
            <div style={{flex: "1", minWidth: "0"}}>
              <h3 style={{fontSize: "26px", color: "#4a1660"}}>
                {"Our mission"}
              </h3>
              <p style={{marginTop: "10px", fontSize: "18px", lineHeight: "1.55", color: "#123d2b"}}>
                {"To support, educate, care for and train, so that every person with pancreatic disease in India gets the right information and the right care at the right time."}
              </p>
            </div>
          </div>
          <div style={{background: "#fbf3e6", borderRadius: "18px", padding: "28px", display: "flex", gap: "24px", alignItems: "center", borderLeft: "5px solid #f28c1b"}}>
            <span style={{flex: "none"}}>
              <svg width="92" height="92" viewBox="0 0 92 92" aria-hidden="true">
                <circle cx="46" cy="46" r="44" fill="#fff1e0" />
                <path d="M30 34a16 16 0 0 1 32 0" fill="#f28c1b" opacity=".9" />
                <path d="M46 12v6M28 18l4 4M64 18l-4 4" stroke="#f28c1b" strokeWidth="3.5" strokeLinecap="round" />
                <path d="M14 56c8-12 19-18 32-18s24 6 32 18c-8 12-19 18-32 18S22 68 14 56z" fill="#fff" stroke="#5e2075" strokeWidth="4" strokeLinejoin="round" />
                <circle cx="46" cy="56" r="10" fill="#5e2075" />
                <circle cx="49" cy="53" r="3.5" fill="#fff" />
              </svg>
            </span>
            <div style={{flex: "1", minWidth: "0"}}>
              <h3 style={{fontSize: "26px", color: "#a85a00"}}>
                {"Our vision"}
              </h3>
              <p style={{marginTop: "10px", fontSize: "18px", lineHeight: "1.55", color: "#123d2b"}}>
                {"To become India's leading knowledge and support platform for pancreatic diseases, connecting patients, families, doctors and volunteers."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
