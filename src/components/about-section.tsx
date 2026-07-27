"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { skills, education } from "@/data/portfolio"
import { fadeInUp, scaleIn, staggerContainer } from "@/lib/utils"
import {
  Bot,
  Cloud,
  Code2,
  Database,
  Figma,
  GitBranch,
  GraduationCap,
  Layers3,
  Server,
  Smartphone,
  Workflow,
} from "lucide-react"

const categoryIcons = {
  Frontend: Code2,
  Backend: Server,
  Database,
  DevOps: Cloud,
  Mobile: Smartphone,
  Design: Figma,
  "Version Control & Testing": GitBranch,
  "AI & Data": Bot,
}

const strengths = [
  {
    icon: Bot,
    title: "AI & LLM Integration",
    description:
      "I build cost-optimized AI pipelines and autonomous agents using LangChain, Gemini, and Langfuse, integrating LLMs into production-grade platforms.",
  },
  {
    icon: Layers3,
    title: "Component Architecture",
    description:
      "I build reusable React and Next.js components with a focus on maintainability, accessibility, and responsive behavior.",
  },
  {
    icon: Workflow,
    title: "Production Delivery",
    description:
      "I work comfortably across Agile workflows, CMS integrations, REST APIs, testing, and deployment pipelines.",
  },
  {
    icon: Code2,
    title: "UI Engineering",
    description:
      "I care about interfaces that feel clean, fast, and practical for real users, not just impressive in a screenshot.",
  },
]

export default function About() {
  const skillsByCategory = skills.reduce((acc, skill) => {
    if (!acc[skill.category]) {
      acc[skill.category] = []
    }
    acc[skill.category].push(skill)
    return acc
  }, {} as Record<string, typeof skills>)

  return (
    <section id="about" className="relative bg-black py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.14 }}
          className="space-y-14"
        >
          <motion.div variants={fadeInUp} className="mx-auto max-w-3xl text-center">
            <Badge className="mb-5 border-emerald-400/25 bg-emerald-400/10 px-4 py-1.5 text-sm text-emerald-200">
              About
            </Badge>
            <h2 className="text-3xl font-bold tracking-normal text-white sm:text-4xl lg:text-5xl">
              AI-powered engineer with full-stack range
            </h2>
            <p className="mt-5 text-base leading-8 text-gray-300 sm:text-lg">
              I integrate LLMs into robust platforms, build polished frontend experiences,
              and deliver scalable solutions from pipeline to pixel.
            </p>
          </motion.div>

          <motion.div variants={staggerContainer} className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {strengths.map((item) => {
              const Icon = item.icon
              return (
                <motion.div key={item.title} variants={scaleIn}>
                  <Card className="h-full border-white/10 bg-white/[0.04]">
                    <CardContent className="p-6">
                      <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-lg border border-emerald-400/20 bg-emerald-400/10 text-emerald-300">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                      <p className="mt-3 text-sm leading-7 text-gray-300">{item.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </motion.div>

          <motion.div variants={fadeInUp} className="space-y-7">
            <div className="max-w-3xl">
              <h3 className="text-2xl font-bold text-white sm:text-3xl">Technical Skills</h3>
              <p className="mt-3 text-gray-300">
                The main tools I use across product interfaces, API-driven features,
                testing, CMS work, and deployment.
              </p>
            </div>

            <div className="grid gap-4 lg:grid-cols-2">
              {Object.entries(skillsByCategory).map(([category, categorySkills]) => {
                const IconComponent = categoryIcons[category as keyof typeof categoryIcons]
                return (
                  <motion.div key={category} variants={fadeInUp}>
                    <Card className="h-full border-white/10 bg-gray-950/70">
                      <CardContent className="p-6">
                        <div className="mb-5 flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-emerald-300">
                            <IconComponent className="h-5 w-5" />
                          </div>
                          <h4 className="text-lg font-semibold text-white">{category}</h4>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {categorySkills.map((skill) => (
                            <Badge
                              key={skill.name}
                              variant="outline"
                              className="border-white/10 bg-white/[0.04] px-3 py-1.5 text-sm font-medium text-gray-200"
                            >
                              {skill.name}
                            </Badge>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>

          <motion.div variants={fadeInUp} className="space-y-7">
            <div className="max-w-3xl">
              <h3 className="text-2xl font-bold text-white sm:text-3xl">Education</h3>
              <p className="mt-3 text-gray-300">
                Academic background with a computer science foundation and practical
                coursework across systems, data, web, and cloud.
              </p>
            </div>

            <div className="grid gap-4">
              {education.map((edu) => (
                <motion.div key={edu.id} variants={scaleIn}>
                  <Card className="border-white/10 bg-white/[0.04]">
                    <CardContent className="p-6">
                      <div className="flex flex-col gap-5 md:flex-row md:items-start">
                        <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg border border-sky-400/20 bg-sky-400/10 text-sky-300">
                          <GraduationCap className="h-6 w-6" />
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex flex-col gap-2 lg:flex-row lg:items-start lg:justify-between">
                            <div>
                              <h4 className="text-xl font-semibold text-white">
                                {edu.degree} in {edu.field}
                              </h4>
                              <p className="mt-1 font-medium text-emerald-300">{edu.institution}</p>
                            </div>
                            <div className="text-sm text-gray-400 lg:text-right">
                              <p>{edu.duration}</p>
                              <p>{edu.location}</p>
                            </div>
                          </div>

                          <div className="mt-4 flex flex-wrap gap-2">
                            {edu.gpa && (
                              <Badge className="border-white/10 bg-white/[0.04] text-gray-200">
                                GPA: {edu.gpa}
                              </Badge>
                            )}
                            {edu.coursework.slice(0, 6).map((course) => (
                              <Badge
                                key={course}
                                variant="outline"
                                className="border-white/10 bg-gray-950 text-gray-300"
                              >
                                {course}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
