"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Cake, Heart, GraduationCap, Users, Sparkles } from "lucide-react";

const occasions = [
  { id: "birthday", label: "Birthday", detail: "Make their day feel extraordinary", icon: Cake },
  { id: "love", label: "Love story", detail: "A little world for someone special", icon: Heart },
  { id: "graduation", label: "Graduation", detail: "Celebrate how far they've come", icon: GraduationCap },
  { id: "family", label: "Family & friends", detail: "A home for shared memories", icon: Users },
];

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

export default function CreatePage() {
  const router = useRouter();
  const [occasion, setOccasion] = useState("birthday");
  const [recipient, setRecipient] = useState("");
  const [title, setTitle] = useState("");
  const [partnerName, setPartnerName] = useState("");
  const [relationshipDate, setRelationshipDate] = useState("");
  const [error, setError] = useState("");

  function startCreating() {
    try {
      const existing = JSON.parse(localStorage.getItem("small-pikin:experiences") || "[]") as Experience[];
      const now = new Date().toISOString();
      const experience: Experience = {
        id: crypto.randomUUID(),
        occasion,
        recipient: recipient.trim(),
        title: title.trim(),
        createdAt: now,
        updatedAt: now,
        memories: [],
        ...(occasion === "love" ? { partnerName: partnerName.trim(), relationshipDate } : {}),
      };
      localStorage.setItem("small-pikin:experiences", JSON.stringify([experience, ...existing]));
      localStorage.setItem("small-pikin:active-experience", experience.id);
      router.push("/create/editor");
    } catch {
      setError("We couldn't save this draft in your browser. Please check your browser storage and try again.");
    }
  }

  return (
    <main style={{ minHeight: "100vh", background: "#fffaf7" }}>
      <header className="container nav">
        <Link href="/" className="brand"><span className="brand-mark">s</span><span>small pikin<span style={{ color: "#b16e8d" }}>.</span></span></Link>
        <Link href="/dashboard" className="btn btn-quiet"><ArrowLeft size={15} /> Dashboard</Link>
      </header>
      <section className="container" style={{ maxWidth: 820, padding: "48px 0 90px" }}>
        <div className="eyebrow"><Sparkles size={13} style={{ display: "inline", marginRight: 6 }} /> Let's make something meaningful</div>
        <h1 className="serif" style={{ fontSize: "clamp(38px,5vw,56px)", margin: "13px 0" }}>Who are we celebrating?</h1>
        <p style={{ color: "#827789", lineHeight: 1.7 }}>Start with the person and the occasion. For a love story, you can add both names and the date your journey began. Then collect the photos and moments that make it yours.</p>

        <h2 style={{ fontSize: 15, margin: "36px 0 14px" }}>Choose an occasion</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))", gap: 12 }}>
          {occasions.map(({ id, label, detail, icon: Icon }) => (
            <button type="button" key={id} onClick={() => setOccasion(id)} aria-pressed={occasion === id} style={{ textAlign: "left", padding: 18, borderRadius: 17, border: occasion === id ? "2px solid #8d5576" : "1px solid rgba(76,40,95,.13)", background: occasion === id ? "#f8edf1" : "#fff", cursor: "pointer", color: "#382a40" }}>
              <Icon size={22} color="#9a6680" />
              <strong style={{ display: "block", marginTop: 15 }}>{label}</strong>
              <span style={{ display: "block", marginTop: 6, color: "#827789", fontSize: 11, lineHeight: 1.5 }}>{detail}</span>
            </button>
          ))}
        </div>


        {occasion === "love" && (
          <div style={{ display: "grid", gap: 9, marginTop: 26, padding: 20, borderRadius: 18, background: "#f8edf1", border: "1px solid rgba(141,85,118,.15)" }}>
            <div style={{ color: "#8d5576", fontSize: 11, fontWeight: 700, letterSpacing: 1.2, textTransform: "uppercase" }}>A story made for two</div>
            <label htmlFor="partner" style={{ fontSize: 13, fontWeight: 700 }}>Your name (optional)</label>
            <input id="partner" value={partnerName} onChange={(e) => setPartnerName(e.target.value)} placeholder="Your name" style={{ padding: "14px 15px", borderRadius: 12, border: "1px solid rgba(76,40,95,.17)", background: "#fff", color: "#211a2b" }} />
            <label htmlFor="relationship-date" style={{ fontSize: 13, fontWeight: 700, marginTop: 5 }}>Your special date (optional)</label>
            <input id="relationship-date" type="date" value={relationshipDate} onChange={(e) => setRelationshipDate(e.target.value)} style={{ padding: "14px 15px", borderRadius: 12, border: "1px solid rgba(76,40,95,.17)", background: "#fff", color: "#211a2b" }} />
            <p style={{ color: "#8d5576", fontSize: 11, margin: "2px 0 0", lineHeight: 1.6 }}>Add your anniversary or the day your story began. You can leave these details blank.</p>
          </div>
        )}
        <div style={{ display: "grid", gap: 9, marginTop: 30 }}>
          <label htmlFor="recipient" style={{ fontSize: 13, fontWeight: 700 }}>Recipient's name</label>
          <input id="recipient" value={recipient} onChange={(e) => setRecipient(e.target.value)} placeholder="Who is this surprise for?" style={{ padding: "15px 16px", borderRadius: 12, border: "1px solid rgba(76,40,95,.17)", background: "#fff", color: "#211a2b", outlineColor: "#9a6680" }} />
          <label htmlFor="title" style={{ fontSize: 13, fontWeight: 700, marginTop: 12 }}>Give your experience a title</label>
          <input id="title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. A little world just for you" style={{ padding: "15px 16px", borderRadius: 12, border: "1px solid rgba(76,40,95,.17)", background: "#fff", color: "#211a2b", outlineColor: "#9a6680" }} />
        </div>

        {error && <p role="alert" style={{ color: "#a33d50", fontSize: 13, marginTop: 16 }}>{error}</p>}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, marginTop: 30, flexWrap: "wrap" }}>
          <Link href="/dashboard" className="btn btn-quiet"><ArrowLeft size={15} /> Cancel</Link>
          <button type="button" className="btn btn-primary" disabled={!recipient.trim() || !title.trim()} onClick={startCreating} style={{ opacity: !recipient.trim() || !title.trim() ? .5 : 1 }}>
            Continue to editor <ArrowRight size={15} />
          </button>
        </div>
        <p style={{ color: "#9a8d9b", fontSize: 11, marginTop: 18 }}>Your draft is saved in this browser for now. Cloud accounts and cross-device syncing will be added in a later phase.</p>
      </section>
    </main>
  );
}
