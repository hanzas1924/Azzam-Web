"use client"

import { ArrowRight } from "lucide-react"
import { motion } from "framer-motion"
import { fadeUpSpring70, staggerChildren01 } from "./motion-presets"
import { HoverScale } from "./hover-scale"

const projects = [
  {
    title: "Baitul Hikmah Digital Library",
    description: "Successfully implemented and managed the Senayan Library Management System (SLiMS) to digitise the Baitul Hikmah library database.",
    features: [
      "Full library database digitisation",
      "Barcode integration for book tracking",
      "QR code system for efficient cataloguing",
      "Streamlined borrowing and return processes"
    ],
    tags: ["SLiMS", "Digital Archiving", "Library Management"],
    color: "text-blue-400",
    borderColor: "border-blue-400/30",
    hoverBorder: "hover:border-blue-400/60",
  },
  {
    title: "Wall Magazine & Journalism",
    description: "Coordinated the 'Mading' initiative, integrating student graphic design and journalistic reporting into a cohesive campus news platform.",
    features: [
      "Student graphic design coordination",
      "Journalistic content management",
      "Campus news publication",
      "Visual storytelling integration"
    ],
    tags: ["CorelDRAW", "Technical Journalism", "Graphic Design"],
    color: "text-purple-400",
    borderColor: "border-purple-400/30",
    hoverBorder: "hover:border-purple-400/60",
  },
]

export function Projects() {
  return (
    <motion.section
      id="projects"
      className="relative overflow-hidden py-20 bg-transparent"
      variants={fadeUpSpring70}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
    >
      <div className="relative max-w-6xl mx-auto px-6">
        {/* Section Badge */}
        <div className="inline-flex items-center px-4 py-2 border border-purple-500/50 text-purple-400 font-mono text-xs tracking-widest mb-6">
          PROJECTS
        </div>

        <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
          Projects & Initiatives
        </h2>
        <div className="w-12 h-1 bg-purple-500 mb-12" />

        {/* Projects Grid */}
        <motion.div
          className="grid md:grid-cols-2 gap-6"
          variants={staggerChildren01}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
        >
          {projects.map((project, index) => (
            <motion.div key={index} variants={fadeUpSpring70}>
              <HoverScale>
                <div
                  className={`bg-card border ${project.borderColor} ${project.hoverBorder} transition-all duration-300 group`}
                >
              {/* Project Preview */}
              <div className="bg-secondary/50 p-6 border-b border-border">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-3 h-3 rounded-full bg-red-500/50" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                  <div className="w-3 h-3 rounded-full bg-green-500/50" />
                </div>
                <div className="space-y-2">
                  <div className="h-2 bg-border/50 rounded w-1/3" />
                  <div className="flex gap-2">
                    <div className="h-8 bg-border/30 rounded w-1/4" />
                    <div className="h-8 bg-border/30 rounded w-1/3" />
                  </div>
                  <div className="h-2 bg-border/50 rounded w-2/3" />
                </div>
              </div>

              {/* Project Info */}
              <div className="p-6">
                <h3 className={`text-xl font-bold ${project.color} mb-3`}>
                  {project.title}
                </h3>
                <p className="font-mono text-sm text-muted-foreground mb-4">
                  {project.description}
                </p>

                <ul className="space-y-2 mb-6">
                  {project.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className={project.color}>&gt;</span>
                      <span className="font-mono text-sm text-muted-foreground">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 border border-border text-foreground font-mono text-xs"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* View More Link */}
                <button className={`inline-flex items-center gap-2 font-mono text-sm ${project.color} group-hover:gap-3 transition-all`}>
                  VIEW PROJECT DETAILS
                  <ArrowRight size={16} />
                </button>
              </div>
                </div>
              </HoverScale>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  )
}
