export default function Faq() {
  return (
    <section className="band">
      <div className="wrap">
        <h2 className="ul" style={{color: "#123d2b", fontSize: "40px", marginBottom: "10px"}}>
          {"Common questions"}
        </h2>
        <div style={{maxWidth: "860px"}}>
          <details style={{borderBottom: "1.5px solid #f0e2dc"}}>
            <summary style={{cursor: "pointer", padding: "18px 0", fontWeight: "600", fontSize: "18px"}}>
              {"What does the pancreas do?"}
            </summary>
            <p style={{color: "#4a5a52", paddingBottom: "16px", lineHeight: "1.55"}}>
              {"It makes enzymes that digest food and hormones such as insulin that control blood sugar. Problems with it can affect both digestion and diabetes."}
            </p>
          </details>
          <details style={{borderBottom: "1.5px solid #f0e2dc"}}>
            <summary style={{cursor: "pointer", padding: "18px 0", fontWeight: "600", fontSize: "18px"}}>
              {"Is pancreatitis only caused by alcohol?"}
            </summary>
            <p style={{color: "#4a5a52", paddingBottom: "16px", lineHeight: "1.55"}}>
              {"No. Gallstones are a leading cause of acute pancreatitis, and other causes include high blood fats, some medicines and genetic factors. Tropical pancreatitis, seen in South India, is not linked to alcohol."}
            </p>
          </details>
          <details style={{borderBottom: "1.5px solid #f0e2dc"}}>
            <summary style={{cursor: "pointer", padding: "18px 0", fontWeight: "600", fontSize: "18px"}}>
              {"Are pancreatic cysts always cancer?"}
            </summary>
            <p style={{color: "#4a5a52", paddingBottom: "16px", lineHeight: "1.55"}}>
              {"No. Many cysts are harmless and only need monitoring. Some types carry a risk of turning cancerous, so a specialist decides between watching and surgery."}
            </p>
          </details>
          <details style={{borderBottom: "1.5px solid #f0e2dc"}}>
            <summary style={{cursor: "pointer", padding: "18px 0", fontWeight: "600", fontSize: "18px"}}>
              {"What is robotic pancreatic surgery?"}
            </summary>
            <p style={{color: "#4a5a52", paddingBottom: "16px", lineHeight: "1.55"}}>
              {"Surgery done through small cuts, with the surgeon controlling robotic instruments from a console. Whether it suits a patient depends on the condition and a specialist assessment."}
            </p>
          </details>
          <details style={{borderBottom: "1.5px solid #f0e2dc"}}>
            <summary style={{cursor: "pointer", padding: "18px 0", fontWeight: "600", fontSize: "18px"}}>
              {"Who can have a pancreas transplant?"}
            </summary>
            <p style={{color: "#4a5a52", paddingBottom: "16px", lineHeight: "1.55"}}>
              {"Mostly people with type 1 diabetes that is hard to control, often together with kidney failure. A transplant team assesses each person individually."}
            </p>
          </details>
          <details style={{borderBottom: "1.5px solid #f0e2dc"}}>
            <summary style={{cursor: "pointer", padding: "18px 0", fontWeight: "600", fontSize: "18px"}}>
              {"How can I join the support group?"}
            </summary>
            <p style={{color: "#4a5a52", paddingBottom: "16px", lineHeight: "1.55"}}>
              {"Use the Join on WhatsApp button above. Patients, caregivers and survivors are all welcome."}
            </p>
          </details>
        </div>
      </div>
    </section>
  );
}
