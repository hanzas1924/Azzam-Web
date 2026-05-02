"use client"

import { Mail, Github, Linkedin, Send } from "lucide-react"
import { useState } from "react"
import { motion } from "framer-motion"
import { fadeUpSpring70 } from "./motion-presets"
import { HoverScale } from "./hover-scale"

const socialLinks = [
  { icon: Github, href: "#", label: "GitHub" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Mail, href: "mailto:azzam@example.com", label: "Email" },
]

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Form submitted:", formData)
  }

  return (
    <motion.section
      id="contact"
      className="relative overflow-hidden py-20 bg-transparent"
      variants={fadeUpSpring70}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
    >
      <div className="relative max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div>
            <div className="inline-flex items-center px-4 py-2 border border-primary/50 text-primary font-mono text-xs tracking-widest mb-6">
              CONTACT
            </div>

            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Get In Touch
            </h2>
            <div className="w-12 h-1 bg-primary mb-8" />

            <p className="font-mono text-muted-foreground mb-8 leading-relaxed">
              Interested in collaborating or have any questions? Please do not hesitate to 
              get in touch. I am always open to discussions about new projects, 
              creative ideas, or opportunities to contribute.
            </p>

            {/* Social Links */}
            <div className="flex gap-4">
              {socialLinks.map((social) => {
                const IconComponent = social.icon
                return (
                  <HoverScale key={social.label} className="inline-flex">
                    <a
                      href={social.href}
                      className="w-12 h-12 border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors"
                      aria-label={social.label}
                    >
                      <IconComponent size={20} />
                    </a>
                  </HoverScale>
                )
              })}
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="font-mono text-sm text-foreground mb-2 block">
                  Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-background border border-border px-4 py-3 font-mono text-sm text-foreground focus:border-primary focus:outline-none transition-colors"
                  placeholder="Your full name"
                />
              </div>

              <div>
                <label className="font-mono text-sm text-foreground mb-2 block">
                  Email
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-background border border-border px-4 py-3 font-mono text-sm text-foreground focus:border-primary focus:outline-none transition-colors"
                  placeholder="email@example.com"
                />
              </div>

              <div>
                <label className="font-mono text-sm text-foreground mb-2 block">
                  Message
                </label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={5}
                  className="w-full bg-background border border-border px-4 py-3 font-mono text-sm text-foreground focus:border-primary focus:outline-none transition-colors resize-none"
                  placeholder="Write your message here..."
                />
              </div>

              <HoverScale className="inline-flex">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-mono text-sm tracking-wider hover:bg-primary/90 transition-colors"
                >
                  SEND MESSAGE
                  <Send size={16} />
                </button>
              </HoverScale>
            </form>
          </div>
        </div>
      </div>
    </motion.section>
  )
}
