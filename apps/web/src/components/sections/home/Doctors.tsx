export default function Doctors() {
  return (
    <section id="doctors" style={{background: "#123d2b", color: "#fff", padding: "28px 0"}}>
      <div className="wrap" style={{display: "flex", gap: "16px 28px", alignItems: "center", flexWrap: "wrap"}}>
        <b style={{fontSize: "20px", marginRight: "auto"}}>
          {"For doctors"}
        </b>
        <a href="#" style={{fontWeight: "600"}}>
          {"Upcoming CME and webinars"}
        </a>
        <a href="#" style={{fontWeight: "600"}}>
          {"Clinical updates"}
        </a>
        <a href="#" style={{fontWeight: "600"}}>
          {"Join the expert panel"}
        </a>
        <a className="btn" href="#contact" style={{background: "#7f2a8a", color: "#fff"}}>
          {"Refer a patient"}
        </a>
      </div>
    </section>
  );
}
