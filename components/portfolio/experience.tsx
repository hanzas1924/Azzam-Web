const experiences = [
  {
    period: "2024 - PRESENT",
    title: "Library Technology Coordinator",
    company: "Baitul Hikmah Library, LKSF Organisation",
    responsibilities: [
      "Implemented and managed the SLiMS (Senayan Library Management System)",
      "Digitised the entire library database for improved accessibility",
      "Integrated barcode and QR code systems for efficient book tracking",
      "Trained staff on digital cataloguing and library operations",
      "Maintained and updated the library management infrastructure",
    ],
    featured: true,
    imageCaption: "Implementing SLiMS and managing the digital database at Baitul Hikmah Library",
  },
  {
    period: "2023 - PRESENT",
    title: "Wall Magazine Coordinator",
    company: "Fajrussalam Student Organisation",
    responsibilities: [
      "Coordinated the 'Mading' (wall magazine) initiative",
      "Managed student graphic design and journalism contributions",
      "Oversaw editorial processes for campus news publication",
      "Mentored students in visual communication and writing skills",
    ],
    featured: false,
  },
]

export function Experience() {
  return (
    <section id="experience" className="relative overflow-hidden py-20 bg-transparent">
      <div className="relative max-w-6xl mx-auto px-6">
        {/* Section Badge */}
        <div className="inline-flex items-center px-4 py-2 border border-orange-500/50 text-orange-500 font-mono text-xs tracking-widest mb-6">
          EXPERIENCE
        </div>

        <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
          Experience & Roles
        </h2>
        <div className="w-12 h-1 bg-orange-500 mb-12" />

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-3 top-0 bottom-0 w-0.5 bg-border" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div key={index} className="relative pl-12">
                {/* Timeline dot */}
                <div className="absolute left-0 top-0 w-6 h-6 rounded-full bg-orange-500 border-4 border-background" />

                <div className="bg-secondary/50 border border-border p-6 hover:border-orange-500/50 transition-colors">
                  <span className="font-mono text-xs text-muted-foreground tracking-wider">
                    {exp.period}
                  </span>
                  <h3 className="text-xl font-bold text-foreground mt-2 mb-1">
                    {exp.title}
                  </h3>
                  <p className="font-mono text-sm text-primary mb-4">{exp.company}</p>

                  {/* Featured card with image gallery */}
                  {exp.featured ? (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      {/* Responsibilities */}
                      <ul className="space-y-2">
                        {exp.responsibilities.map((resp, idx) => (
                          <li key={idx} className="flex items-start gap-3">
                            <span className="text-orange-500 font-mono">&gt;</span>
                            <span className="font-mono text-sm text-muted-foreground">
                              {resp}
                            </span>
                          </li>
                        ))}
                      </ul>

                      {/* Image Gallery */}
                      <div className="space-y-3">
                        <div className="relative overflow-hidden rounded-lg border border-border/60 bg-background/50 shadow-lg">
                          <img
                            src="/images/slims-dashboard.png"
                            alt="SLiMS Dashboard - Library Management System interface"
                            className="w-full h-auto object-contain rounded-lg"
                          />
                        </div>
                        <p className="font-mono text-xs text-muted-foreground text-center italic px-2">
                          {exp.imageCaption}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <ul className="space-y-2">
                      {exp.responsibilities.map((resp, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <span className="text-orange-500 font-mono">&gt;</span>
                          <span className="font-mono text-sm text-muted-foreground">
                            {resp}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
