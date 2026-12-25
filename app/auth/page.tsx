"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Heart, LoaderCircle } from "lucide-react";
import { authClient } from "@/lib/auth/client";

export default function AuthPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"signin" | "signup" | "verify">("signup");
  const [otp, setOtp] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent) {
    event.preventDefault();
    setBusy(true); setError(""); setMessage("");
    try {
      const result = mode === "signup"
        ? await authClient.signUp.email({ name: name.trim(), email: email.trim(), password })
        : mode === "verify"
          ? await authClient.emailOtp.verifyEmail({ email: email.trim(), otp: otp.trim() })
          : await authClient.signIn.email({ email: email.trim(), password });
      if (result.error) throw new Error(result.error.message || "Authentication failed.");
      if (mode === "signup") {
        setMessage("We sent a verification code to your email. Enter it below to activate your account.");
        setMode("verify");
      } else if (mode === "verify") {
        setMessage("Email verified. You can now sign in.");
        setMode("signin");
      } else {
        router.replace("/dashboard");
        router.refresh();
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally { setBusy(false); }
  }

  return (
    <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: 22, background: "radial-gradient(circle at 80% 10%,#f2dce5,transparent 32%),#fffaf7" }}>
      <section style={{ width: "min(440px,100%)", padding: "34px clamp(22px,6vw,42px)", borderRadius: 26, background: "#fff", border: "1px solid rgba(76,40,95,.1)", boxShadow: "0 24px 80px rgba(76,40,95,.09)" }}>
        <Link href="/" className="btn btn-quiet" style={{ padding: "9px 13px", marginBottom: 28 }}><ArrowLeft size={14}/> Home</Link>
        <div style={{ width: 48, height: 48, display: "grid", placeItems: "center", borderRadius: 16, background: "#f8edf1", color: "#9a6680" }}><Heart fill="currentColor" size={22}/></div>
        <div className="eyebrow" style={{ marginTop: 22 }}>Your memories, safe together</div>
        <h1 className="serif" style={{ fontSize: 38, margin: "10px 0" }}>{mode === "signup" ? "Create your account." : mode === "verify" ? "Verify your email." : "Welcome back."}</h1>
        <p style={{ color: "#827789", lineHeight: 1.7, fontSize: 14 }}>{mode === "signup" ? "Start collecting the moments you never want to lose." : mode === "verify" ? "We sent a one-time code to your email address." : "Sign in to continue building your little world."}</p>
        <form onSubmit={submit} style={{ display: "grid", gap: 12, marginTop: 24 }}>
          {mode === "signup" && <label style={{ display: "grid", gap: 7, fontSize: 12, fontWeight: 700 }}>Your name<input required value={name} onChange={e=>setName(e.target.value)} autoComplete="name" placeholder="Your name" style={field}/></label>}
          <label style={{ display: "grid", gap: 7, fontSize: 12, fontWeight: 700 }}>Email address<input required type="email" value={email} onChange={e=>setEmail(e.target.value)} autoComplete="email" placeholder="you@example.com" style={field}/></label>
          {mode === "verify" ? <label style={{ display: "grid", gap: 7, fontSize: 12, fontWeight: 700 }}>Verification code<input required inputMode="numeric" value={otp} onChange={e=>setOtp(e.target.value)} placeholder="Enter the code from your email" style={field}/></label> : <label style={{ display: "grid", gap: 7, fontSize: 12, fontWeight: 700 }}>Password<input required minLength={8} type="password" value={password} onChange={e=>setPassword(e.target.value)} autoComplete={mode==="signup"?"new-password":"current-password"} placeholder="At least 8 characters" style={field}/></label>}
          {error && <p role="alert" style={{ color: "#a33d50", fontSize: 12 }}>{error}</p>}
          {message && <p role="status" style={{ color: "#527b61", fontSize: 12, lineHeight: 1.6 }}>{message}</p>}
          <button disabled={busy} className="btn btn-primary" style={{ width: "100%", marginTop: 8 }}>{busy ? <LoaderCircle size={16} className="spin"/> : null}{mode==="signup"?"Create account":mode==="verify"?"Verify email":"Sign in"}</button>
        </form>
        <p style={{ textAlign: "center", color: "#827789", fontSize: 12, marginTop: 22 }}>{mode!=="verify" && <>{mode==="signup"?"Already have an account?":"New to Small Pikin?"} <button type="button" onClick={()=>{setMode(mode==="signup"?"signin":"signup");setError("");setMessage("");}} style={{ border: 0, background: "none", color: "#8d5576", fontWeight: 700, cursor: "pointer" }}>{mode==="signup"?"Sign in":"Create account"}</button></>}</p>
        <p style={{ color: "#a397a5", fontSize: 10, lineHeight: 1.6, textAlign: "center" }}>Email verification is required. Your experiences are private unless you choose to share them.</p>
      </section>
    </main>
  );
}

const field = { width: "100%", padding: "14px 15px", borderRadius: 12, border: "1px solid rgba(76,40,95,.17)", background: "#fff", color: "#211a2b", outlineColor: "#9a6680" } as const;
