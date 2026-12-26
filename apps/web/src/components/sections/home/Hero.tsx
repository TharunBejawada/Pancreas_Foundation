import Link from "next/link";

export default function Hero() {
  return (
    <section style={{background: "#123d2b", color: "#fff", padding: "56px 0"}}>
      <div className="wrap" style={{display: "flex", flexWrap: "wrap", gap: "40px", alignItems: "center"}}>
        <div style={{flex: "1 1 440px", minWidth: "0", display: "flex", flexDirection: "column", gap: "24px"}}>
          <h1 style={{fontSize: "40px", lineHeight: "1.35", color: "#f1e9db"}}>
            {"Understanding and treating pancreatic diseases, with you at every step"}
          </h1>
          <p style={{color: "#fff", fontSize: "17px", lineHeight: "1.65", maxWidth: "560px"}}>
            {"India's trusted knowledge and support platform for pancreatic diseases, from early signs to treatment options and life after treatment."}
          </p>
          <div style={{display: "flex", gap: "24px", flexWrap: "wrap"}}>
            <Link className="btn" href="/conditions" style={{background: "#f1e9db", color: "#123d2b"}}>
              {"Learn about your condition"}
            </Link>
            <Link className="btn" href="/support" style={{border: "1.5px solid #fff", color: "#fff"}}>
              {"Join the community"}
            </Link>
          </div>
        </div>
        <div style={{flex: "1 1 440px", minWidth: "0"}}>
          <img src="/images/hero-pancreas.png" alt="Illustration of the pancreas with the duodenum, bile duct and blood vessels" style={{width: "100%", height: "auto", display: "block"}} />
        </div>
      </div>
    </section>
  );
}
