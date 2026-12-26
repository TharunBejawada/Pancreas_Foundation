export default function ContactFaq() {
  return (
    <section className="band">
      <div className="wrap">
        <h2 className="ul" style={{color: "#123d2b", fontSize: "40px", marginBottom: "10px"}}>
          {"Common questions"}
        </h2>
        <div style={{maxWidth: "860px"}}>
          <details style={{borderBottom: "1.5px solid #f0e2dc"}}>
            <summary style={{cursor: "pointer", padding: "18px 0", fontWeight: "600", fontSize: "18px", color: "#123d2b"}}>
              {"How do I get a second opinion on my reports?"}
            </summary>
            <p style={{color: "#4a5a52", paddingBottom: "16px", lineHeight: "1.6", fontSize: "16px"}}>
              {"Use the Get a Second Opinion form, or call the helpline. Share your scan reports, biopsy results and discharge summaries, and our specialist panel will review them and get back to you."}
            </p>
          </details>
          <details style={{borderBottom: "1.5px solid #f0e2dc"}}>
            <summary style={{cursor: "pointer", padding: "18px 0", fontWeight: "600", fontSize: "18px", color: "#123d2b"}}>
              {"Can you help me find the right specialist or hospital?"}
            </summary>
            <p style={{color: "#4a5a52", paddingBottom: "16px", lineHeight: "1.6", fontSize: "16px"}}>
              {"Yes. Tell us about your condition and where you live, and we will guide you to experienced pancreatic specialists and centres, including affordable options."}
            </p>
          </details>
          <details style={{borderBottom: "1.5px solid #f0e2dc"}}>
            <summary style={{cursor: "pointer", padding: "18px 0", fontWeight: "600", fontSize: "18px", color: "#123d2b"}}>
              {"I am a caregiver. Can I contact you on behalf of a patient?"}
            </summary>
            <p style={{color: "#4a5a52", paddingBottom: "16px", lineHeight: "1.6", fontSize: "16px"}}>
              {"Of course. Many of our calls come from family members. Please keep the patient's reports handy so that we can guide you better."}
            </p>
          </details>
          <details style={{borderBottom: "1.5px solid #f0e2dc"}}>
            <summary style={{cursor: "pointer", padding: "18px 0", fontWeight: "600", fontSize: "18px", color: "#123d2b"}}>
              {"Can you give medical advice over the phone?"}
            </summary>
            <p style={{color: "#4a5a52", paddingBottom: "16px", lineHeight: "1.6", fontSize: "16px"}}>
              {"Our team can answer general questions and help you reach a specialist, but cannot diagnose or prescribe over the phone. In an emergency, go to the nearest hospital."}
            </p>
          </details>
        </div>
      </div>
    </section>
  );
}
