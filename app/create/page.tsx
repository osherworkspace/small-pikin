"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Cake, Heart, GraduationCap, Users, Sparkles } from "lucide-react";

const occasions = [
  { id: "birthday", label: "Birthday", detail: "Make their day feel extraordinary", icon: Cake },
  { id: "love", label: "Love story", detail: "A little world for someone special", icon: Heart },
  { id: "graduation", label: "Graduation", detail: "Celebrate how far they've come", icon: GraduationCap },
  { id: "family", label: "Family & friends", detail: "A home for shared memories", icon: Users },
];

export default function CreatePage() {
  const [occasion, setOccasion] = useState("birthday");
  const [recipient, setRecipient] = useState("");
  const [title, setTitle] = useState("");

  return (
    <main style={{ minHeight: "100vh", background: "#fffaf7" }}>
      <header className="container nav">
        <Link href="/" className="brand"><span className="brand-mark">s</span><span>small pikin<span style={{ color: "#b16e8d" }}>.</span></span></Link>
        <Link href="/dashboard" className="btn btn-quiet"><ArrowLeft size={15} /> Dashboard</Link>
      </header>
      <section className="container" style={{ maxWidth: 820, padding: "48px 0 90px" }}>
        <div className="eyebrow"><Sparkles size={13} style={{ display: "inline", marginRight: 6 }} /> Let's make something meaningful</div>
        <h1 className="serif" style={{ fontSize: "clamp(38px,5vw,56px)", margin: "13px 0" }}>Who are we celebrating?</h1>
        <p style={{ color: "#827789", lineHeight: 1.7 }}>First, tell us a little about the experience. You can add the memories and magic next.</p>

        <h2 style={{ fontSize: 15, margin: "36px 0 14px" }}>Choose an occasion</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))", gap: 12 }}>
          {occasions.map(({ id, label, detail, icon: Icon }) => (
            <button key={id} onClick={() => setOccasion(id)} style={{ textAlign: "left", padding: 18, borderRadius: 17, border: occasion === id ? "2px solid #8d5576" : "1px solid rgba(76,40,95,.13)", background: occasion === id ? "#f8edf1" : "#fff", cursor: "pointer", color: "#382a40" }}>
              <Icon size={22} color="#9a6680" />
              <strong style={{ display: "block", marginTop: 15 }}>{label}</strong>
              <span style={{ display: "block", marginTop: 6, color: "#827789", fontSize: 11, lineHeight: 1.5 }}>{detail}</span>
            </button>
          ))}
        </div>

        <div style={{ display: "grid", gap: 9, marginTop: 30 }}>
          <label htmlFor="recipient" style={{ fontSize: 13, fontWeight: 700 }}>Recipient's name</label>
          <input id="recipient" value={recipient} onChange={(e) => setRecipient(e.target.value)} placeholder="Who is this surprise for?" style={{ padding: "15px 16px", borderRadius: 12, border: "1px solid rgba(76,40,95,.17)", background: "#fff", color: "#211a2b", outlineColor: "#9a6680" }} />
          <label htmlFor="title" style={{ fontSize: 13, fontWeight: 700, marginTop: 12 }}>Give your experience a title</label>
          <input id="title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. A little world just for you" style={{ padding: "15px 16px", borderRadius: 12, border: "1px solid rgba(76,40,95,.17)", background: "#fff", color: "#211a2b", outlineColor: "#9a6680" }} />
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, marginTop: 30, flexWrap: "wrap" }}>
          <Link href="/dashboard" className="btn btn-quiet"><ArrowLeft size={15} /> Cancel</Link>
          <button className="btn btn-primary" disabled={!recipient.trim() || !title.trim()} onClick={() => alert("Your starter details are ready. The next build step will connect this form to saved experiences.")} style={{ opacity: !recipient.trim() || !title.trim() ? .5 : 1 }}>
            Continue to editor <ArrowRight size={15} />
          </button>
        </div>
        <p style={{ color: "#9a8d9b", fontSize: 11, marginTop: 18 }}>This is the first UI prototype. Saving, accounts and the full 3D editor will be connected in the next implementation phase.</p>
      </section>
    </main>
  );
}