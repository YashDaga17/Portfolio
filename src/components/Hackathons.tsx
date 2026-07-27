'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { hackathons } from '@/data/portfolio'
import { 
  Trophy, 
  Calendar, 
  MapPin, 
  Users, 
  Github, 
  ExternalLink, 
  Play,
  Award,
  Zap,
  Target,
  Clock,
  Globe
} from 'lucide-react'
import { fadeInUp, staggerContainer } from '@/lib/utils'

const awardCount = hackathons.filter((hackathon) =>
  Boolean(hackathon.award) || /winner|prize|runner/i.test(hackathon.position)
).length

const latestAwardYear = hackathons[0]?.date?.split('-')[0] ?? 'Recent'

const hackathonStats = [
  { value: `${hackathons.length}`, label: 'Featured Events' },
  { value: `${awardCount}`, label: 'Awarded Builds' },
  { value: `${new Set(hackathons.map((hackathon) => hackathon.type)).size}`, label: 'Formats' },
  { value: latestAwardYear, label: 'Latest Award' },
]

const getAwardBadge = (position: string, award?: string) => {
  const normalized = `${position} ${award ?? ''}`.toLowerCase()

  if (normalized.includes('runner') || normalized.includes('3rd') || normalized.includes('third')) {
    return {
      label: award ?? '3rd Place',
      className: 'bg-amber-600 text-white',
      icon: Award,
    }
  }

  if (normalized.includes('2nd') || normalized.includes('second')) {
    return {
      label: award ?? '2nd Place',
      className: 'bg-slate-500 text-white',
      icon: Award,
    }
  }

  if (normalized.includes('1st') || normalized.includes('first') || normalized.includes('winner')) {
    return {
      label: award ?? 'Winner',
      className: 'bg-yellow-600 text-white',
      icon: Trophy,
    }
  }

  return {
    label: position,
    className: 'bg-blue-600 text-white',
    icon: Target,
  }
}

