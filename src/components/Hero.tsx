"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import {
  ArrowRight,
  BriefcaseBusiness,
  Code2,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
  Trophy,
  Twitter,
} from "lucide-react"
import { personalInfo } from "@/data/portfolio"
import { getAssetPath } from "@/lib/config"

const roles = [
  "AI Engineer & LLM Integrator",
  "React + Next.js Developer",
  "TypeScript & Python Engineer",
  "Full-Stack Web Developer",
]

const heroStats = [
  {
    label: "Years experience",
    value: personalInfo.stats.experience,
    icon: BriefcaseBusiness,
    className: "border-emerald-500/20 bg-emerald-500/10 text-emerald-300",
  },
  {
    label: "Projects built",
    value: personalInfo.stats.projects,
    icon: Code2,
    className: "border-sky-500/20 bg-sky-500/10 text-sky-300",
  },
  {
    label: "Core technologies",
    value: personalInfo.stats.technologies,
    icon: Sparkles,
    className: "border-violet-500/20 bg-violet-500/10 text-violet-300",
  },
  {
    label: "Hackathon wins",
    value: personalInfo.stats.contributions,
    icon: Trophy,
    className: "border-amber-500/20 bg-amber-500/10 text-amber-300",
  },
]

const socialLinks = [
  { icon: Github, href: personalInfo.social.github, label: "GitHub" },
  { icon: Linkedin, href: personalInfo.social.linkedin, label: "LinkedIn" },
  { icon: Twitter, href: personalInfo.social.twitter, label: "X" },
]

export default function Hero() {
  const [currentRole, setCurrentRole] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRole((prev) => (prev + 1) % roles.length)
    }, 3200)

    return () => clearInterval(interval)
  }, [])

  return (
    <section className="relative min-h-[calc(100vh-4rem)] overflow-hidden bg-[#050505]">
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.045)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:linear-gradient(to_bottom,black,transparent_92%)]" />
      <div className="absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent" />

      <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.08fr_0.92fr] lg:px-8 lg:py-20">
        <motion.div
          className="mx-auto max-w-3xl space-y-8 text-center lg:mx-0 lg:text-left"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1.5 text-sm font-medium text-emerald-200">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                Building production web experiences
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-sm text-gray-300">
                <MapPin className="h-3.5 w-3.5" />
                Bengaluru, India
              </span>
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl font-bold leading-tight tracking-normal text-white sm:text-5xl lg:text-6xl">
                {personalInfo.name}
              </h1>
              <div className="flex min-h-11 items-center justify-center lg:justify-start">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={currentRole}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -16 }}
                    transition={{ duration: 0.45, ease: "easeOut" }}
                    className="text-2xl font-semibold text-gray-200 sm:text-3xl"
                  >
                    {roles[currentRole]}
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>

            <p className="mx-auto max-w-2xl text-base leading-8 text-gray-300 sm:text-lg lg:mx-0">
              {personalInfo.description}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {heroStats.map((stat) => {
              const Icon = stat.icon
              return (
                <div
                  key={stat.label}
                  className={`rounded-lg border p-4 text-left ${stat.className}`}
                >
                  <Icon className="mb-3 h-5 w-5" />
                  <div className="text-2xl font-bold text-white">{stat.value}</div>
                  <div className="mt-1 text-xs font-medium uppercase tracking-wide text-gray-400">
                    {stat.label}
                  </div>
                </div>
              )
            })}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href="#projects"
              className="group inline-flex items-center justify-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-black transition hover:bg-gray-200"
            >
              View Projects
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </a>
            <a
              href={personalInfo.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-gray-200 transition hover:border-white/30 hover:bg-white/[0.08]"
            >
              <Download className="h-4 w-4" />
              Resume
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/15 px-6 py-3 text-sm font-semibold text-gray-200 transition hover:border-emerald-400/40 hover:bg-emerald-400/10"
            >
              <Mail className="h-4 w-4" />
              Contact
            </a>
          </div>

          <div className="flex items-center justify-center gap-3 pt-1 lg:justify-start">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-gray-400 transition hover:border-white/25 hover:bg-white/[0.08] hover:text-white"
              >
                <social.icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="mx-auto w-full max-w-md lg:mx-0 lg:justify-self-end"
          initial={{ opacity: 0, x: 36 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.15, duration: 0.7, ease: "easeOut" }}
        >
          <div className="rounded-lg border border-white/10 bg-white/[0.04] p-4 shadow-2xl shadow-black/40 backdrop-blur">
            <div className="overflow-hidden rounded-lg border border-white/10 bg-gray-950">
              <Image
                src={getAssetPath(personalInfo.avatar)}
                alt={personalInfo.name}
                width={520}
                height={620}
                className="aspect-[4/5] h-auto w-full object-cover object-top"
                priority
              />
            </div>

            <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-lg font-semibold text-white">{personalInfo.title}</p>
                <p className="mt-1 text-sm text-gray-400">{personalInfo.subtitle}</p>
              </div>
              {/* <div className="rounded-lg border border-emerald-400/20 bg-emerald-400/10 px-3 py-2 text-sm font-medium text-emerald-200">
                Product-focused UI
              </div> */}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
