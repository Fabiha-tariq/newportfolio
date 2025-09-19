import type { Metadata } from "next"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Download, MapPin, Mail, Phone, Globe, Github, Linkedin, Twitter, Instagram } from "lucide-react"
import Link from "next/link"
import TimelineItem from "@/components/timeline-item"
import { portfolioData } from "@/lib/portfolio-data"

const { personal } = portfolioData

export const metadata: Metadata = {
  title: "About Me",
  description: `Learn more about ${personal.name}, ${personal.title}. ${personal.bio}`,
  openGraph: {
    title: `About ${personal.name}`,
    description: `Learn more about ${personal.name}, ${personal.title}. ${personal.bio}`,
    url: `${personal.website}/about`,
  },
  twitter: {
    title: `About ${personal.name}`,
    description: `Learn more about ${personal.name}, ${personal.title}. ${personal.bio}`,
  },
}

export default function AboutPage() {
  const { experience, education } = portfolioData

  return (
    <div className="pt-24 pb-16">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              About <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Me</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-balance">
              Get to know more about my journey, experience, and what drives my passion for technology.
            </p>
          </div>

          {/* Profile Section */}
          <div className="grid lg:grid-cols-3 gap-12 mb-20">
            <div className="lg:col-span-1">
              <Card className="overflow-hidden hover:border-accent/50 transition-all duration-300">
                <CardContent className="p-0">
                  <div className="relative">
                    <div className="w-full h-80 bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                      <div className="w-32 h-32 rounded-full bg-gradient-to-r from-primary to-secondary p-1">
                        <div className="w-full h-full rounded-full bg-card flex items-center justify-center">
                          <span className="text-4xl font-bold text-primary">JD</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <h2 className="text-2xl font-bold mb-2">{personal.name}</h2>
                    <p className="text-accent font-medium mb-4">{personal.title}</p>

                    <div className="space-y-3 mb-6">
                      <div className="flex items-center gap-3 text-sm text-muted-foreground">
                        <MapPin className="w-4 h-4 text-accent" />
                        {personal.location}
                      </div>
                      <div className="flex items-center gap-3 text-sm text-muted-foreground">
                        <Mail className="w-4 h-4 text-accent" />
                        {personal.email}
                      </div>
                      <div className="flex items-center gap-3 text-sm text-muted-foreground">
                        <Phone className="w-4 h-4 text-accent" />
                        {personal.phone}
                      </div>
                      <div className="flex items-center gap-3 text-sm text-muted-foreground">
                        <Globe className="w-4 h-4 text-accent" />
                        {personal.website}
                      </div>
                    </div>

                    <div className="flex justify-center gap-4 mb-6">
                      <Link
                        href={personal.social.github}
                        className="p-2 rounded-full border border-border hover:border-accent hover:bg-accent/10 transition-all duration-300"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Github className="w-5 h-5" />
                      </Link>
                      <Link
                        href={personal.social.linkedin}
                        className="p-2 rounded-full border border-border hover:border-accent hover:bg-accent/10 transition-all duration-300"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Linkedin className="w-5 h-5" />
                      </Link>
                      <Link
                        href={personal.social.twitter}
                        className="p-2 rounded-full border border-border hover:border-accent hover:bg-accent/10 transition-all duration-300"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Twitter className="w-5 h-5" />
                      </Link>
                      <Link
                        href={personal.social.instagram}
                        className="p-2 rounded-full border border-border hover:border-accent hover:bg-accent/10 transition-all duration-300"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Instagram className="w-5 h-5" />
                      </Link>
                    </div>

                    <Button className="w-full bg-primary hover:bg-primary/90">
                      <Download className="w-4 h-4 mr-2" />
                      Download Resume
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="lg:col-span-2">
              <Card className="h-full hover:border-accent/50 transition-all duration-300">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold mb-6 text-accent">My Story</h3>
                  <div className="prose prose-invert max-w-none">
                    <p className="text-muted-foreground leading-relaxed mb-6">{personal.bio}</p>
                    <p className="text-muted-foreground leading-relaxed mb-6">
                      My journey in software development began during my university years, where I discovered my passion
                      for creating digital solutions that make a real impact. Since then, I've had the privilege of
                      working with diverse teams and technologies, constantly learning and evolving with the
                      ever-changing tech landscape.
                    </p>
                    <p className="text-muted-foreground leading-relaxed mb-6">
                      I believe in writing clean, maintainable code and creating user experiences that are both
                      functional and delightful. When I'm not coding, you can find me exploring new technologies,
                      contributing to open-source projects, or sharing knowledge with the developer community.
                    </p>
                    <p className="text-muted-foreground leading-relaxed">
                      I'm always excited about new challenges and opportunities to collaborate on innovative projects.
                      Let's build something amazing together!
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Experience Timeline */}
          <div className="mb-20">
            <h2 className="text-4xl font-bold text-center mb-12">
              Professional{" "}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Experience
              </span>
            </h2>
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-primary via-accent to-secondary" />

              {experience.map((exp, index) => (
                <TimelineItem
                  key={index}
                  title={exp.title}
                  company={exp.company}
                  location={exp.location}
                  period={exp.period}
                  description={exp.description}
                  isLeft={index % 2 === 1}
                />
              ))}
            </div>
          </div>

          {/* Education Timeline */}
          <div>
            <h2 className="text-4xl font-bold text-center mb-12">
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Education
              </span>
            </h2>
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-primary to-secondary" />

              {education.map((edu, index) => (
                <TimelineItem
                  key={index}
                  title={edu.degree}
                  school={edu.school}
                  location={edu.location}
                  period={edu.period}
                  description={edu.description}
                  isLeft={index % 2 === 0}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
