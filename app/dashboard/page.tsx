import Link from "next/link";
import { ArrowLeft, Plus, Sparkles, FolderHeart, Clock3, ExternalLink } from "lucide-react";

export default function DashboardPage() {
  return (
    <main style={{ minHeight: "100vh", background: "#fffaf7" }}>
      <header className="container nav">
        <Link href="/" className="brand"><span className="brand-mark">s</span><span>small pikin<span style={{ color: "#b16e8d" }}>.</span></span></Link>
        <Link href="/" className="btn btn-quiet"><ArrowLeft size={15} /> Back to home</Link>
      </header>
      <section className="container" style={{ padding: "58px 0" }}>
        <div className="eyebrow">Your creative space</div>
        <h1 className="serif" style={{ fontSize: "clamp(38px,5vw,58px)", margin: "14px 0 10px" }}>Welcome to your little world.</h1>
        <p style={{ color: "#827789", maxWidth: 540, lineHeight: 1.7 }}>Your experiences will live here. Start a new surprise and fill it with the moments that matter.</p>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 26 }}>
          <Link href="/create" className="btn btn-primary"><Plus size={16} /> Create an experience</Link>
          <a href="https://github.com/osherworkspace/small-pikin" target="_blank" rel="noreferrer" className="btn btn-quiet"><ExternalLink size={15} /> Project repository</a>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(210px,1fr))", gap: 15, marginTop: 48 }}>
          <div className="feature-card"><FolderHeart color="#9a6680" /><div style={{ fontSize: 28, fontWeight: 700, marginTop: 18 }}>0</div><strong>Experiences created</strong><p>Your published and draft experiences will appear here.</p></div>
          <div className="feature-card"><Sparkles color="#9a6680" /><div style={{ fontSize: 28, fontWeight: 700, marginTop: 18 }}>Ready</div><strong>Your creative space</strong><p>The first version of your dashboard is ready to grow.</p></div>
          <div className="feature-card"><Clock3 color="#9a6680" /><div style={{ fontSize: 28, fontWeight: 700, marginTop: 18 }}>Next</div><strong>Build your first surprise</strong><p>Choose an occasion and begin adding your memories.</p></div>
        </div>
      </section>
    </main>
  );
}