export default function Hackathons() {
  const [displayCount, setDisplayCount] = useState(2)
  const itemsPerPage = 1

  const displayedHackathons = hackathons.slice(0, displayCount)
  const hasMore = displayCount < hackathons.length

  const handleViewMore = () => {
    setDisplayCount(prev => Math.min(prev + itemsPerPage, hackathons.length))
  }

  return (
    <section id="hackathons" className="bg-black px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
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
            Hackathon Achievements
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="mx-auto mb-8 max-w-2xl text-base leading-8 text-gray-300 sm:text-lg"
          >
            Rapid product builds, clear technical ownership, and award-winning
            outcomes across AI, Web3, healthcare, and mobile ideas.
          </motion.p>

          {/* Stats */}
          <motion.div
            variants={fadeInUp}
            className="mx-auto grid max-w-2xl grid-cols-2 gap-4 md:grid-cols-4"
          >
            {hackathonStats.map((stat) => (
              <div key={stat.label} className="rounded-lg border border-white/10 bg-white/[0.04] p-4 text-center">
                <div className="mb-1 text-2xl font-bold text-white">{stat.value}</div>
                <div className="text-xs font-medium uppercase tracking-wide text-gray-400">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {displayedHackathons.map((hackathon) => (
            <div key={hackathon.id}>
              <Card className="group h-full overflow-hidden border-white/10 bg-white/[0.04] transition-all duration-500 hover:border-white/20">
                {/* Header */}
                <div className="bg-gradient-to-br from-gray-900 to-gray-950 p-6">
                  {/* Award Badge */}
                  {(() => {
                    const badge = getAwardBadge(hackathon.position, hackathon.award)
                    const Icon = badge.icon
                    return (
                      <div className="mb-5 flex justify-end">
                        <Badge className={badge.className}>
                          <Icon className="mr-1 h-3 w-3" />
                          {badge.label}
                        </Badge>
                      </div>
                    )
                  })()}

                  <div className="space-y-3">
                    <h3 className="text-2xl font-bold text-white group-hover:text-gray-300 transition-colors">
                      {hackathon.name}
                    </h3>
                    <div className="text-gray-300 font-medium">
                      Organized by {hackathon.organizer}
                    </div>
                  </div>
                </div>

                <div className="space-y-6 p-6">
                  {/* Event Details */}
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center gap-2 text-gray-300">
                      <Calendar className="w-4 h-4 text-gray-400" />
                      <span>{hackathon.date}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-300">
                      <Clock className="w-4 h-4 text-gray-400" />
                      <span>{hackathon.duration}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-300">
                      <MapPin className="w-4 h-4 text-gray-400" />
                      <span>{hackathon.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-300">
                      {hackathon.type === 'Online' ? (
                        <Globe className="w-4 h-4 text-gray-400" />
                      ) : (
                        <Users className="w-4 h-4 text-gray-400" />
                      )}
                      <span>{hackathon.type}</span>
                    </div>
                  </div>

                  {/* Project Details */}
                  <div className="space-y-4">
                    <div>
                      <h4 className="text-lg font-semibold text-white mb-2 flex items-center gap-2">
                        <Zap className="w-5 h-5 text-yellow-500" />
                        {hackathon.project.title}
                      </h4>
                      <p className="text-gray-300 leading-relaxed">
                        {hackathon.project.description}
                      </p>
                    </div>

                    {/* Technologies */}
                    <div className="space-y-2">
                      <h5 className="text-sm font-semibold text-gray-300 uppercase tracking-wide">
                        Tech Stack
                      </h5>
                      <div className="flex flex-wrap gap-2">
                        {hackathon.project.technologies.map((tech) => (
                          <Badge
                            key={tech}
                            variant="secondary"
                            className="bg-gray-950 text-xs text-gray-300"
                          >
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Team Size */}
                    <div className="flex items-center gap-2 text-gray-300">
                      <Users className="w-4 h-4 text-gray-400" />
                      <span className="text-sm">Team of {hackathon.teamSize} members</span>
                    </div>
                  </div>

                  {/* Highlights */}
                  <div className="space-y-3">
                    <h5 className="text-sm font-semibold text-gray-300 uppercase tracking-wide">
                      Key Highlights
                    </h5>
                    <ul className="space-y-2">
                      {hackathon.highlights.slice(0, 3).map((highlight, index) => (
                        <li
                          key={index}
                          className="flex items-start gap-3 text-gray-300 text-sm"
                        >
                          <div className="w-2 h-2 rounded-full bg-yellow-500 mt-2 flex-shrink-0" />
                          <span className="leading-relaxed">{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3 pt-4 border-t border-gray-700/50">
                    {hackathon.project.github && (
                      <Button
                        asChild
                        variant="outline"
                        size="sm"
                        className="flex-1 border-white/10 bg-transparent text-gray-300 hover:bg-white/[0.08]"
                      >
                        <a
                          href={hackathon.project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Github className="w-4 h-4 mr-2" />
                          Code
                        </a>
                      </Button>
                    )}
                    {hackathon.project.demo && (
                      <Button
                        asChild
                        size="sm"
                        className="flex-1 bg-white text-black hover:bg-gray-200"
                      >
                        <a
                          href={hackathon.project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <ExternalLink className="w-4 h-4 mr-2" />
                          Demo
                        </a>
                      </Button>
                    )}
                    {hackathon.project.devpost && (
                      <Button
                        asChild
                        size="sm"
                        className="flex-1 bg-blue-600 text-white hover:bg-blue-700"
                      >
                        <a
                          href={hackathon.project.devpost}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Play className="w-4 h-4 mr-2" />
                          Devpost
                        </a>
                      </Button>
                    )}
                  </div>
                </div>
              </Card>
            </div>
          ))}
        </div>

        {/* View More Button */}
        {hasMore && (
          <div className="text-center mt-12">
            <Button
              onClick={handleViewMore}
              variant="outline"
              className="bg-transparent border-gray-600 text-gray-300 hover:bg-gray-800 active:bg-gray-800 px-6 sm:px-8 py-3 touch-manipulation text-sm sm:text-base"
            >
              View More Hackathons ({hackathons.length - displayCount} remaining)
            </Button>
          </div>
        )}

        {/* Call to Action */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-16 rounded-lg border border-white/10 bg-white/[0.04] p-8 text-center"
        >
          <Trophy className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-white mb-4">
            Built under pressure, shaped for users
          </h3>
          <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
            These projects reflect how I break down ambiguous ideas quickly,
            align a team around the core experience, and ship a working demo.
          </p>
          <Button
            asChild
            className="bg-white text-black hover:bg-gray-200"
          >
            <a href="#contact">
              Let&apos;s Collaborate
              <Zap className="w-4 h-4 ml-2" />
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
