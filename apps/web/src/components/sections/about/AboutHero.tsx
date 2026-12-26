import Link from "next/link";

export default function AboutHero() {
  return (
    <section style={{background: "#123d2b", color: "#fff", padding: "56px 0 64px"}}>
      <div className="wrap" style={{display: "flex", flexWrap: "wrap", gap: "40px", alignItems: "center"}}>
        <div style={{flex: "1 1 520px", minWidth: "0", display: "flex", flexDirection: "column", gap: "18px", alignItems: "flex-start"}}>
          <p style={{fontSize: "14px", color: "#cfe0d6"}}>
            {"Home › About us"}
          </p>
          <h1 style={{fontSize: "40px", lineHeight: "1.35", color: "#f3e5cc"}}>
            {"No one should face pancreatic disease alone"}
          </h1>
          <p style={{fontSize: "18px", lineHeight: "1.6", maxWidth: "620px", color: "rgba(255,255,255,.9)"}}>
            {"Pancreas Foundation India is a non-profit organisation based in Hyderabad. We bring patients, families, doctors and volunteers together so that every person with a pancreatic condition gets clear information, the right specialist and steady support."}
          </p>
          <div style={{display: "flex", gap: "16px", flexWrap: "wrap"}}>
            <Link className="btn" href="/support" style={{background: "#f3e5cc", color: "#123d2b"}}>
              {"Join the support group"}
            </Link>
            <Link className="btn" href="/volunteer" style={{border: "1.5px solid #fff", color: "#fff"}}>
              {"Become a volunteer"}
            </Link>
          </div>
        </div>
        <div style={{flex: "1 1 360px", minWidth: "0", background: "linear-gradient(140deg,#4a1660,#5e2075)", borderRadius: "24px", padding: "32px", display: "flex", flexDirection: "column", gap: "14px", boxShadow: "0 18px 40px rgba(0,0,0,.25)"}}>
          <svg width="40" height="30" viewBox="0 0 34 26" aria-hidden="true">
            <path d="M0 26V15C0 6 5 1 13 0v5c-4 1-6 4-6 9h6v12zm20 0V15c0-9 5-14 13-15v5c-4 1-6 4-6 9h6v12z" fill="#f3e5cc" opacity=".6" />
          </svg>
          <p style={{fontSize: "21px", lineHeight: "1.5", fontWeight: "500"}}>
            {"Support. Educate. Care. Train. Four simple promises we make to every patient and family who reaches out to us."}
          </p>
          <span style={{fontSize: "14px", color: "#e8c99a", fontWeight: "600"}}>
            {"Our motto"}
          </span>
        </div>
      </div>
    </section>
  );
}
