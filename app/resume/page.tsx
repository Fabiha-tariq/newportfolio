import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Download, Mail, Phone, MapPin, Globe, Calendar, Building, GraduationCap } from "lucide-react"
import { portfolioData } from "@/lib/portfolio-data"

export default function ResumePage() {
  const { personal, experience, education, skills } = portfolioData

  const skillsByCategory = skills.reduce(
    (acc, skill) => {
      if (!acc[skill.category]) {
        acc[skill.category] = []
      }
      acc[skill.category].push(skill)
      return acc
    },
    {} as Record<string, typeof skills>,
  )

  return (
    <div className="pt-24 pb-16">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Resume</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
              Download my complete resume or view my professional experience and qualifications below.
            </p>
            <div className="mt-8">
              <Button size="lg" className="bg-primary hover:bg-primary/90">
                <Download className="w-5 h-5 mr-2" />
                Download PDF Resume
              </Button>
            </div>
          </div>

          {/* Resume Content */}
          <div className="space-y-12">
            {/* Personal Information */}
            <Card className="hover:border-accent/50 transition-all duration-300">
              <CardHeader>
                <CardTitle className="text-2xl text-accent flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center">
                    <span className="text-primary-foreground font-bold text-sm">JD</span>
                  </div>
                  {personal.name}
                </CardTitle>
                <p className="text-lg text-muted-foreground">{personal.title}</p>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <Mail className="w-4 h-4 text-accent" />
                      <span className="text-sm">{personal.email}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Phone className="w-4 h-4 text-accent" />
                      <span className="text-sm">{personal.phone}</span>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <MapPin className="w-4 h-4 text-accent" />
                      <span className="text-sm">{personal.location}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Globe className="w-4 h-4 text-accent" />
                      <span className="text-sm">{personal.website}</span>
                    </div>
                  </div>
                </div>
                <div className="mt-6">
                  <h4 className="font-semibold mb-2">Professional Summary</h4>
                  <p className="text-muted-foreground text-balance">{personal.bio}</p>
                </div>
              </CardContent>
            </Card>

            {/* Skills */}
            <Card className="hover:border-accent/50 transition-all duration-300">
              <CardHeader>
                <CardTitle className="text-2xl text-accent">Technical Skills</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {Object.entries(skillsByCategory).map(([category, categorySkills]) => (
                    <div key={category}>
                      <h4 className="font-semibold mb-3 text-accent">{category}</h4>
                      <div className="flex flex-wrap gap-2">
                        {categorySkills.map((skill) => (
                          <Badge key={skill.name} variant="secondary" className="text-sm">
                            {skill.name}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Experience */}
            <Card className="hover:border-accent/50 transition-all duration-300">
              <CardHeader>
                <CardTitle className="text-2xl text-accent flex items-center gap-2">
                  <Building className="w-6 h-6" />
                  Professional Experience
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-8">
                  {experience.map((exp, index) => (
                    <div key={index} className="border-l-2 border-accent/30 pl-6 relative">
                      <div className="absolute -left-2 top-0 w-4 h-4 bg-accent rounded-full" />
                      <div className="mb-2">
                        <h3 className="text-lg font-semibold">{exp.title}</h3>
                        <p className="text-accent font-medium">{exp.company}</p>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                          <div className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {exp.period}
                          </div>
                          <div className="flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            {exp.location}
                          </div>
                        </div>
                      </div>
                      <p className="text-muted-foreground text-balance">{exp.description}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Education */}
            <Card className="hover:border-accent/50 transition-all duration-300">
              <CardHeader>
                <CardTitle className="text-2xl text-accent flex items-center gap-2">
                  <GraduationCap className="w-6 h-6" />
                  Education
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-8">
                  {education.map((edu, index) => (
                    <div key={index} className="border-l-2 border-accent/30 pl-6 relative">
                      <div className="absolute -left-2 top-0 w-4 h-4 bg-accent rounded-full" />
                      <div className="mb-2">
                        <h3 className="text-lg font-semibold">{edu.degree}</h3>
                        <p className="text-accent font-medium">{edu.school}</p>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                          <div className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {edu.period}
                          </div>
                          <div className="flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            {edu.location}
                          </div>
                        </div>
                      </div>
                      <p className="text-muted-foreground text-balance">{edu.description}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Call to Action */}
            <div className="text-center">
              <div className="bg-gradient-to-r from-primary/10 via-transparent to-secondary/10 rounded-lg p-8 border border-accent/20">
                <h3 className="text-2xl font-bold mb-4 text-accent">Interested in Working Together?</h3>
                <p className="text-muted-foreground mb-6 max-w-2xl mx-auto text-balance">
                  I'm always open to discussing new opportunities and exciting projects. Let's connect!
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button size="lg" className="bg-primary hover:bg-primary/90">
                    <Mail className="w-5 h-5 mr-2" />
                    Contact Me
                  </Button>
                  <Button size="lg" variant="outline" className="bg-transparent">
                    <Download className="w-5 h-5 mr-2" />
                    Download Resume
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
