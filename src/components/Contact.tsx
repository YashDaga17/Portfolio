'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { personalInfo } from '@/data/portfolio'
import { 
  Mail, 
  MapPin, 
  Github, 
  Linkedin, 
  Twitter, 
  Send,
  Calendar,
  MessageCircle,
  ExternalLink,
  Download,
  Briefcase,
  CheckCircle
} from 'lucide-react'
import { fadeInUp, staggerContainer } from '@/lib/utils'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus('idle')
    
    try {
      // Create mailto link with form data
      const subject = encodeURIComponent(formData.subject)
      const body = encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
      )
      const mailtoLink = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`
      
      // Small delay keeps the state change visible before opening the email client.
      await new Promise(resolve => setTimeout(resolve, 700))
      
      // Open email client
      window.open(mailtoLink, '_blank')
      
      setSubmitStatus('success')
      
      // Reset form
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      })
      
      // Reset success message after 5 seconds
      setTimeout(() => {
        setSubmitStatus('idle')
      }, 5000)
      
    } catch (error) {
      console.error('Error sending email:', error)
      setSubmitStatus('error')
      
      // Reset error message after 5 seconds
      setTimeout(() => {
        setSubmitStatus('idle')
      }, 5000)
    } finally {
      setIsSubmitting(false)
    }
  }

  const socialLinks = [
    { 
      name: 'GitHub', 
      url: personalInfo.social.github, 
      icon: Github, 
      color: 'hover:text-gray-300',
      description: 'View code'
    },
    { 
      name: 'LinkedIn', 
      url: personalInfo.social.linkedin, 
      icon: Linkedin, 
      color: 'hover:text-blue-400',
      description: 'Connect'
    },
    { 
      name: 'X',
      url: personalInfo.social.twitter, 
      icon: Twitter, 
      color: 'hover:text-blue-400',
      description: 'Updates'
    }
  ]

  return (
    <section id="contact" className="bg-[#080808] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
      <div className="max-w-6xl mx-auto">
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
            Let&apos;s Connect
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className="mx-auto max-w-2xl text-base leading-8 text-gray-300 sm:text-lg"
          >
            Open to conversations around frontend engineering, full-stack product
            work, portfolio reviews, and practical collaboration.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="space-y-8"
          >
            {/* Quick Contact */}
            <motion.div variants={fadeInUp}>
              <Card className="border-white/10 bg-white/[0.04] p-8">
                <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                  <MessageCircle className="w-6 h-6 text-sky-300" />
                  Get in Touch
                </h3>
                
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-white/10 bg-gray-950">
                      <Mail className="w-5 h-5 text-gray-300" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-400 uppercase tracking-wide">Email</p>
                      <a 
                        href={`mailto:${personalInfo.email}`}
                        className="text-white hover:text-gray-300 transition-colors font-medium"
                      >
                        {personalInfo.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-white/10 bg-gray-950">
                      <MapPin className="w-5 h-5 text-gray-300" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-400 uppercase tracking-wide">Location</p>
                      <p className="text-white font-medium">{personalInfo.location}</p>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>

            {/* Quick Actions */}
            <motion.div variants={fadeInUp}>
              <Card className="border-white/10 bg-white/[0.04] p-8">
                <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                  <Briefcase className="w-6 h-6 text-emerald-300" />
                  Quick Actions
                </h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Button
                    asChild
                    className="bg-white text-black hover:bg-gray-200 h-auto p-4 flex-col gap-2"
                  >
                    <a href={personalInfo.resume} target="_blank" rel="noopener noreferrer">
                      <Download className="w-5 h-5" />
                      <div className="text-center">
                        <div className="font-semibold">Resume</div>
                        <div className="text-xs opacity-80">Latest version</div>
                      </div>
                    </a>
                  </Button>

                  <Button
                    asChild
                    variant="outline"
                    className="h-auto flex-col gap-2 border-white/10 bg-transparent p-4 text-gray-300 hover:bg-white/[0.08]"
                  >
                    <a href="https://topmate.io/yash_daga17" target="_blank" rel="noopener noreferrer">
                      <Calendar className="w-5 h-5" />
                      <div className="text-center">
                        <div className="font-semibold">Schedule Call</div>
                        <div className="text-xs opacity-80">Topmate</div>
                      </div>
                    </a>
                  </Button>
                </div>
              </Card>
            </motion.div>

            {/* Social Links */}
            <motion.div variants={fadeInUp}>
              <Card className="border-white/10 bg-white/[0.04] p-8">
                <h3 className="text-2xl font-bold text-white mb-6">
                  Professional Links
                </h3>
                
                <div className="grid gap-4 sm:grid-cols-3">
                  {socialLinks.map((social) => (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`group flex items-center gap-3 rounded-lg border border-white/10 bg-gray-950 p-4 transition-all duration-300 hover:border-white/20 ${social.color}`}
                    >
                      <social.icon className="w-6 h-6 text-gray-400 group-hover:scale-110 transition-transform" />
                      <div>
                        <div className="text-white font-medium group-hover:text-current transition-colors">
                          {social.name}
                        </div>
                        <div className="text-xs text-gray-400">
                          {social.description}
                        </div>
                      </div>
                      <ExternalLink className="w-4 h-4 text-gray-500 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                    </a>
                  ))}
                </div>
              </Card>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <Card className="border-white/10 bg-white/[0.04] p-8">
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                <Send className="w-6 h-6 text-sky-300" />
                Start a Conversation
              </h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full rounded-lg border border-white/10 bg-gray-950 px-4 py-3 text-white placeholder-gray-500 transition-colors focus:border-emerald-400 focus:outline-none focus:ring-1 focus:ring-emerald-400"
                      placeholder="Your name"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full rounded-lg border border-white/10 bg-gray-950 px-4 py-3 text-white placeholder-gray-500 transition-colors focus:border-emerald-400 focus:outline-none focus:ring-1 focus:ring-emerald-400"
                      placeholder="you@example.com"
                    />
                  </div>
                </div>
                
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-300 mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                    className="w-full rounded-lg border border-white/10 bg-gray-950 px-4 py-3 text-white placeholder-gray-500 transition-colors focus:border-emerald-400 focus:outline-none focus:ring-1 focus:ring-emerald-400"
                    placeholder="Frontend role, project, or collaboration"
                  />
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={5}
                    className="resize-vertical w-full rounded-lg border border-white/10 bg-gray-950 px-4 py-3 text-white placeholder-gray-500 transition-colors focus:border-emerald-400 focus:outline-none focus:ring-1 focus:ring-emerald-400"
                    placeholder="Share the context, timeline, and what you would like to discuss."
                  />
                </div>
                
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full py-4 text-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed transition-all ${
                    submitStatus === 'success' 
                      ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                      : 'bg-white text-black hover:bg-gray-200'
                  }`}
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-gray-400 border-t-transparent rounded-full animate-spin mr-3" />
                      Preparing...
                    </>
                  ) : submitStatus === 'success' ? (
                    <>
                      <CheckCircle className="w-5 h-5 mr-3" />
                      Email Draft Opened
                    </>
                  ) : (
                    <>
                      Open Email Draft
                      <Send className="w-5 h-5 ml-3" />
                    </>
                  )}
                </Button>
              </form>
              
              {/* Status Messages */}
              {submitStatus === 'success' && (
                <div className="mt-6 rounded-lg border border-emerald-500/20 bg-emerald-500/10 p-4">
                  <p className="flex items-center text-sm text-emerald-300">
                    <CheckCircle className="w-5 h-5 mr-2" />
                    <strong>Email draft opened.</strong>&nbsp;Please review and send it from your email app.
                  </p>
                </div>
              )}
              
              {submitStatus === 'error' && (
                <div className="mt-6 p-4 bg-red-500/10 border border-red-500/20 rounded-lg">
                  <p className="text-red-400 text-sm">
                    <strong>Oops!</strong> Something went wrong while sending your message. 
                    Please try again or contact me directly at{' '}
                    <a href={`mailto:${personalInfo.email}`} className="underline hover:text-red-300">
                      {personalInfo.email}
                    </a>
                  </p>
                </div>
              )}
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
