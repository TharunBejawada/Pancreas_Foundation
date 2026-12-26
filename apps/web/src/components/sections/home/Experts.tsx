export default function Experts() {
  return (
    <section id="experts" className="band" style={{background: "#123d2b", color: "#fff"}}>
      <div className="wrap">
        <h2 className="ul ul-s" style={{color: "#fff", fontSize: "40px", marginBottom: "10px"}}>
          {"Meet our experts"}
        </h2>
        <p className="lede" style={{color: "#cfe0d6"}}>
          {"Every page on this site is written or reviewed by a named specialist. "}
          <span style={{fontSize: "13px", opacity: ".75"}}>
            {"(Sample profiles for the design preview.)"}
          </span>
        </p>
        <div className="grid" style={{gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,220px),1fr))", marginTop: "24px"}}>
          <div style={{background: "rgba(255,255,255,.07)", borderRadius: "18px", padding: "20px"}}>
            <div style={{width: "100%", aspectRatio: "1 / 1", borderRadius: "14px", background: "linear-gradient(160deg,#1f5a42,#2a4a5e)", marginBottom: "14px", color: "#cfe0d6", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "14px"}}>
              <svg width="70" height="70" viewBox="0 0 70 70" aria-hidden="true">
                <circle cx="35" cy="26" r="13" fill="#f3e5cc" opacity=".55" />
                <path d="M12 62c3-14 13-20 23-20s20 6 23 20z" fill="#f3e5cc" opacity=".55" />
              </svg>
            </div>
            <b style={{display: "block", fontSize: "18px"}}>
              {"Dr. ABC"}
            </b>
            <span style={{display: "block", color: "#cfe0d6", fontSize: "14px", lineHeight: "1.5", margin: "4px 0 12px"}}>
              {"MS, MCh (Surgical Gastroenterology)"}
              <br />
              {"Pancreatic and robotic surgery"}
            </span>
            <a href="#" style={{fontWeight: "600", color: "#f3e5cc"}}>
              {"View profile"}
            </a>
          </div>
          <div style={{background: "rgba(255,255,255,.07)", borderRadius: "18px", padding: "20px"}}>
            <div style={{width: "100%", aspectRatio: "1 / 1", borderRadius: "14px", background: "linear-gradient(160deg,#1f5a42,#2a4a5e)", marginBottom: "14px", color: "#cfe0d6", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "14px"}}>
              <svg width="70" height="70" viewBox="0 0 70 70" aria-hidden="true">
                <circle cx="35" cy="26" r="13" fill="#f3e5cc" opacity=".55" />
                <path d="M12 62c3-14 13-20 23-20s20 6 23 20z" fill="#f3e5cc" opacity=".55" />
              </svg>
            </div>
            <b style={{display: "block", fontSize: "18px"}}>
              {"Dr. XYZ"}
            </b>
            <span style={{display: "block", color: "#cfe0d6", fontSize: "14px", lineHeight: "1.5", margin: "4px 0 12px"}}>
              {"MD, DM (Gastroenterology)"}
              <br />
              {"Therapeutic endoscopy"}
            </span>
            <a href="#" style={{fontWeight: "600", color: "#f3e5cc"}}>
              {"View profile"}
            </a>
          </div>
          <div style={{background: "rgba(255,255,255,.07)", borderRadius: "18px", padding: "20px"}}>
            <div style={{width: "100%", aspectRatio: "1 / 1", borderRadius: "14px", background: "linear-gradient(160deg,#1f5a42,#2a4a5e)", marginBottom: "14px", color: "#cfe0d6", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "14px"}}>
              <svg width="70" height="70" viewBox="0 0 70 70" aria-hidden="true">
                <circle cx="35" cy="26" r="13" fill="#f3e5cc" opacity=".55" />
                <path d="M12 62c3-14 13-20 23-20s20 6 23 20z" fill="#f3e5cc" opacity=".55" />
              </svg>
            </div>
            <b style={{display: "block", fontSize: "18px"}}>
              {"Dr. PQR"}
            </b>
            <span style={{display: "block", color: "#cfe0d6", fontSize: "14px", lineHeight: "1.5", margin: "4px 0 12px"}}>
              {"MD, DM (Medical Oncology)"}
              <br />
              {"Pancreatic cancer care"}
            </span>
            <a href="#" style={{fontWeight: "600", color: "#f3e5cc"}}>
              {"View profile"}
            </a>
          </div>
          <div style={{background: "rgba(255,255,255,.07)", borderRadius: "18px", padding: "20px"}}>
            <div style={{width: "100%", aspectRatio: "1 / 1", borderRadius: "14px", background: "linear-gradient(160deg,#1f5a42,#2a4a5e)", marginBottom: "14px", color: "#cfe0d6", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "14px"}}>
              <svg width="70" height="70" viewBox="0 0 70 70" aria-hidden="true">
                <circle cx="35" cy="26" r="13" fill="#f3e5cc" opacity=".55" />
                <path d="M12 62c3-14 13-20 23-20s20 6 23 20z" fill="#f3e5cc" opacity=".55" />
              </svg>
            </div>
            <b style={{display: "block", fontSize: "18px"}}>
              {"Dr. LMN"}
            </b>
            <span style={{display: "block", color: "#cfe0d6", fontSize: "14px", lineHeight: "1.5", margin: "4px 0 12px"}}>
              {"MSc, PhD (Clinical Nutrition)"}
              <br />
              {"Diet and pancreatic enzymes"}
            </span>
            <a href="#" style={{fontWeight: "600", color: "#f3e5cc"}}>
              {"View profile"}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
