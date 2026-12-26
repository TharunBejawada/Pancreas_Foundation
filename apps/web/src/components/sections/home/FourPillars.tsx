export default function FourPillars() {
  return (
    <section className="band" style={{background: "linear-gradient(135deg,#4a1660 0%,#5e2075 60%,#7f2a8a 100%)", color: "#fff"}}>
      <div className="wrap">
        <h2 className="ul ul-s" style={{color: "#fff", fontSize: "40px", marginBottom: "10px"}}>
          {"How we help: four pillars"}
        </h2>
        <p className="lede" style={{color: "#ead7f0"}}>
          {"Everything the foundation does rests on Support, Educate, Care and Training."}
        </p>
        <div className="grid" style={{gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,230px),1fr))", gap: "16px", marginTop: "24px"}}>
          <div style={{borderRadius: "20px", padding: "24px", background: "rgba(255,255,255,.09)", border: "1px solid rgba(243,229,204,.18)"}}>
            <span style={{display: "block", fontSize: "56px", fontWeight: "800", lineHeight: "1", marginBottom: "10px", color: "#f3e5cc"}}>
              {"S"}
            </span>
            <h3 style={{fontSize: "22px", marginBottom: "8px"}}>
              {"Support"}
            </h3>
            <p style={{color: "#ead7f0", fontSize: "15px", lineHeight: "1.5"}}>
              {"Counselling, group discussions and guidance to the right specialist, plus help with medicines and costs."}
            </p>
          </div>
          <div style={{borderRadius: "20px", padding: "24px", background: "rgba(255,255,255,.09)", border: "1px solid rgba(243,229,204,.18)"}}>
            <span style={{display: "block", fontSize: "56px", fontWeight: "800", lineHeight: "1", marginBottom: "10px", color: "#e6b3ee"}}>
              {"E"}
            </span>
            <h3 style={{fontSize: "22px", marginBottom: "8px"}}>
              {"Educate"}
            </h3>
            <p style={{color: "#ead7f0", fontSize: "15px", lineHeight: "1.5"}}>
              {"Clear information on symptoms, medicines, diet and the treatment choices available."}
            </p>
          </div>
          <div style={{borderRadius: "20px", padding: "24px", background: "rgba(255,255,255,.09)", border: "1px solid rgba(243,229,204,.18)"}}>
            <span style={{display: "block", fontSize: "56px", fontWeight: "800", lineHeight: "1", marginBottom: "10px", color: "#5fd394"}}>
              {"C"}
            </span>
            <h3 style={{fontSize: "22px", marginBottom: "8px"}}>
              {"Care"}
            </h3>
            <p style={{color: "#ead7f0", fontSize: "15px", lineHeight: "1.5"}}>
              {"Helping patients reach the best medical and surgical care at an affordable cost."}
            </p>
          </div>
          <div style={{borderRadius: "20px", padding: "24px", background: "rgba(255,255,255,.09)", border: "1px solid rgba(243,229,204,.18)"}}>
            <span style={{display: "block", fontSize: "56px", fontWeight: "800", lineHeight: "1", marginBottom: "10px", color: "#f28c1b"}}>
              {"T"}
            </span>
            <h3 style={{fontSize: "22px", marginBottom: "8px"}}>
              {"Training"}
            </h3>
            <p style={{color: "#ead7f0", fontSize: "15px", lineHeight: "1.5"}}>
              {"Training doctors, nurses and paramedical staff in pancreatic care."}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
