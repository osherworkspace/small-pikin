"use client";

import Link from "next/link";
import { useEffect, useMemo, useState, type CSSProperties } from "react";
import { ArrowLeft, ImagePlus, Plus, Save, Trash2, Heart, Eye } from "lucide-react";

type Memory = { id: string; caption: string; image: string; mediaKey?: string | null; mediaType?: string | null; memoryDate?: string | null; sortOrder?: number };
type Experience = {
  id: string;
  occasion: string;
  recipient: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  memories: Memory[];
  partnerName?: string;
  relationshipDate?: string;
};

const inputStyle: CSSProperties = {
  width: "100%", padding: "13px 14px", borderRadius: 12,
  border: "1px solid rgba(76,40,95,.16)", background: "#fff",
  color: "#382a40", outlineColor: "#9a6680", font: "inherit",
};

export default function ExperienceEditorPage() {
  const [experience, setExperience] = useState<Experience | null>(null);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState("Your changes are not saved yet.");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let active = true;
    async function loadExperience() {
      try {
        const activeId = localStorage.getItem("small-pikin:active-experience");
        if (!activeId) { setExperience(null); return; }
        const response = await fetch("/api/experiences");
        if (response.status === 401) { window.location.href = "/auth"; return; }
        const payload = await response.json();
        if (!response.ok) throw new Error(payload.error || "Unable to load your experience.");
        const found = (payload.experiences || []).find((item: Experience) => item.id === activeId);
        if (active && found) {
          const memories = await Promise.all((found.memories || []).map(async (memory: Memory) => {
            if (!memory.mediaKey) return { ...memory, image: "" };
            try {
              const media = await fetch("/api/media?key=" + encodeURIComponent(memory.mediaKey));
              const signed = await media.json();
              return { ...memory, image: media.ok ? signed.url : "" };
            } catch { return { ...memory, image: "" }; }
          }));
          if (active) setExperience({ ...found, memories });
        } else if (active) setExperience(null);
      } catch (err) {
        if (active) setError(err instanceof Error ? err.message : "Unable to load your experience.");
      } finally { if (active) setLoading(false); }
    }
    loadExperience();
    return () => { active = false; };
  }, []);

  const memoryCount = experience?.memories.length ?? 0;
  const occasionLabel = useMemo(() => {
    const labels: Record<string, string> = { birthday: "Birthday", love: "Love story", graduation: "Graduation", family: "Family & friends" };
    return experience ? labels[experience.occasion] || "A special moment" : "";
  }, [experience]);

  function updateExperience(patch: Partial<Experience>) {
    setExperience((current) => current ? { ...current, ...patch } : current);
    setStatus("Unsaved changes");
  }

  function addMemory() {
    if (!experience) return;
    updateExperience({ memories: [...experience.memories, { id: crypto.randomUUID(), caption: "", image: "", sortOrder: experience.memories.length }] });
  }

  function updateMemory(id: string, patch: Partial<Memory>) {
    if (!experience) return;
    updateExperience({ memories: experience.memories.map((memory) => memory.id === id ? { ...memory, ...patch } : memory) });
  }

  function removeMemory(id: string) {
    if (!experience) return;
    updateExperience({ memories: experience.memories.filter((memory) => memory.id !== id) });
  }

  function handleImage(id: string, file?: File) {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("Please choose an image file.");
      return;
    }
    if (file.size > 1.5 * 1024 * 1024) {
      setError("Please use an image smaller than 8 MB.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      updateMemory(id, { image: String(reader.result || "") });
      setError("");
    };
    reader.onerror = () => setError("This image couldn't be loaded. Please try another one.");
    reader.readAsDataURL(file);
  }

  async function saveDraft() {
    if (!experience || saving) return;
    setSaving(true); setError(""); setStatus("Saving to your account…");
    try {
      const updated = await fetch(`/api/experiences/${experience.id}`, {
        method: "PATCH", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: experience.title }),
      });
      const updatePayload = await updated.json();
      if (!updated.ok) throw new Error(updatePayload.error || "Unable to save the experience title.");

      const savedMemories: Memory[] = [];
      for (let index = 0; index < experience.memories.length; index++) {
        const memory = experience.memories[index];
        let mediaKey = memory.mediaKey || null;
        if (memory.image.startsWith("data:") && !mediaKey) {
          const blob = await (await fetch(memory.image)).blob();
          const presign = await fetch("/api/uploads/presign", {
            method: "POST", headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ contentType: blob.type, size: blob.size }),
          });
          const signed = await presign.json();
          if (!presign.ok) throw new Error(signed.error || "Unable to prepare this photo upload.");
          const uploaded = await fetch(signed.uploadUrl, { method: "PUT", headers: signed.headers, body: blob });
          if (!uploaded.ok) throw new Error("A photo could not be uploaded. Please try again.");
          mediaKey = signed.key;
        }
        const response = await fetch(`/api/experiences/${experience.id}/memories`, {
          method: "POST", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ memoryId: memory.id, caption: memory.caption, mediaKey, mediaType: mediaKey ? "image" : null, sortOrder: index }),
        });
        const payload = await response.json();
        if (!response.ok) throw new Error(payload.error || "Unable to save a memory.");
        savedMemories.push({ ...memory, mediaKey, mediaType: mediaKey ? "image" : null });
      }
      const saved = { ...experience, memories: savedMemories, updatedAt: new Date().toISOString() };
      setExperience(saved);
      setStatus("Saved securely to your account");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to save your experience.");
      setStatus("Not all changes were saved");
    } finally { setSaving(false); }
  }

  if (loading) return <main className="container" style={{ padding: 60 }}>Opening your little world…</main>;

  if (!experience) return (
    <main style={{ minHeight: "100vh", background: "#fffaf7" }}>
      <section className="container" style={{ maxWidth: 680, padding: "100px 0" }}>
        <div className="eyebrow">Small Pikin creator</div>
        <h1 className="serif" style={{ fontSize: 42 }}>No active draft found.</h1>
        <p style={{ color: "#827789", lineHeight: 1.7 }}>Start a new experience first, and we'll bring you straight back to the editor.</p>
        <Link href="/create" className="btn btn-primary" style={{ display: "inline-flex", marginTop: 16 }}>Create an experience</Link>
      </section>
    </main>
  );

  return (
    <main style={{ minHeight: "100vh", background: "#fffaf7", color: "#382a40" }}>
      <header className="container nav" style={{ borderBottom: "1px solid rgba(76,40,95,.08)" }}>
        <Link href="/dashboard" className="brand"><span className="brand-mark">s</span><span>small pikin<span style={{ color: "#b16e8d" }}>.</span></span></Link>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <span style={{ color: "#8d7e8d", fontSize: 12 }}>{status}</span>
          <button className="btn btn-primary" type="button" onClick={saveDraft} disabled={saving}><Save size={15} /> {saving ? "Saving…" : "Save draft"}</button>
        </div>
      </header>

      <section className="container" style={{ maxWidth: 1120, padding: "38px 0 80px" }}>
        <Link href="/create" className="btn btn-quiet" style={{ display: "inline-flex", marginBottom: 24 }}><ArrowLeft size={15} /> Start another</Link>
        <div className="editor-layout">
          <div>
            <div className="eyebrow">{occasionLabel} · Your story</div>
            <h1 className="serif" style={{ fontSize: "clamp(36px,5vw,54px)", lineHeight: 1.08, margin: "12px 0" }}>Build a little world for {experience.recipient}.</h1>
            <p style={{ color: "#827789", lineHeight: 1.7, marginBottom: 28 }}>{experience.occasion === "love" ? "Collect your favourite moments as a couple — from the day you met to the little everyday things that make your relationship yours." : "Add the photos and words you want them to remember. You can save your progress as you go."}</p>

            <label style={{ display: "block", fontSize: 13, fontWeight: 700, marginBottom: 8 }} htmlFor="experience-title">Experience title</label>
            <input id="experience-title" style={inputStyle} value={experience.title} onChange={(event) => updateExperience({ title: event.target.value })} />

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", margin: "34px 0 14px" }}>
              <div><h2 style={{ fontSize: 19, margin: 0 }}>Memory moments</h2><p style={{ color: "#8d7e8d", fontSize: 12, margin: "5px 0 0" }}>{memoryCount} {memoryCount === 1 ? "moment" : "moments"} added</p></div>
              <button type="button" className="btn btn-quiet" onClick={addMemory}><Plus size={15} /> Add a moment</button>
            </div>

            {experience.memories.length === 0 && (
              <div style={{ border: "1px dashed rgba(76,40,95,.24)", borderRadius: 18, padding: "30px 22px", textAlign: "center", background: "#fff" }}>
                <ImagePlus size={28} color="#9a6680" />
                <h3 style={{ margin: "12px 0 6px", fontSize: 16 }}>Your first memory goes here</h3>
                <p style={{ color: "#8d7e8d", fontSize: 13, lineHeight: 1.6 }}>Add a favourite photo and a few words to make this experience personal.</p>
                <button type="button" className="btn btn-primary" onClick={addMemory} style={{ marginTop: 10 }}><Plus size={15} /> Add your first moment</button>
              </div>
            )}

            <div style={{ display: "grid", gap: 14 }}>
              {experience.memories.map((memory, index) => (
                <article key={memory.id} style={{ background: "#fff", border: "1px solid rgba(76,40,95,.1)", borderRadius: 18, padding: 16 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                    <strong style={{ fontSize: 13 }}>Moment {index + 1}</strong>
                    <button type="button" onClick={() => removeMemory(memory.id)} aria-label={`Remove moment ${index + 1}`} style={{ border: 0, background: "transparent", color: "#a16b7f", cursor: "pointer" }}><Trash2 size={16} /></button>
                  </div>
                  <label style={{ cursor: "pointer", borderRadius: 13, overflow: "hidden", background: "#f8f0f2", minHeight: 130, display: "grid", placeItems: "center" }}>
                    {memory.image ? <img src={memory.image} alt={memory.caption || `Memory ${index + 1}`} style={{ width: "100%", maxHeight: 260, objectFit: "cover" }} /> : <span style={{ color: "#8d5576", fontSize: 13 }}><ImagePlus size={17} style={{ verticalAlign: "middle", marginRight: 7 }} /> Choose a photo</span>}
                    <input type="file" accept="image/*" onChange={(event) => handleImage(memory.id, event.target.files?.[0])} style={{ display: "none" }} />
                  </label>
                  <label htmlFor={`caption-${memory.id}`} style={{ display: "block", fontSize: 12, fontWeight: 700, margin: "13px 0 7px" }}>A note for this moment</label>
                  <textarea id={`caption-${memory.id}`} rows={2} value={memory.caption} onChange={(event) => updateMemory(memory.id, { caption: event.target.value })} placeholder={experience.occasion === "love" ? "What happened that day? Why is this moment special to you both?" : "What makes this memory special?"} style={{ ...inputStyle, resize: "vertical" }} />
                </article>
              ))}
            </div>
            {error && <p role="alert" style={{ color: "#a33d50", fontSize: 13, marginTop: 16 }}>{error}</p>}
            <button type="button" className="btn btn-primary" onClick={saveDraft} disabled={saving} style={{ marginTop: 22 }}><Save size={15} /> {saving ? "Saving…" : "Save my progress"}</button>
          </div>

          <aside style={{ position: "sticky", top: 22 }}>
            <div style={{ borderRadius: 24, padding: 20, background: "linear-gradient(145deg,#3c2944,#6e435c)", color: "#fff", boxShadow: "0 22px 55px rgba(55,32,57,.16)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
                <span style={{ fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase", color: "#e7cbd8" }}>Live story preview</span>
                <Eye size={17} color="#e7cbd8" />
              </div>
              <div style={{ minHeight: 330, borderRadius: 17, background: "linear-gradient(160deg,#f7e8e6,#e5cbd6)", color: "#49344a", padding: 18, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                <div><span style={{ fontSize: 10, letterSpacing: 2, textTransform: "uppercase", color: "#9a6680" }}>{occasionLabel}</span><h2 className="serif" style={{ fontSize: 32, lineHeight: 1.1, margin: "12px 0 5px" }}>{experience.title || "Your little story"}</h2><p style={{ fontSize: 13, color: "#725d72" }}>Made with love for {experience.recipient}</p></div>
                {experience.memories[0]?.image ? <img src={experience.memories[0].image} alt="First memory preview" style={{ width: "100%", height: 150, objectFit: "cover", borderRadius: 13 }} /> : <div style={{ height: 150, border: "1px dashed rgba(73,52,74,.25)", borderRadius: 13, display: "grid", placeItems: "center", color: "#9a6680" }}><Heart size={28} /></div>}
                <p style={{ fontFamily: "Georgia,serif", fontStyle: "italic", fontSize: 15, margin: "14px 0 0" }}>{experience.memories[0]?.caption || "A collection of moments to treasure."}</p>
              </div>
              <p style={{ color: "#eadbe4", fontSize: 12, lineHeight: 1.6, margin: "16px 2px 2px" }}>This preview updates as you edit. Your saved title, captions and photos are stored in your account. Publishing and share links are the next step.</p>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
