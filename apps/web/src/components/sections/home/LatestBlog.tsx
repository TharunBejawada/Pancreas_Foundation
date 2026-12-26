import Link from "next/link";

export default function LatestBlog() {
  return (
    <section id="blog" className="band">
      <div className="wrap">
        <div style={{display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "16px", flexWrap: "wrap"}}>
          <div>
            <h2 className="ul" style={{color: "#123d2b", fontSize: "40px", marginBottom: "6px"}}>
              {"Latest from the blog"}
            </h2>
            <p className="lede">
              {"New articles every week on awareness, diet, treatment and foundation news."}
            </p>
          </div>
          <Link className="btn" href="/blog" style={{border: "2px solid #7f2a8a", color: "#7f2a8a"}}>
            {"All articles"}
          </Link>
        </div>
        <div className="grid" style={{gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,280px),1fr))", marginTop: "24px"}}>
          <article style={{border: "1.5px solid #f0e2dc", borderRadius: "18px", overflow: "hidden"}}>
            <div style={{height: "180px", background: "#f6ecf7", display: "flex", alignItems: "center", justifyContent: "center"}}>
              <img src="/images/condition-cancer.png" alt="Pancreas with a purple awareness ribbon" style={{height: "150px", width: "auto", display: "block"}} />
            </div>
            <div style={{padding: "18px 20px 20px"}}>
              <span className="tag">
                {"Awareness & myths"}
              </span>
              <h3 style={{margin: "10px 0 6px", fontSize: "19px", lineHeight: "1.25"}}>
                {"5 myths about pancreatic cancer"}
              </h3>
              <span style={{color: "#4a5a52", fontSize: "13px"}}>
                {"By Dr. PQR · 6 min read · 2 Dec 2026"}
              </span>
            </div>
          </article>
          <article style={{border: "1.5px solid #f0e2dc", borderRadius: "18px", overflow: "hidden"}}>
            <div style={{height: "180px", overflow: "hidden"}}>
              <img src="/images/diet.jpg" alt="Fresh vegetables and herbs on a wooden board" style={{width: "100%", height: "100%", objectFit: "cover", display: "block"}} />
            </div>
            <div style={{padding: "18px 20px 20px"}}>
              <span className="tag">
                {"Diet & lifestyle"}
              </span>
              <h3 style={{margin: "10px 0 6px", fontSize: "19px", lineHeight: "1.25"}}>
                {"Diet guide to follow in patients with pancreatic diseases"}
              </h3>
              <span style={{color: "#4a5a52", fontSize: "13px"}}>
                {"By Dr. LMN · Reviewed by Dr. XYZ · 25 Nov 2026"}
              </span>
            </div>
          </article>
          <article style={{border: "1.5px solid #f0e2dc", borderRadius: "18px", overflow: "hidden"}}>
            <div style={{height: "180px", overflow: "hidden"}}>
              <img src="/images/robotic-surgery.jpg" alt="Surgeon operating a robotic surgery console" style={{width: "100%", height: "100%", objectFit: "cover", objectPosition: "30% 30%", display: "block"}} />
            </div>
            <div style={{padding: "18px 20px 20px"}}>
              <span className="tag">
                {"Treatment explainers"}
              </span>
              <h3 style={{margin: "10px 0 6px", fontSize: "19px", lineHeight: "1.25"}}>
                {"What happens during robotic pancreas surgery"}
              </h3>
              <span style={{color: "#4a5a52", fontSize: "13px"}}>
                {"By Dr. ABC · 8 min read · 18 Nov 2026"}
              </span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
