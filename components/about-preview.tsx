import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, Code, Zap, Users } from "lucide-react"
import Link from "next/link"
import { portfolioData } from "@/lib/portfolio-data"

export default function AboutPreview() {
  const highlights = [
    {
      icon: Code,
      title: "3+ Years Experience",
      description: "Building modern web applications",
    },
    {
      icon: Zap,
      title: "Performance Focused",
      description: "Optimized for speed and scalability",
    },
    {
      icon: Users,
      title: "Team Player",
      description: "Collaborative and mentoring mindset",
    },
  ]

  return (
    <section id="about-preview" className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              About <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Me</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-balance">{portfolioData.personal.bio}</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {highlights.map((highlight, index) => {
              const Icon = highlight.icon
              return (
                <Card
                  key={index}
                  className="group hover:border-accent/50 transition-all duration-300 hover:shadow-lg hover:shadow-accent/10 hover:-translate-y-2"
                >
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-primary to-secondary p-0.5">
                      <div className="w-full h-full rounded-full bg-card flex items-center justify-center">
                        <Icon className="w-8 h-8 text-accent" />
                      </div>
                    </div>
                    <h3 className="text-xl font-semibold mb-2 group-hover:text-accent transition-colors">
                      {highlight.title}
                    </h3>
                    <p className="text-muted-foreground">{highlight.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          <div className="text-center">
            <Button
              asChild
              size="lg"
              variant="outline"
              className="group border-accent text-accent hover:bg-accent hover:text-accent-foreground bg-transparent"
            >
              <Link href="/about">
                Learn More About Me
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
