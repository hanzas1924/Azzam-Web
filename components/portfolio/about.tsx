const interests = [
  "Library management system implementation and administration",
  "Graphic design and visual communication",
  "Technical journalism and content creation",
  "Creative writing and narrative development",
]

const skills = {
  "Library Systems": ["SLiMS", "Digital Archiving", "Cataloguing", "Database Management"],
  "Design & Media": ["CorelDRAW", "Graphic Design", "Visual Storytelling", "Layout Design"],
  "Communication": ["Technical Journalism", "Content Writing", "Editorial Work", "Research"],
  "Tools & Software": ["Microsoft Office", "Digital Publishing", "Barcode Systems", "QR Integration"],
}

export function About() {
  return (
    <section id="about" className="relative overflow-hidden py-20 bg-transparent">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-transparent via-background/25 to-background/65"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background/40 via-background/18 to-background/12"
        aria-hidden="true"
      />
      <div className="relative max-w-6xl mx-auto px-6">
        {/* Section Badge */}
        <div className="inline-flex items-center px-4 py-2 border border-primary/50 text-primary font-mono text-xs tracking-widest mb-6">
          ABOUT ME
        </div>

        <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
          Background & Interests
        </h2>
        <div className="w-12 h-1 bg-primary mb-12" />

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          {/* Profile Image */}
          <div className="flex justify-center md:justify-start">
            <div className="relative">
              <div className="w-72 h-80 overflow-hidden rounded-lg border-2 border-border shadow-lg">
                <img
                  src="/images/profile-photo.jpg"
                  alt="Mohammad Azzam studying in the library"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-3 -right-3 w-full h-full border-2 border-primary/30 rounded-lg -z-10" />
            </div>
          </div>

          {/* About Text */}
          <div className="font-mono text-sm leading-relaxed">
            <p className="text-muted-foreground mb-6">
              I am a dedicated student at Fajrussalam with a deep interest in bridging 
              technology and education. As an active member of the{" "}
              <span className="text-primary">LKSF organisation</span>, I focus on{" "}
              <span className="text-primary">library management systems</span>,{" "}
              <span className="text-primary">graphic design</span>, and{" "}
              <span className="text-primary">technical journalism</span>.
            </p>

            <p className="text-muted-foreground mb-6">
              Throughout my journey, I have been actively involved in:
            </p>

            <ul className="space-y-3 mb-6">
              {interests.map((interest, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="text-primary">&gt;</span>
                  <span className="text-muted-foreground">{interest}</span>
                </li>
              ))}
            </ul>

            <p className="text-muted-foreground mb-6">
              I have successfully implemented the SLiMS library management system 
              at Baitul Hikmah, digitising the entire library database and integrating 
              modern barcode and QR tracking systems.
            </p>

            <p className="text-muted-foreground">
              Beyond technical work, I am passionate about journalism and public speaking, 
              having achieved recognition in both English oratory and scientific writing 
              competitions at Pondok Pesantren Fajrussalam.
            </p>
          </div>
        </div>

        {/* Skills Section */}
        <div className="border-t border-border pt-12">
          <h3 className="font-mono text-lg text-foreground tracking-wider mb-8 uppercase">
            Skills & Expertise
          </h3>

          <div className="grid md:grid-cols-3 gap-8">
            {Object.entries(skills).map(([category, items]) => (
              <div key={category}>
                <h4 className="font-mono text-sm text-muted-foreground mb-4 uppercase tracking-wider">
                  {category}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {items.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 border border-border text-foreground font-mono text-xs hover:border-primary transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
