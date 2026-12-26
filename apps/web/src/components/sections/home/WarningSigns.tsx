export default function WarningSigns() {
  return (
    <section id="signs" className="band" style={{background: "#fff2ed"}}>
      <div className="wrap">
        <h2 className="ul" style={{fontSize: "36px", color: "#123d2b"}}>
          {"Know the warning signs"}
        </h2>
        <p style={{fontSize: "19px", fontWeight: "500", marginTop: "18px"}}>
          {"Many pancreatic problems start quietly. These signs deserve attention."}
        </p>
        <div className="grid" style={{gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,320px),1fr))", gap: "24px 40px", marginTop: "36px"}}>
          <div className="card" style={{display: "flex", gap: "20px", alignItems: "center", padding: "16px 24px"}}>
            <img src="/images/sign-abdominal-pain.png" alt="" style={{width: "76px", height: "76px", flex: "none"}} />
            <div style={{display: "flex", flexDirection: "column", gap: "2px", minWidth: "0"}}>
              <span style={{fontSize: "17px", fontWeight: "500", lineHeight: "1.4"}}>
                {"Severe pain in the upper abdomen"}
              </span>
              <span style={{fontSize: "14px", color: "#4a5a52"}}>
                {"Constant, often worse after eating"}
              </span>
            </div>
          </div>
          <div className="card" style={{display: "flex", gap: "20px", alignItems: "center", padding: "16px 24px"}}>
            <img src="/images/sign-back-pain.png" alt="" style={{width: "76px", height: "76px", flex: "none"}} />
            <div style={{display: "flex", flexDirection: "column", gap: "2px", minWidth: "0"}}>
              <span style={{fontSize: "17px", fontWeight: "500", lineHeight: "1.4"}}>
                {"Pain that spreads to the back"}
              </span>
              <span style={{fontSize: "14px", color: "#4a5a52"}}>
                {"Eases a little when leaning forward"}
              </span>
            </div>
          </div>
          <div className="card" style={{display: "flex", gap: "20px", alignItems: "center", padding: "16px 24px"}}>
            <img src="/images/sign-weight-loss.png" alt="" style={{width: "76px", height: "76px", flex: "none"}} />
            <div style={{display: "flex", flexDirection: "column", gap: "2px", minWidth: "0"}}>
              <span style={{fontSize: "17px", fontWeight: "500", lineHeight: "1.4"}}>
                {"Unexplained weight loss"}
              </span>
              <span style={{fontSize: "14px", color: "#4a5a52"}}>
                {"Without trying, often with poor appetite"}
              </span>
            </div>
          </div>
          <div className="card" style={{display: "flex", gap: "20px", alignItems: "center", padding: "16px 24px"}}>
            <img src="/images/sign-jaundice.png" alt="" style={{width: "76px", height: "76px", flex: "none"}} />
            <div style={{display: "flex", flexDirection: "column", gap: "2px", minWidth: "0"}}>
              <span style={{fontSize: "17px", fontWeight: "500", lineHeight: "1.4"}}>
                {"Yellow eyes or skin (jaundice)"}
              </span>
              <span style={{fontSize: "14px", color: "#4a5a52"}}>
                {"Often with dark urine and itching"}
              </span>
            </div>
          </div>
          <div className="card" style={{display: "flex", gap: "20px", alignItems: "center", padding: "16px 24px"}}>
            <img src="/images/sign-nausea.png" alt="" style={{width: "76px", height: "76px", flex: "none"}} />
            <div style={{display: "flex", flexDirection: "column", gap: "2px", minWidth: "0"}}>
              <span style={{fontSize: "17px", fontWeight: "500", lineHeight: "1.4"}}>
                {"Nausea or repeated vomiting"}
              </span>
              <span style={{fontSize: "14px", color: "#4a5a52"}}>
                {"Especially with belly pain"}
              </span>
            </div>
          </div>
          <div className="card" style={{display: "flex", gap: "20px", alignItems: "center", padding: "16px 24px"}}>
            <img src="/images/sign-stools.png" alt="" style={{width: "76px", height: "76px", flex: "none"}} />
            <div style={{display: "flex", flexDirection: "column", gap: "2px", minWidth: "0"}}>
              <span style={{fontSize: "17px", fontWeight: "500", lineHeight: "1.4"}}>
                {"Oily, pale or foul-smelling stools"}
              </span>
              <span style={{fontSize: "14px", color: "#4a5a52"}}>
                {"Float or are hard to flush"}
              </span>
            </div>
          </div>
        </div>
        <p style={{marginTop: "24px", fontSize: "15px", color: "#4a5a52"}}>
          <b style={{color: "#123d2b"}}>
            {"Also watch for:"}
          </b>
          {" new diabetes after age 50, loss of appetite, itchy skin and dark urine."}
        </p>
        <div className="card" style={{display: "flex", flexWrap: "wrap", marginTop: "32px", overflow: "hidden"}}>
          <div style={{flex: "1 1 400px", minWidth: "0", padding: "24px 28px", display: "flex", flexDirection: "column", gap: "8px"}}>
            <h3 style={{fontSize: "19px", color: "#17523a"}}>
              {"See a doctor soon if"}
            </h3>
            <p style={{fontSize: "15px", lineHeight: "1.6", color: "#4a5a52"}}>
              {"Any sign lasts more than one or two weeks, keeps coming back, or appears with weight loss."}
            </p>
          </div>
          <div style={{flex: "1 1 400px", minWidth: "0", padding: "24px 28px", display: "flex", flexDirection: "column", gap: "8px", background: "#fff8f6", borderLeft: "4px solid #c2412d"}}>
            <h3 style={{fontSize: "19px", color: "#8a2416"}}>
              {"Go to emergency care now if"}
            </h3>
            <p style={{fontSize: "15px", lineHeight: "1.6", color: "#4a5a52"}}>
              {"Severe pain that won't settle, pain with vomiting or fever, or yellow eyes with dark urine."}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
