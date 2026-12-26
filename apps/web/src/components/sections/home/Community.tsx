import Link from "next/link";

export default function Community() {
  return (
    <section className="band" style={{background: "#f6ead7"}}>
      <div className="wrap">
        <h2 className="ul" style={{color: "#4a1660", fontSize: "40px", marginBottom: "24px"}}>
          {"Join the community"}
        </h2>
        <div className="grid" style={{gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,320px),1fr))"}}>
          <div style={{background: "#17523a", color: "#fff", borderRadius: "22px", padding: "30px", display: "flex", flexDirection: "column", gap: "14px", alignItems: "flex-start"}}>
            <h3 style={{fontSize: "26px"}}>
              {"Join the Support Group"}
            </h3>
            <p style={{lineHeight: "1.55", color: "rgba(255,255,255,.9)"}}>
              {"For patients, caregivers and survivors. A WhatsApp group, monthly meet-ups and expert Q&A sessions, in English, Telugu and Hindi."}
            </p>
            <Link className="btn" href="/support" style={{background: "#fff", color: "#123d2b"}}>
              {"Join on WhatsApp"}
            </Link>
          </div>
          <div style={{background: "#5e2075", color: "#fff", borderRadius: "22px", padding: "30px", display: "flex", flexDirection: "column", gap: "14px", alignItems: "flex-start"}}>
            <h3 style={{fontSize: "26px"}}>
              {"Become a Volunteer"}
            </h3>
            <p style={{lineHeight: "1.55", color: "rgba(255,255,255,.9)"}}>
              {"Help at awareness events, be a patient buddy, translate guides or support our social media. Tell us your area, languages and availability."}
            </p>
            <Link className="btn" href="/volunteer" style={{background: "#fff", color: "#123d2b"}}>
              {"Register as a volunteer"}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
