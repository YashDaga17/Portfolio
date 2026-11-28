"use client"

import { FormEvent, useState } from "react"
import { Terminal as TerminalIcon } from "lucide-react"
import { personalInfo } from "@/data/portfolio"

type Props = { onNavigate: (id: string) => void }

export default function PortfolioTerminal({ onNavigate }: Props) {
  const [value, setValue] = useState("")
  const [history, setHistory] = useState(["yash@portfolio:~$ boot experience.exe", "system online · guide character loaded · 5 chapters ready", "type 'help' to see available commands"])
  const submit = (event: FormEvent) => { event.preventDefault(); const command = value.trim().toLowerCase(); const output: Record<string, string[]> = { help: ["about      — meet Yash", "projects   — inspect the work", "wins       — open hackathon achievements", "journey    — open experience timeline", "skills     — inspect the toolkit", "contact    — open email + booking", "play       — jump into the 3D studio", "clear      — clear the terminal"], about: [`${personalInfo.name} / ${personalInfo.title} / ${personalInfo.location}`, personalInfo.description], projects: ["opening the project archive →"], wins: ["opening the trophy room →"], journey: ["opening the experience timeline →"], skills: ["opening the toolkit →"], contact: [`email: ${personalInfo.email}`, "booking: topmate.io/yash_daga17"], play: ["studio ready · use WASD / arrow keys to move the guide"] }; if (command === "clear") setHistory([]); else { setHistory((items) => [...items, `yash@portfolio:~$ ${value}`, ...(output[command] ?? ["command not found · type help"])].slice(-18)); if (["projects", "wins", "journey", "skills", "contact", "play"].includes(command)) onNavigate(command === "play" ? "world" : command === "skills" ? "journey" : command) } setValue("") }
  return <div className="terminal-panel" role="region" aria-label="Interactive portfolio terminal"><div className="terminal-title"><span className="terminal-dots"><i /><i /><i /></span><span><TerminalIcon size={13} /> yash@portfolio</span><b>LIVE</b></div><div className="terminal-lines" aria-live="polite">{history.map((line, index) => <p key={`${line}-${index}`} className={line.includes("$") ? "terminal-command" : ""}>{line}</p>)}<form onSubmit={submit}><span>yash@portfolio:~$</span><input value={value} onChange={(event) => setValue(event.target.value)} aria-label="Portfolio terminal command" autoComplete="off" /><i /></form></div></div>
}
