"use client"

import { useState } from "react"
import { ArrowUpRight, Award, BriefcaseBusiness, Compass, Heart, Map, Menu, X } from "lucide-react"

const stops = [
  { id: "projects", label: "See the projects", Icon: BriefcaseBusiness },
  { id: "world", label: "Visit the 3D studio", Icon: Compass },
  { id: "journey", label: "Explore my journey", Icon: Map },
  { id: "wins", label: "See the achievements", Icon: Award },
  { id: "contact", label: "Say hello", Icon: Heart },
]

const notes: Record<string, string> = {
  home: "Hi, I’m Auri! Want a little tour? Pick a stop below.",
  world: "Three glowing stops tell the story behind my work. Click a sign, or walk close and press F. Finish the route to meet me.",
  projects: "These are the builds behind the story. Open one to see the work and details.",
  wins: "A few moments where the team and the idea came together.",
  journey: "Here’s where I’ve worked and what I’ve learned along the way.",
  contact: "Have a fun idea or a tricky problem? I’d love to hear about it.",
}

export default function PortfolioPet({ chapter, onNavigate }: { chapter: string; onNavigate: (id: string) => void }) {
  const [open, setOpen] = useState(false)

  return <aside className={`portfolio-pet ${open ? "is-open" : ""}`} aria-label="Auri portfolio guide">
    {open && <div className="pet-chat" id="pet-chat">
      <div className="pet-chat-heading"><span><i /> AURI / YOUR GUIDE</span><button onClick={() => setOpen(false)} aria-label="Close Auri guide"><X size={14} /></button></div>
      <p>{notes[chapter] ?? notes.home}</p>
      <nav aria-label="Quick navigation">
        {stops.map(({ id, label, Icon }) => <button key={id} onClick={() => { setOpen(false); onNavigate(id) }}><Icon size={14} /><span>{label}</span><ArrowUpRight size={12} /></button>)}
      </nav>
    </div>}
    <button className="pet-toggle" aria-label={open ? "Close Auri guide" : "Open Auri guide"} aria-expanded={open} aria-controls="pet-chat" onClick={() => setOpen((value) => !value)}>
      <span className="pet-spark pet-spark-one">✦</span><span className="pet-spark pet-spark-two">·</span>
      <svg className="pet-character" viewBox="0 0 100 96" role="img" aria-label="Auri the little green guide">
        <path className="pet-leaf" d="M49 23C42 12 43 4 48 2c8 4 10 11 4 21M52 19c2-10 8-14 13-11 1 7-4 12-12 15" />
        <path className="pet-body" d="M18 53c0-18 13-30 32-30s32 12 32 30c0 10 6 14 3 23-2 6-10 7-17 2-10 6-27 6-37 0-7 5-15 4-17-2-3-9 4-13 4-23Z" />
        <path className="pet-foot" d="M22 74c-10 0-15 5-13 9 2 4 14 4 22 0M78 74c10 0 15 5 13 9-2 4-14 4-22 0" />
        <ellipse className="pet-eye-white" cx="37" cy="49" rx="8" ry="10" /><ellipse className="pet-eye-white" cx="63" cy="49" rx="8" ry="10" />
        <circle className="pet-eye" cx="39" cy="51" r="4" /><circle className="pet-eye" cx="65" cy="51" r="4" />
        <circle className="pet-blush" cx="25" cy="63" r="5" /><circle className="pet-blush" cx="75" cy="63" r="5" />
        <path className="pet-smile" d="M44 64c3 5 9 5 12 0" />
      </svg>
      <span className="pet-toggle-label">{open ? "Auri" : "Need a hand?"}</span><Menu size={14} aria-hidden="true" />
    </button>
  </aside>
}
