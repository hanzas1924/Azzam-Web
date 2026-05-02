import { Medal, Trophy, Award } from "lucide-react"

const awards = [
  {
    title: "1st Place - English Public Speaking Competition",
    organization: "Awarded at Pondok Pesantren Fajrussalam for excellence in oratory and English language proficiency",
    icon: Trophy,
    color: "text-yellow-500",
  },
  {
    title: "2nd Place - Scientific Writing Competition",
    organization: "Research paper: 'The Impact of Novel Reading on the Daily Lives of Students within the Pesantren Environment'",
    icon: Medal,
    color: "text-gray-300",
  },
  {
    title: "Library Digitisation Excellence",
    organization: "Successfully completed full digitisation of the Baitul Hikmah library database using SLiMS",
    icon: Award,
    color: "text-amber-500",
  },
  {
    title: "Wall Magazine Best Design Recognition",
    organization: "Acknowledged for outstanding graphic design contribution to campus journalism",
    icon: Medal,
    color: "text-amber-500",
  },
]

export function Awards() {
  return (
    <section id="awards" className="relative overflow-hidden py-20 bg-transparent">
      <div className="relative max-w-6xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
          Achievements & Recognition
        </h2>
        <div className="w-12 h-1 bg-yellow-500 mb-12" />

        <div className="space-y-4">
          {awards.map((award, index) => {
            const IconComponent = award.icon
            return (
              <div
                key={index}
                className="bg-secondary/30 border border-border hover:border-yellow-500/30 transition-colors p-6 flex items-start gap-6"
              >
                <div className={`${award.color} flex-shrink-0`}>
                  <IconComponent size={32} />
                </div>
                <div>
                  <h3 className="font-bold text-foreground mb-2">{award.title}</h3>
                  <p className="font-mono text-sm text-muted-foreground">
                    {award.organization}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
