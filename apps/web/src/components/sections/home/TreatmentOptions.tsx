import Link from "next/link";

export default function TreatmentOptions() {
  return (
    <section className="band">
      <div className="wrap">
        <h2 className="ul" style={{color: "#123d2b", fontSize: "40px", marginBottom: "10px"}}>
          {"Treatment options explained"}
        </h2>
        <p className="lede" style={{width: "100%", maxWidth: "1101px"}}>
          {"Plain-language guides to modern pancreatic treatment, reviewed by specialists."}
        </p>
        <div className="grid" style={{gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,280px),1fr))", gap: "28px", marginTop: "24px"}}>
          <div style={{borderTop: "6px solid #7f2a8a", paddingTop: "22px"}}>
            <div style={{width: "100%", aspectRatio: "4 / 3", borderRadius: "16px", overflow: "hidden", marginBottom: "18px", background: "#fff6f2"}}>
              <img src="/images/laparoscopy.png" alt="Laparoscopic surgery ports on the abdomen, with an inset drawing of a pancreatic pseudocyst" style={{width: "100%", height: "100%", objectFit: "contain", display: "block"}} />
            </div>
            <h3 style={{fontSize: "22px", marginBottom: "10px"}}>
              {"Robotic pancreatic surgery"}
            </h3>
            <p style={{color: "#4a5a52", lineHeight: "1.55", marginBottom: "10px"}}>
              {"Surgery through small cuts using a robotic system that gives the surgeon a magnified 3D view and precise instruments. Used for cancerous and non-cancerous conditions."}
            </p>
            <Link href="/treatments" style={{fontWeight: "600", color: "#7f2a8a"}}>
              {"Read the guide"}
            </Link>
          </div>
          <div style={{borderTop: "6px solid #7f2a8a", paddingTop: "22px"}}>
            <div style={{width: "100%", aspectRatio: "4 / 3", borderRadius: "16px", overflow: "hidden", marginBottom: "18px", background: "#fff6f2"}}>
              <img src="/images/laparoscopy.png" alt="Laparoscopic surgery ports on the abdomen, with an inset drawing of a pancreatic pseudocyst" style={{width: "100%", height: "100%", objectFit: "contain", display: "block"}} />
            </div>
            <h3 style={{fontSize: "22px", marginBottom: "10px"}}>
              {"Advanced laparoscopic surgery"}
            </h3>
            <p style={{color: "#4a5a52", lineHeight: "1.55", marginBottom: "10px"}}>
              {"Keyhole surgery with a camera and slim instruments. Smaller wounds can mean less pain and a shorter hospital stay for suitable patients."}
            </p>
            <Link href="/treatments" style={{fontWeight: "600", color: "#7f2a8a"}}>
              {"Read the guide"}
            </Link>
          </div>
          <div style={{borderTop: "6px solid #17523a", paddingTop: "22px"}}>
            <div style={{width: "100%", aspectRatio: "4 / 3", borderRadius: "16px", overflow: "hidden", marginBottom: "18px", background: "#fff6f2"}}>
              <img src="/images/laparoscopy.png" alt="Laparoscopic surgery ports on the abdomen, with an inset drawing of a pancreatic pseudocyst" style={{width: "100%", height: "100%", objectFit: "contain", display: "block"}} />
            </div>
            <h3 style={{fontSize: "22px", marginBottom: "10px"}}>
              {"Pancreas transplantation"}
            </h3>
            <p style={{color: "#4a5a52", lineHeight: "1.55", marginBottom: "10px"}}>
              {"A donor pancreas replaces one that no longer works, most often for people with severe diabetes. Covers eligibility, the process and life after."}
            </p>
            <Link href="/treatments" style={{fontWeight: "600", color: "#7f2a8a"}}>
              {"Read the guide"}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
