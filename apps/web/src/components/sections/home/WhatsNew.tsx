import NewsletterForm from "@/components/forms/NewsletterForm";

export default function WhatsNew() {
  return (
    <section id="whats-new" className="band" style={{background: "#fff6f2"}}>
      <div className="wrap">
        <div style={{display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "16px", flexWrap: "wrap"}}>
          <div style={{display: "flex", flexDirection: "column", gap: "14px"}}>
            <span style={{alignSelf: "flex-start", fontSize: "13px", fontWeight: "600", padding: "4px 12px", borderRadius: "999px", background: "#f28c1b", color: "#1f1300"}}>
              {"Updated monthly"}
            </span>
            <h2 className="ul" style={{fontSize: "36px", color: "#123d2b"}}>
              {"What's new in pancreatic care"}
            </h2>
            <p className="lede" style={{maxWidth: "760px"}}>
              {"The latest advances in diagnosis and treatment of pancreatic diseases worldwide, explained simply by our specialists."}
            </p>
          </div>
          <a className="btn" href="#" style={{border: "1.5px solid #7f2a8a", color: "#7f2a8a"}}>
            {"View all updates"}
          </a>
        </div>
        <div className="grid" style={{gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,300px),1fr))", gap: "24px", marginTop: "32px"}}>
          <article className="card" style={{padding: "24px", display: "flex", flexDirection: "column", gap: "10px", background: "#fff", borderTop: "4px solid #9b30c0"}}>
            <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px"}}>
              <span style={{fontSize: "12px", fontWeight: "600", padding: "3px 10px", borderRadius: "999px", background: "#f6ecf7", color: "#7f2a8a"}}>
                {"Research"}
              </span>
              <span style={{fontSize: "13px", color: "#4a5a52"}}>
                {"December 2026"}
              </span>
            </div>
            <h3 style={{fontSize: "18px", lineHeight: "1.35", color: "#4a1660"}}>
              {"Blood tests that may spot pancreatic cancer earlier"}
            </h3>
            <p style={{fontSize: "14px", lineHeight: "1.6", color: "#4a5a52"}}>
              {"Researchers are testing blood markers that could flag pancreatic cancer before symptoms appear. Still in trials, but a hopeful step towards earlier diagnosis."}
            </p>
            <span style={{fontSize: "13px", color: "#4a5a52"}}>
              {"Reviewed by Dr. PQR · Source: international cancer research journals"}
            </span>
            <a href="#" style={{fontWeight: "600", color: "#7f2a8a", fontSize: "15px", marginTop: "auto"}}>
              {"Read the update"}
            </a>
          </article>
          <article className="card" style={{padding: "24px", display: "flex", flexDirection: "column", gap: "10px", background: "#fff", borderTop: "4px solid #9b30c0"}}>
            <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px"}}>
              <span style={{fontSize: "12px", fontWeight: "600", padding: "3px 10px", borderRadius: "999px", background: "#e6f2ec", color: "#17523a"}}>
                {"Guidelines"}
              </span>
              <span style={{fontSize: "13px", color: "#4a5a52"}}>
                {"November 2026"}
              </span>
            </div>
            <h3 style={{fontSize: "18px", lineHeight: "1.35", color: "#4a1660"}}>
              {"Eating early helps recovery from acute pancreatitis"}
            </h3>
            <p style={{fontSize: "14px", lineHeight: "1.6", color: "#4a5a52"}}>
              {"Current guidance favours starting food by mouth soon after the pain settles, rather than long fasting. Your doctor will advise what suits you."}
            </p>
            <span style={{fontSize: "13px", color: "#4a5a52"}}>
              {"Reviewed by Dr. XYZ · Source: international pancreatology guidelines"}
            </span>
            <a href="#" style={{fontWeight: "600", color: "#7f2a8a", fontSize: "15px", marginTop: "auto"}}>
              {"Read the update"}
            </a>
          </article>
          <article className="card" style={{padding: "24px", display: "flex", flexDirection: "column", gap: "10px", background: "#fff", borderTop: "4px solid #9b30c0"}}>
            <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px"}}>
              <span style={{fontSize: "12px", fontWeight: "600", padding: "3px 10px", borderRadius: "999px", background: "#fff1e0", color: "#a85a00"}}>
                {"Technology"}
              </span>
              <span style={{fontSize: "13px", color: "#4a5a52"}}>
                {"November 2026"}
              </span>
            </div>
            <h3 style={{fontSize: "18px", lineHeight: "1.35", color: "#4a1660"}}>
              {"Fluid collections drained without open surgery"}
            </h3>
            <p style={{fontSize: "14px", lineHeight: "1.6", color: "#4a5a52"}}>
              {"Many pancreatic fluid collections can now be drained through an endoscope, often with a shorter hospital stay. Available at specialist centres in India."}
            </p>
            <span style={{fontSize: "13px", color: "#4a5a52"}}>
              {"Reviewed by Dr. ABC · Source: gastroenterology society updates"}
            </span>
            <a href="#" style={{fontWeight: "600", color: "#7f2a8a", fontSize: "15px", marginTop: "auto"}}>
              {"Read the update"}
            </a>
          </article>
        </div>
        <div style={{display: "flex", flexWrap: "wrap", gap: "16px", alignItems: "center", justifyContent: "space-between", background: "linear-gradient(120deg,#4a1660,#5e2075)", color: "#fff", borderRadius: "18px", padding: "22px 26px", marginTop: "32px"}}>
          <div>
            <b style={{fontSize: "18px", fontWeight: "600"}}>
              {"Get the monthly update in your inbox"}
            </b>
            <p style={{fontSize: "14px", color: "#ead7f0", marginTop: "4px"}}>
              {"One short email a month for patients, families and doctors."}
            </p>
          </div>
          <NewsletterForm />
        </div>
      </div>
    </section>
  );
}
