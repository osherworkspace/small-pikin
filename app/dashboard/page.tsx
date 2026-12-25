"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowLeft, Plus, Sparkles, FolderHeart, Clock3, ExternalLink, ArrowUpRight } from "lucide-react";

type Experience = {
  id: string;
  occasion: string;
  recipient: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  memories: { id: string; caption: string; image: string }[];
  partnerName?: string;
  relationshipDate?: string;
};

const occasionNames: Record<string, string> = {
  birthday: "Birthday", love: "Love story", graduation: "Graduation", family: "Family & friends",
};

export default function DashboardPage() {
  const [experiences, setExperiences] = useState<Experience[]>([]);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("small-pikin:experiences") || "[]") as Experience[];
      setExperiences(saved.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)));
    } catch {
      setExperiences([]);
    }
  }, []);

  return (
    <main style={{ minHeight: "100vh", background: "#fffaf7" }}>
      <header className="container nav">
        <Link href="/" className="brand"><span className="brand-mark">s</span><span>small pikin<span style={{ color: "#b16e8d" }}>.</span></span></Link>
        <Link href="/" className="btn btn-quiet"><ArrowLeft size={15} /> Back to home</Link>
      </header>
      <section className="container" style={{ padding: "58px 0 80px" }}>
        <div className="eyebrow">Your creative space</div>
        <h1 className="serif" style={{ fontSize: "clamp(38px,5vw,58px)", margin: "14px 0 10px" }}>Welcome to your little world.</h1>
        <p style={{ color: "#827789", maxWidth: 540, lineHeight: 1.7 }}>Every experience begins with a person, a story, and a few moments worth keeping. Save your love story, celebrate your people, and return to your memories whenever you like.</p>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 26 }}>
          <Link href="/create" className="btn btn-primary"><Plus size={16} /> Create an experience</Link>
          <a href="https://github.com/osherworkspace/small-pikin" target="_blank" rel="noreferrer" className="btn btn-quiet"><ExternalLink size={15} /> Project repository</a>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(190px,1fr))", gap: 15, marginTop: 44 }}>
          <div className="feature-card"><FolderHeart color="#9a6680" /><div style={{ fontSize: 28, fontWeight: 700, marginTop: 18 }}>{experiences.length}</div><strong>Saved experiences</strong><p>Your drafts saved in this browser.</p></div>
          <div className="feature-card"><Sparkles color="#9a6680" /><div style={{ fontSize: 28, fontWeight: 700, marginTop: 18 }}>{experiences.reduce((total, item) => total + item.memories.length, 0)}</div><strong>Memory moments</strong><p>Photos and notes added to your stories.</p></div>
          <div className="feature-card"><Clock3 color="#9a6680" /><div style={{ fontSize: 28, fontWeight: 700, marginTop: 18 }}>Anytime</div><strong>Your next story</strong><p>Pick up a draft or start something new.</p></div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, margin: "48px 0 16px" }}>
          <div><h2 className="serif" style={{ fontSize: 30, margin: 0 }}>Your experiences</h2><p style={{ color: "#827789", fontSize: 13, margin: "6px 0 0" }}>Continue where your imagination left off.</p></div>
          <span style={{ color: "#9a6680", fontSize: 12 }}>{experiences.length} {experiences.length === 1 ? "draft" : "drafts"}</span>
        </div>

        {experiences.length === 0 ? (
          <div style={{ background: "#fff", border: "1px dashed rgba(76,40,95,.2)", borderRadius: 20, padding: "42px 22px", textAlign: "center" }}>
            <Sparkles size={28} color="#9a6680" />
            <h3 style={{ fontSize: 18, margin: "12px 0 6px" }}>Your first story is waiting</h3>
            <p style={{ color: "#827789", fontSize: 13, maxWidth: 390, margin: "0 auto", lineHeight: 1.6 }}>Create a birthday surprise, a family memory room, or a little collection for someone special.</p>
            <Link href="/create" className="btn btn-primary" style={{ display: "inline-flex", marginTop: 18 }}><Plus size={15} /> Create your first experience</Link>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(245px,1fr))", gap: 16 }}>
            {experiences.map((experience) => (
              <Link key={experience.id} href="/create/editor" onClick={() => localStorage.setItem("small-pikin:active-experience", experience.id)} style={{ textDecoration: "none", color: "inherit", background: "#fff", border: "1px solid rgba(76,40,95,.1)", borderRadius: 18, overflow: "hidden", transition: "transform .2s ease, box-shadow .2s ease" }}>
                <div style={{ height: 130, background: "linear-gradient(135deg,#f4e4e9,#e7d5df)", display: "grid", placeItems: "center", overflow: "hidden" }}>
                  {experience.memories.find((memory) => memory.image)?.image ? <img src={experience.memories.find((memory) => memory.image)?.image} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : <Sparkles size={30} color="#9a6680" />}
                </div>
                <div style={{ padding: 17 }}>
                  <div style={{ color: "#9a6680", fontSize: 10, textTransform: "uppercase", letterSpacing: 1.1 }}>{occasionNames[experience.occasion] || "Experience"}</div>
                  <h3 style={{ fontSize: 17, margin: "8px 0 5px" }}>{experience.title}</h3>
                  <p style={{ color: "#827789", fontSize: 12, margin: 0 }}>For {experience.recipient} · {experience.memories.length} moments</p>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 18, paddingTop: 12, borderTop: "1px solid rgba(76,40,95,.08)", color: "#8d5576", fontSize: 12, fontWeight: 700 }}>Continue editing <ArrowUpRight size={15} /></div>
                </div>
              </Link>
            ))}
          </div>
        )}
        <p style={{ color: "#9a8d9b", fontSize: 11, marginTop: 26, lineHeight: 1.6 }}>Drafts are currently stored in this browser only. Sign-in, secure cloud storage, and publishing will be added before public launch.</p>
      </section>
    </main>
  );
}
