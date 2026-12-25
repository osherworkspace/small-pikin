import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import GalleryWorld from "@/components/experience/GalleryWorld";
import FauxeeyahBirthday from "@/components/experience/FauxeeyahBirthday";

export default async function SharedExperiencePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (slug === "fauxeeyah-birthday") {
    return <main className="experience-shell fauxeeyah-shell">
      <header className="experience-topbar">
        <Link href="/" className="brand"><span className="brand-mark">s</span><span>small pikin<span style={{color:"#e7a9bd"}}>.</span></span></Link>
        <Link href="/" className="btn btn-quiet" style={{color:"white",borderColor:"rgba(255,255,255,.25)",background:"rgba(255,255,255,.08)"}}><ArrowLeft size={14}/> Exit experience</Link>
      </header>
      <FauxeeyahBirthday />
    </main>;
  }
  return <main className="experience-shell">
    <header className="experience-topbar">
      <Link href="/" className="brand"><span className="brand-mark">s</span><span>small pikin<span style={{color:"#e7a9bd"}}>.</span></span></Link>
      <Link href="/" className="btn btn-quiet" style={{color:"white",borderColor:"rgba(255,255,255,.25)",background:"rgba(255,255,255,.08)"}}><ArrowLeft size={14}/> Exit experience</Link>
    </header>
    <GalleryWorld />
    {slug !== "demo" && <div style={{position:"absolute",left:14,bottom:12,color:"rgba(255,255,255,.38)",fontSize:10}}>Preview route · {slug}</div>}
  </main>;
}
