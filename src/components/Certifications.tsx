'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { certificates } from '@/data/portfolio'
import { 
  Award, 
  Calendar, 
  ExternalLink, 
  CheckCircle,
  BookOpen,
  Shield,
  Code,
  Cloud,
  Database,
  Smartphone
} from 'lucide-react'
import { fadeInUp, staggerContainer, scaleIn } from '@/lib/utils'

const issuerCount = new Set(certificates.map((cert) => cert.issuer)).size
const latestCertificateDate = certificates.map((cert) => cert.date).sort().pop() ?? 'Recent'
const microsoftCertificateCount = certificates.filter((cert) => cert.issuer === 'Microsoft').length

const certificationStats = [
  { value: `${certificates.length}`, label: 'Credentials' },
  { value: `${issuerCount}`, label: 'Issuers' },
  { value: `${microsoftCertificateCount}`, label: 'Microsoft' },
  { value: latestCertificateDate.split('-')[0], label: 'Latest Year' },
]

const getCertIcon = (certName: string) => {
  if (certName.toLowerCase().includes('aws') || certName.toLowerCase().includes('cloud')) {
    return Cloud
  }
  if (certName.toLowerCase().includes('blockchain') || certName.toLowerCase().includes('bitcoin')) {
    return Shield
  }
  if (certName.toLowerCase().includes('docker') || certName.toLowerCase().includes('kubernetes')) {
    return Database
  }
  if (certName.toLowerCase().includes('react') || certName.toLowerCase().includes('frontend')) {
    return Code
  }
  if (certName.toLowerCase().includes('mobile') || certName.toLowerCase().includes('app')) {
    return Smartphone
  }
  return Award
}

export default function Certifications() {
  const [displayCount, setDisplayCount] = useState(6)
  const itemsPerPage = 3

  const displayedCertificates = certificates.slice(0, displayCount)
  const hasMore = displayCount < certificates.length

  const handleViewMore = () => {
    setDisplayCount(prev => Math.min(prev + itemsPerPage, certificates.length))
  }
  return (
    <section id="certifications" className="bg-[#080808] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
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
            Certifications & Credentials
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="mx-auto mb-8 max-w-2xl text-base leading-8 text-gray-300 sm:text-lg"
          >
            Focused learning across Azure, Power Platform, full-stack development,
            analytics, and product-oriented technical skills.
          </motion.p>

          {/* Stats */}
          <motion.div
            variants={fadeInUp}
            className="mx-auto grid max-w-2xl grid-cols-2 gap-4 md:grid-cols-4"
          >
            {certificationStats.map((stat) => (
              <div key={stat.label} className="rounded-lg border border-white/10 bg-white/[0.04] p-4 text-center">
                <div className="mb-1 text-2xl font-bold text-white">{stat.value}</div>
                <div className="text-xs font-medium uppercase tracking-wide text-gray-400">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {displayedCertificates.map((cert) => {
            const IconComponent = getCertIcon(cert.name)
            return (
              <motion.div key={cert.id} variants={scaleIn}>
                <Card className="group h-full overflow-hidden border-white/10 bg-white/[0.04] transition-all duration-500 hover:border-white/20">
                  {/* Certificate Header */}
                  <div className="bg-gradient-to-br from-gray-900 to-gray-950 p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-sky-400/20 bg-sky-400/10">
                        <IconComponent className="w-6 h-6 text-sky-300" />
                      </div>
                      <Badge 
                        variant="outline" 
                        className="border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                      >
                        <CheckCircle className="w-3 h-3 mr-1" />
                        {cert.url || cert.credentialId ? 'Verifiable' : 'Completed'}
                      </Badge>
                    </div>

                    <h3 className="text-lg font-bold text-white group-hover:text-gray-300 transition-colors mb-2 leading-tight">
                      {cert.name}
                    </h3>
                    
                    <div className="text-gray-300 font-medium mb-3">
                      {cert.issuer}
                    </div>

                    <div className="flex items-center gap-2 text-gray-400 text-sm">
                      <Calendar className="w-4 h-4" />
                      <span>{cert.date}</span>
                    </div>
                  </div>

                  <div className="p-6 space-y-4">
                    {/* Credential ID */}
                    {cert.credentialId && (
                      <div className="space-y-1">
                        <p className="text-xs text-gray-400 uppercase tracking-wide">Credential ID</p>
                        <p className="text-sm text-gray-300 font-mono">{cert.credentialId}</p>
                      </div>
                    )}

                    {/* Skills */}
                    <div className="space-y-3">
                      <h4 className="text-sm font-semibold text-gray-300 uppercase tracking-wide flex items-center gap-2">
                        <BookOpen className="w-4 h-4" />
                        Skills Covered
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {cert.skills.map((skill) => (
                          <Badge
                            key={skill}
                            variant="secondary"
                            className="bg-gray-950 text-xs text-gray-300"
                          >
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Verification Link */}
                    {cert.url && (
                      <div className="pt-4 border-t border-gray-700/50">
                        <Button
                          asChild
                          variant="outline"
                          size="sm"
                          className="w-full border-white/10 bg-transparent text-gray-300 hover:bg-white/[0.08]"
                        >
                          <a
                            href={cert.url}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <ExternalLink className="w-4 h-4 mr-2" />
                            Verify Certificate
                          </a>
                        </Button>
                      </div>
                    )}
                  </div>
                </Card>
              </motion.div>
            )
          })}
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
              View More Certifications ({certificates.length - displayCount} remaining)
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
          <Award className="w-12 h-12 text-blue-500 mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-white mb-4">
            Continuous Learning
          </h3>
          <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
            I keep my learning tied to practical engineering work: cloud fundamentals,
            analytics, full-stack delivery, and tools that improve real projects.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              className="bg-white text-black hover:bg-gray-200"
            >
              <a href="#contact">
                Discuss Technologies
                <BookOpen className="w-4 h-4 ml-2" />
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              className="border-white/10 bg-transparent text-gray-300 hover:bg-white/[0.08]"
            >
              <a href="#projects">
                See Projects
                <Code className="w-4 h-4 ml-2" />
              </a>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
