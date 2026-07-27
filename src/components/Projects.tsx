'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { projects } from '@/data/portfolio'
import { 
  Github, 
  ExternalLink, 
  Play, 
  Filter,
  Star,
  Code,
  Lightbulb,
  Target,
  TrendingUp
} from 'lucide-react'
import { fadeInUp, staggerContainer, scaleIn } from '@/lib/utils'

const categories = ['All', ...Array.from(new Set(projects.map((project) => project.category)))]

const categoryStyles: Record<string, string> = {
  'AI Platform': 'from-emerald-500/20 via-sky-500/10 to-gray-950',
  'Client Build': 'from-amber-500/20 via-emerald-500/10 to-gray-950',
  'Developer Tool': 'from-violet-500/20 via-sky-500/10 to-gray-950',
  'Web App': 'from-sky-500/20 via-emerald-500/10 to-gray-950',
  'Mobile App': 'from-rose-500/20 via-amber-500/10 to-gray-950',
  Other: 'from-gray-700/30 via-gray-800/30 to-gray-950',
}

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [displayCount, setDisplayCount] = useState(6)
  const itemsPerPage = 3

  const filteredProjects = projects.filter(project => 
    selectedCategory === 'All' || project.category === selectedCategory
  )

  const displayedProjects = filteredProjects.slice(0, displayCount)
  const hasMore = displayCount < filteredProjects.length

  const handleViewMore = () => {
    setDisplayCount(prev => Math.min(prev + itemsPerPage, filteredProjects.length))
  }

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category)
    setDisplayCount(6) // Reset display count when category changes
  }

  return (
    <section id="projects" className="bg-[#080808] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
      <div className="max-w-7xl mx-auto">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="text-center mb-16"
        >
          <motion.h2
            variants={fadeInUp}
            className="mb-4 text-3xl font-bold tracking-normal text-white sm:text-4xl md:text-5xl"
          >
            Selected Projects
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="mx-auto mb-8 max-w-2xl text-base leading-8 text-gray-300 sm:text-lg"
          >
            Product-focused builds across web apps, AI tooling, utility interfaces,
            and client-facing pages.
          </motion.p>

          {/* Category Filter */}
          <motion.div
            variants={fadeInUp}
            className="flex flex-wrap justify-center gap-3"
          >
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => handleCategoryChange(category)}
                className={`inline-flex items-center rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                  selectedCategory === category
                    ? 'bg-white text-black'
                    : 'border border-white/10 bg-white/[0.04] text-gray-300 hover:bg-white/[0.08]'
                }`}
              >
                <Filter className="w-3 h-3 inline mr-2" />
                {category}
              </button>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {displayedProjects.map((project) => (
            <motion.div key={project.id} variants={scaleIn}>
              <Card className="group h-full overflow-hidden border-white/10 bg-white/[0.04] transition-all duration-500 hover:border-white/20">
                {/* Project Image */}
                <div className="relative overflow-hidden aspect-video bg-gray-800">
                  <div className={`absolute inset-0 flex flex-col justify-between bg-gradient-to-br ${categoryStyles[project.category] ?? categoryStyles.Other} p-5`}>
                    <div className="flex items-center justify-between">
                      <Code className="h-9 w-9 text-white/70" />
                      <span className="rounded-lg border border-white/10 bg-black/20 px-3 py-1 text-xs font-medium text-gray-200">
                        {project.technologies[0]}
                      </span>
                    </div>
                    <div>
                      <p className="text-sm font-medium uppercase tracking-wide text-gray-400">
                        {project.category}
                      </p>
                      <p className="mt-2 line-clamp-2 text-2xl font-bold text-white">
                        {project.title}
                      </p>
                    </div>
                  </div>
                  
                  {/* Status Badge */}
                  <div className="absolute top-4 left-4">
                    <Badge 
                      variant={project.status === 'Completed' ? 'default' : 'secondary'}
                      className={`${
                        project.status === 'Completed' 
                          ? 'bg-green-600 text-white' 
                          : 'bg-blue-600 text-white'
                      }`}
                    >
                      {project.status}
                    </Badge>
                  </div>

                  {/* Highlighted Badge */}
                  {project.highlighted && (
                    <div className="absolute top-4 right-4">
                      <Badge className="bg-yellow-600 text-white">
                        <Star className="w-3 h-3 mr-1" />
                        Highlight
                      </Badge>
                    </div>
                  )}

                  {/* Overlay with Links */}
                  <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-lg bg-white/20 p-3 transition-colors hover:bg-white/30"
                      >
                        <Github className="w-5 h-5 text-white" />
                      </a>
                    )}
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-lg bg-white/20 p-3 transition-colors hover:bg-white/30"
                      >
                        <ExternalLink className="w-5 h-5 text-white" />
                      </a>
                    )}
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-lg bg-white/20 p-3 transition-colors hover:bg-white/30"
                      >
                        <Play className="w-5 h-5 text-white" />
                      </a>
                    )}
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  {/* Project Header */}
                  <div className="space-y-2">
                    <div className="flex items-start justify-between">
                      <h3 className="text-xl font-bold text-white transition-colors group-hover:text-gray-300">
                        {project.title}
                      </h3>
                      <Badge variant="outline" className="border-white/10 bg-gray-950 text-xs text-gray-300">
                        {project.category}
                      </Badge>
                    </div>
                    <p className="text-gray-300 leading-relaxed line-clamp-3">
                      {project.description}
                    </p>
                  </div>

                  {/* Technologies */}
                  <div className="space-y-2">
                    <h4 className="text-sm font-semibold text-gray-300 uppercase tracking-wide">
                      Tech Stack
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.slice(0, 4).map((tech) => (
                        <Badge
                          key={tech}
                          variant="secondary"
                          className="bg-gray-950 text-xs text-gray-300"
                        >
                          {tech}
                        </Badge>
                      ))}
                      {project.technologies.length > 4 && (
                        <Badge
                          variant="secondary"
                          className="bg-gray-800 text-xs text-gray-400"
                        >
                          +{project.technologies.length - 4} more
                        </Badge>
                      )}
                    </div>
                  </div>

                  {/* Key Features */}
                  {project.features && (
                    <div className="space-y-2">
                      <h4 className="text-sm font-semibold text-gray-300 flex items-center gap-2">
                        <Lightbulb className="w-4 h-4" />
                        Key Features
                      </h4>
                      <ul className="space-y-1">
                        {project.features.slice(0, 3).map((feature, index) => (
                          <li key={index} className="text-sm text-gray-400 flex items-start gap-2">
                            <div className="w-1 h-1 rounded-full bg-gray-500 mt-2 flex-shrink-0" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Impact */}
                  {project.impact && (
                    <div className="pt-3 border-t border-gray-700/50">
                      <div className="flex items-start gap-2">
                        <TrendingUp className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                        <p className="text-sm text-gray-300 font-medium">
                          {project.impact}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="pt-4 flex gap-3">
                    {project.github && (
                      <Button
                        asChild
                        variant="outline"
                        size="sm"
                        className="flex-1 border-white/10 bg-transparent text-gray-300 hover:bg-white/[0.08]"
                      >
                        <a href={project.github} target="_blank" rel="noopener noreferrer">
                          <Github className="w-4 h-4 mr-2" />
                          Code
                        </a>
                      </Button>
                    )}
                    {project.live && (
                      <Button
                        asChild
                        size="sm"
                        className="flex-1 bg-white text-black hover:bg-gray-200"
                      >
                        <a href={project.live} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="w-4 h-4 mr-2" />
                          Live Demo
                        </a>
                      </Button>
                    )}
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* View More Button */}
        {hasMore && (
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Button
              onClick={handleViewMore}
              variant="outline"
              className="bg-transparent border-gray-600 text-gray-300 hover:bg-gray-800 active:bg-gray-800 px-6 sm:px-8 py-3 touch-manipulation text-sm sm:text-base"
            >
              View More Projects ({filteredProjects.length - displayCount} remaining)
            </Button>
          </motion.div>
        )}

        {/* Call to Action */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-16 rounded-lg border border-white/10 bg-white/[0.04] p-8 text-center"
        >
          <h3 className="text-2xl font-bold text-white mb-4">
            Want to see how I approach product work?
          </h3>
          <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
            The strongest projects here combine clear interfaces, practical APIs,
            deployment discipline, and a bias toward shipping usable features.
          </p>
          <Button
            asChild
            className="bg-white text-black hover:bg-gray-200"
          >
            <a href="#contact">
              Contact Me
              <Target className="w-4 h-4 ml-2" />
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
