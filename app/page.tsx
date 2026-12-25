"use client";

import Link from "next/link";
import {
  ArrowRight,
  Sparkles,
  Heart,
  Images,
  QrCode,
  WandSparkles,
  Gift,
  PartyPopper,
  GraduationCap,
  UsersRound,
  Play,
  ShieldCheck,
} from "lucide-react";

function Brand() {
  return (
    <Link href="/" className="brand" aria-label="Small Pikin home">
      <span className="brand-mark">s</span>
      <span>small pikin<span style={{ color: "#b16e8d" }}>.</span></span>
    </Link>
  );
}

export default function HomePage() {
  return (
    <main className="site-shell">
      <header className="container nav">
        <Brand />
        <nav className="nav-links" aria-label="Main navigation">
          <a href="#how-it-works">How it works</a>
          <a href="#occasions">Occasions</a>
          <a href="#features">Features</a>
        </nav>
        <div className="nav-actions">
          <Link className="btn btn-quiet" href="/dashboard">Sign in</Link>
          <Link className="btn btn-primary" href="/create">Create a surprise <ArrowRight size={15} /></Link>
        </div>
      </header>

      <section className="container hero">
        <div className="hero-grid">
          <div>
            <div className="eyebrow"><Sparkles size={13} style={{ display: "inline", marginRight: 7 }} /> A little world made just for them</div>
            <h1>Turn your feelings into <em>an experience.</em></h1>
            <p className="hero-copy">
              Create a beautiful digital world filled with your favourite memories,
              heartfelt words and delightful surprises. Then send one link that
              makes someone feel truly special.
            </p>
            <div className="hero-actions">
              <Link className="btn btn-primary" href="/create">Create your first surprise <ArrowRight size={16} /></Link>
              <a className="btn btn-quiet" href="#how-it-works"><Play size={14} /> See how it works</a>
            </div>
            <div className="trust-line">
              <div className="avatar-stack"><span /><span /><span /><span /></div>
              Made for couples, families, birthdays and life's little milestones
            </div>
          </div>

          <div className="hero-art" aria-label="Illustration of a 3D memory gallery">
            <div className="art-glow" />
            <div className="gallery-card">
              <div className="gallery-scene" />
              <div className="gallery-floor" />
              <div className="gallery-arch" />
              <div className="gallery-light" />
              <div className="gallery-frame left" />
              <div className="gallery-frame center" />
              <div className="gallery-frame right" />
              <div className="gallery-caption">
                <small>A world of your own</small>
                <strong>Made with love</strong>
              </div>
            </div>
            <div className="float-note note-one"><Heart size={13} fill="#d58aa6" color="#d58aa6" style={{ display: "inline", marginRight: 6 }} /> A memory worth keeping</div>
            <div className="float-note note-two"><Sparkles size={13} color="#b47b9b" style={{ display: "inline", marginRight: 6 }} /> Your story, beautifully told</div>
          </div>
        </div>
      </section>

      <section className="section" id="how-it-works" style={{ background: "#fff" }}>
        <div className="container">
          <div className="section-heading">
            <div className="eyebrow">Simple to make. Wonderful to receive.</div>
            <h2 className="serif">A few little steps.<br />A moment they won't forget.</h2>
            <p>No design skills needed. Bring your memories; we'll help you turn them into something magical.</p>
          </div>
          <div className="feature-grid">
            <article className="feature-card">
              <div className="feature-icon"><WandSparkles size={20} /></div>
              <h3>Choose your experience</h3>
              <p>Start with a birthday, anniversary, love story or another special moment. Pick a world that feels right.</p>
            </article>
            <article className="feature-card">
              <div className="feature-icon"><Images size={20} /></div>
              <h3>Add your memories</h3>
              <p>Bring in photos, videos, personal notes and music. Arrange every detail around your story.</p>
            </article>
            <article className="feature-card">
              <div className="feature-icon"><QrCode size={20} /></div>
              <h3>Share the magic</h3>
              <p>Publish a private link or QR code. They open it on their phone and step into their surprise.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section container" id="occasions">
        <div className="section-heading">
          <div className="eyebrow">Every reason to celebrate</div>
          <h2 className="serif">What are we celebrating?</h2>
          <p>Start with an occasion. Make it completely yours.</p>
        </div>
        <div className="occasion-grid">
          <div className="occasion"><PartyPopper size={21} /><strong>Birthdays</strong><span>Make their day unforgettable</span></div>
          <div className="occasion"><Heart size={21} /><strong>Love stories</strong><span>Save your story together</span></div>
          <div className="occasion"><GraduationCap size={21} /><strong>Graduations</strong><span>Celebrate every milestone</span></div>
          <div className="occasion"><UsersRound size={21} /><strong>Family & friends</strong><span>Keep the memories close</span></div>
        </div>
      </section>

      <section className="section" id="features" style={{ background: "#fff" }}>
        <div className="container">
          <div className="section-heading">
            <div className="eyebrow">More than a greeting card</div>
            <h2 className="serif">A whole experience,<br />made from your memories.</h2>
          </div>
          <div className="feature-grid">
            <article className="feature-card"><div className="feature-icon"><Sparkles size={20} /></div><h3>Immersive 3D spaces</h3><p>Let them explore a gallery, celebration room or a world designed around your message.</p></article>
            <article className="feature-card"><div className="feature-icon"><Gift size={20} /></div><h3>Love notes & milestones</h3><p>Keep anniversary dates, first-meeting stories, heartfelt letters and little promises together in one place.</p></article>
            <article className="feature-card"><div className="feature-icon"><ShieldCheck size={20} /></div><h3>Your story stays yours</h3><p>Choose how each experience is shared, with private links and optional access protection.</p></article>
          </div>
        </div>
      </section>

      <section className="container section">
        <div className="cta-panel">
          <div className="eyebrow" style={{ color: "#e7bfd0" }}>Make someone's day</div>
          <h2 className="serif">Their next favourite memory<br />could start with you.</h2>
          <p>Create a little world they'll want to explore again and again.</p>
          <Link className="btn" href="/create">Start creating <ArrowRight size={15} /></Link>
        </div>
      </section>

      <footer className="footer">
        <div className="container footer-inner">
          <Brand />
          <span>Every memory deserves its own world — together.</span>
          <span>© {new Date().getFullYear()} Small Pikin</span>
        </div>
      </footer>
    </main>
  );
}
