import Link from "next/link";

export default function Founder() {
  return (
    <section id="founder" className="band" style={{background: "#f6ead7"}}>
      <div className="wrap" style={{display: "flex", flexWrap: "wrap", gap: "56px", alignItems: "center"}}>
        <div style={{flex: "0 1 420px", minWidth: "0", position: "relative", margin: "0 18px 18px 0"}}>
          <div style={{position: "absolute", inset: "18px -18px -18px 18px", borderRadius: "28px", background: "linear-gradient(140deg,#4a1660,#5e2075)"}} />
          <div style={{position: "relative", width: "100%", aspectRatio: "4 / 5", borderRadius: "28px", background: "linear-gradient(160deg,#fbf3e6,#efdcbc)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden"}}>
            <svg width="120" height="120" viewBox="0 0 70 70" aria-hidden="true">
              <circle cx="35" cy="26" r="13" fill="#7a5426" opacity=".35" />
              <path d="M12 62c3-14 13-20 23-20s20 6 23 20z" fill="#7a5426" opacity=".35" />
            </svg>
          </div>
        </div>
        <div style={{flex: "1 1 480px", minWidth: "0", display: "flex", flexDirection: "column", gap: "16px"}}>
          <h2 className="ul" style={{color: "#4a1660", fontSize: "40px", marginBottom: "6px"}}>
            {"Meet our founder"}
          </h2>
          <h3 style={{fontSize: "30px", color: "#4a1660"}}>
            {"Dr. ABC"}
          </h3>
          <p style={{fontSize: "17px", fontWeight: "600", color: "#123d2b", marginTop: "-8px"}}>
            {"Founder and Chairman, Pancreas Foundation India"}
          </p>
          <div style={{display: "flex", flexWrap: "wrap", gap: "8px"}}>
            <span style={{padding: "8px 14px", borderRadius: "999px", background: "#fff", border: "1.5px solid #efdcbc", fontSize: "14px", fontWeight: "500", color: "#4a1660"}}>
              {"Surgical gastroenterologist"}
            </span>
            <span style={{padding: "8px 14px", borderRadius: "999px", background: "#fff", border: "1.5px solid #efdcbc", fontSize: "14px", fontWeight: "500", color: "#4a1660"}}>
              {"Pancreatic and robotic surgery"}
            </span>
            <span style={{padding: "8px 14px", borderRadius: "999px", background: "#fff", border: "1.5px solid #efdcbc", fontSize: "14px", fontWeight: "500", color: "#4a1660"}}>
              {"30 Years experience"}
            </span>
          </div>
          <div style={{display: "flex", gap: "14px", alignItems: "flex-start", background: "#fff", borderRadius: "18px", padding: "22px", borderLeft: "5px solid #5e2075"}}>
            <svg width="40" height="30" viewBox="0 0 34 26" aria-hidden="true">
              <path d="M0 26V15C0 6 5 1 13 0v5c-4 1-6 4-6 9h6v12zm20 0V15c0-9 5-14 13-15v5c-4 1-6 4-6 9h6v12z" fill="#9b30c0" opacity=".45" />
            </svg>
            <p style={{fontSize: "19px", lineHeight: "1.55", color: "#4a1660", fontWeight: "500"}}>
              {"Every week I met families who had lost months, and sometimes hope, simply because no one explained what was happening. This foundation is my promise that no patient will feel lost again."}
            </p>
          </div>
          <p style={{fontSize: "16px", lineHeight: "1.7", color: "#4a3a2c"}}>
            {"Dr. ABC has spent many years treating people with diseases of the pancreas, from pancreatitis to complex cancers. Alongside surgery, Dr. ABC saw how much patients needed clear information, emotional support and help with the cost of care."}
          </p>
          <p style={{fontSize: "16px", lineHeight: "1.7", color: "#4a3a2c"}}>
            {"That experience led to Pancreas Foundation India: a place where specialists, patients and volunteers work together to support, educate, care for and train. Dr. ABC continues to lead the foundation's medical programmes and its training work for young doctors."}
          </p>
          <Link href="/#contact" style={{alignSelf: "flex-start", display: "flex", alignItems: "center", gap: "10px", fontWeight: "600", color: "#5e2075", textDecoration: "none", marginTop: "4px"}}>
            <span style={{width: "34px", height: "34px", borderRadius: "50%", background: "#5e2075", display: "inline-flex", alignItems: "center", justifyContent: "center"}}>
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="#fff" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            {"Write to the founder"}
          </Link>
        </div>
      </div>
    </section>
  );
}
