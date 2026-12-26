import Link from "next/link";

export default function ComingSoon({ title }: { title: string }) {
  return (
    <section className="band" style={{ background: "#fff6f2" }}>
      <div className="wrap" style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "18px", minHeight: "320px" }}>
        <h1 className="ul" style={{ fontSize: "36px", color: "#123d2b" }}>{title}</h1>
        <p className="lede">We are still preparing this page. Please check back soon, or contact us if you need help now.</p>
        <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
          <Link className="btn" href="/" style={{ background: "#7f2a8a", color: "#fff" }}>Back to home</Link>
          <Link className="btn" href="/contact" style={{ border: "1.5px solid #7f2a8a", color: "#123d2b" }}>Contact us</Link>
        </div>
      </div>
    </section>
  );
}
