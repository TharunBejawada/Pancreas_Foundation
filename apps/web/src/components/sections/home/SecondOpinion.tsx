import Link from "next/link";

export default function SecondOpinion() {
  return (
    <section id="second-opinion" className="band" style={{background: "#17523a", color: "#fff"}}>
      <div className="wrap" style={{display: "flex", flexWrap: "wrap", gap: "40px", alignItems: "center"}}>
        <div style={{flex: "1 1 440px", minWidth: "0", display: "flex", flexDirection: "column", gap: "18px", alignItems: "flex-start"}}>
          <h2 className="ul" style={{color: "#fff", fontSize: "36px"}}>
            {"Get a second opinion"}
          </h2>
          <p style={{fontSize: "17px", lineHeight: "1.65", color: "#e4efe8", maxWidth: "560px"}}>
            {"Facing a pancreatic diagnosis or told you need major surgery? A second opinion from a pancreatic specialist can confirm the diagnosis, explain every option, and help you decide with confidence."}
          </p>
          <div style={{display: "flex", gap: "16px", flexWrap: "wrap"}}>
            <Link className="btn" href="/second-opinion" style={{background: "#f28c1b", color: "#1f1300"}}>
              {"Request a second opinion"}
            </Link>
            <Link className="btn" href="/support" style={{border: "1.5px solid #fff", color: "#fff"}}>
              {"Ask on WhatsApp"}
            </Link>
          </div>
        </div>
        <div style={{flex: "1 1 400px", minWidth: "0", display: "flex", flexDirection: "column", gap: "22px", background: "rgba(255,255,255,.07)", borderRadius: "20px", padding: "28px"}}>
          <div style={{display: "flex", gap: "14px", alignItems: "flex-start"}}>
            <span style={{width: "30px", height: "30px", borderRadius: "50%", background: "#f28c1b", color: "#1f1300", display: "inline-flex", alignItems: "center", justifyContent: "center", fontWeight: "700", fontSize: "14px", flex: "none"}}>
              {"1"}
            </span>
            <div>
              <b style={{display: "block", fontSize: "17px", fontWeight: "600", color: "#fff"}}>
                {"Share your reports"}
              </b>
              <span style={{fontSize: "15px", lineHeight: "1.55", color: "#cfe0d6"}}>
                {"Upload scans, biopsy and blood reports, or send them on WhatsApp."}
              </span>
            </div>
          </div>
          <div style={{display: "flex", gap: "14px", alignItems: "flex-start"}}>
            <span style={{width: "30px", height: "30px", borderRadius: "50%", background: "#f28c1b", color: "#1f1300", display: "inline-flex", alignItems: "center", justifyContent: "center", fontWeight: "700", fontSize: "14px", flex: "none"}}>
              {"2"}
            </span>
            <div>
              <b style={{display: "block", fontSize: "17px", fontWeight: "600", color: "#fff"}}>
                {"Specialist review"}
              </b>
              <span style={{fontSize: "15px", lineHeight: "1.55", color: "#cfe0d6"}}>
                {"A pancreatic specialist from our panel studies your case in detail."}
              </span>
            </div>
          </div>
          <div style={{display: "flex", gap: "14px", alignItems: "flex-start"}}>
            <span style={{width: "30px", height: "30px", borderRadius: "50%", background: "#f28c1b", color: "#1f1300", display: "inline-flex", alignItems: "center", justifyContent: "center", fontWeight: "700", fontSize: "14px", flex: "none"}}>
              {"3"}
            </span>
            <div>
              <b style={{display: "block", fontSize: "17px", fontWeight: "600", color: "#fff"}}>
                {"Get your opinion"}
              </b>
              <span style={{fontSize: "15px", lineHeight: "1.55", color: "#cfe0d6"}}>
                {"Receive a written opinion and talk it through online or in person."}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
