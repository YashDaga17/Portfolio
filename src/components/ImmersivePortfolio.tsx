"use client"

import { useCallback, useEffect, useState } from "react"
import { ChevronRight, Command, Menu, Move3D, ArrowUpRight } from "lucide-react"
import { personalInfo } from "@/data/portfolio"
import InteractiveWorld from "@/components/InteractiveWorld"
import PortfolioTerminal from "@/components/PortfolioTerminal"
import PortfolioPet from "@/components/PortfolioPet"
import { AchievementGallery, ContactPanel, Journey, ProjectArchive } from "@/components/PortfolioContent"

const navigation = [["world", "WORLD"], ["projects", "WORK"], ["wins", "WINS"], ["journey", "JOURNEY"], ["contact", "CONTACT"]]

export default function ImmersivePortfolio() {
  const [artifact, setArtifact] = useState(0); const [menuOpen, setMenuOpen] = useState(false); const [chapter, setChapter] = useState("home"); const [jumpOpen, setJumpOpen] = useState(false)
  const [localTime, setLocalTime] = useState("")
  const selectArtifact = useCallback((index: number) => setArtifact(index), [])
  const navigate = useCallback((id: string) => { const target = id === "world" ? "world" : id; document.getElementById(target)?.scrollIntoView({ behavior: "smooth" }) }, [])
  useEffect(() => { const sections = ["home", "world", "projects", "wins", "journey", "contact"]; const onScroll = () => { const visible = sections.find((id) => { const node = document.getElementById(id); return node && node.getBoundingClientRect().top < window.innerHeight * .4 && node.getBoundingClientRect().bottom > 120 }); if (visible) setChapter(visible) }; window.addEventListener("scroll", onScroll, { passive: true }); return () => window.removeEventListener("scroll", onScroll) }, [])
  useEffect(() => { const onKey = (event: KeyboardEvent) => { if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") { event.preventDefault(); setJumpOpen((open) => !open) } if (event.key === "Escape") setJumpOpen(false) }; window.addEventListener("keydown", onKey); return () => window.removeEventListener("keydown", onKey) }, [])
  useEffect(() => { const update = () => setLocalTime(new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true }).format(new Date())); update(); const timer = window.setInterval(update, 1000); return () => window.clearInterval(timer) }, [])
  const jump = (id: string) => { setJumpOpen(false); setMenuOpen(false); navigate(id) }
  return <main className="portfolio-v3">
    <header className="portfolio-nav"><a className="portfolio-logo" href="#home"><span className="logo-mark" aria-hidden="true" /> YASH / DAGA</a><nav className={menuOpen ? "open" : ""}>{navigation.map(([id, label]) => <a href={`#${id}`} key={id} className={chapter === id ? "active" : ""} onClick={() => setMenuOpen(false)}>{label}</a>)}</nav><button className="jump-trigger" onClick={() => setJumpOpen(true)}>Jump to <kbd><Command size={12} /> K</kbd></button><a className="available-pill" href="#contact"><i /> available for work</a><button className="mobile-menu" onClick={() => setMenuOpen((value) => !value)} aria-label="Toggle navigation"><Menu size={18} /></button></header>
    {jumpOpen && <div className="jump-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setJumpOpen(false) }}><section className="jump-menu" role="dialog" aria-modal="true" aria-label="Jump to a section"><div className="jump-menu-title"><span>JUMP TO</span><kbd>ESC</kbd></div>{navigation.map(([id, label], index) => <button key={id} onClick={() => jump(id)}><span><small>0{index + 1}</small>{label}</span><ArrowUpRight size={15} /></button>)}</section></div>}
    <section id="home" className="portfolio-hero"><div className="hero-meta">INDEPENDENT BUILDER<br /><span>BLR — INDIA</span></div><div className="hero-layout"><div className="hero-inner"><p className="overline">SOFTWARE ENGINEER · AI SYSTEMS · CREATIVE TECHNOLOGY</p><h1>I build things<br /><em>that think.</em></h1><p className="hero-copy">I&apos;m Yash Daga. I build AI systems and full-stack products, from autonomous agents to interfaces that make complex ideas feel simple.</p><div className="hero-buttons"><a className="primary-button" href="#projects">Explore projects <ChevronRight size={16} /></a><a className="secondary-link" href={personalInfo.resume} target="_blank" rel="noreferrer">View resume <ChevronRight size={14} /></a></div><div className="hero-links"><a href="#projects">things I&apos;ve made <ArrowUpRight size={13} /></a><a href="#journey">a little more about me <ArrowUpRight size={13} /></a></div></div><aside className="hero-console"><div className="console-clock"><span>LOCAL TIME / IST</span><b>{localTime || "--:--:-- --"}</b><small>BENGALURU, INDIA</small></div><PortfolioTerminal onNavigate={navigate} /><a href="#contact" className="console-contact">SAY HI <ArrowUpRight size={15} /></a></aside></div><div className="hero-instruction"><Move3D size={16} /> STEP INTO NAMMA BENGALURU BELOW<br /><span>WASD / ARROWS TO WALK · F TO INTERACT / DRIVE</span></div></section>
    <section id="world" className="world-section"><div className="world-heading"><div><p className="overline">01 / THE WORLD</p><h2>A little story<br /><em>around Bengaluru.</em></h2><p>Explore a small Bengaluru neighborhood, find the work behind each stop, and finish the route to hear my story—from VIT–AP to AI engineering.</p></div><div className="world-status"><span>STORY STATUS</span><b>NAMMA BENGALURU / PLAYABLE</b><small>chapter / {artifact + 1} of 3</small></div></div><div className="world-frame"><InteractiveWorld onArtifact={selectArtifact} /></div></section>
    <ProjectArchive onArtifact={selectArtifact} /><AchievementGallery /><Journey /><ContactPanel />
    <footer className="portfolio-footer"><span>© YASH DAGA</span><span>THREE.JS / WEBGL / NEXT.JS</span><span>BUILT FOR THE CURIOUS</span></footer>
    <PortfolioPet chapter={chapter} onNavigate={navigate} />
  </main>
}
