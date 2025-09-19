import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import SkillBar from "@/components/skill-bar"
import { portfolioData } from "@/lib/portfolio-data"

export default function SkillsPage() {
  const { skills } = portfolioData

  // Group skills by category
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

  const categories = Object.keys(skillsByCategory)

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Frontend":
        return "🎨"
      case "Backend":
        return "⚙️"
      case "Database":
        return "🗄️"
      case "Cloud":
        return "☁️"
      case "DevOps":
        return "🚀"
      case "Tools":
        return "🛠️"
      default:
        return "💻"
    }
  }

  const getCategoryDescription = (category: string) => {
    switch (category) {
      case "Frontend":
        return "Creating beautiful and interactive user interfaces"
      case "Backend":
        return "Building robust server-side applications and APIs"
      case "Database":
        return "Designing and managing data storage solutions"
      case "Cloud":
        return "Deploying and scaling applications in the cloud"
      case "DevOps":
        return "Streamlining development and deployment processes"
      case "Tools":
        return "Essential tools for efficient development workflow"
      default:
        return "Technical skills and expertise"
    }
  }

  return (
    <div className="pt-24 pb-16">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              My{" "}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Skills</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-balance">
              A comprehensive overview of my technical skills and expertise across different areas of software
              development.
            </p>
          </div>

          {/* Skills Overview */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {categories.map((category) => (
              <Card
                key={category}
                className="group hover:border-accent/50 transition-all duration-300 hover:shadow-lg hover:shadow-accent/10 hover:-translate-y-2"
              >
                <CardHeader className="text-center pb-4">
                  <div className="text-4xl mb-2">{getCategoryIcon(category)}</div>
                  <CardTitle className="text-xl group-hover:text-accent transition-colors">{category}</CardTitle>
                  <p className="text-sm text-muted-foreground">{getCategoryDescription(category)}</p>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2 justify-center">
                    {skillsByCategory[category].map((skill) => (
                      <Badge key={skill.name} variant="secondary" className="text-xs">
                        {skill.name}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Detailed Skills */}
          <div className="space-y-12">
            {categories.map((category) => (
              <div key={category}>
                <h2 className="text-3xl font-bold mb-8 text-center">
                  <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                    {category}
                  </span>{" "}
                  Skills
                </h2>
                <div className="grid md:grid-cols-2 gap-8">
                  {skillsByCategory[category].map((skill) => (
                    <div key={skill.name} className="space-y-4">
                      <SkillBar name={skill.name} level={skill.level} category={skill.category} />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Skills Summary */}
          <div className="mt-20">
            <Card className="bg-gradient-to-r from-primary/10 via-transparent to-secondary/10 border-accent/20">
              <CardContent className="p-8 text-center">
                <h3 className="text-2xl font-bold mb-4 text-accent">Continuous Learning</h3>
                <p className="text-muted-foreground max-w-3xl mx-auto text-balance leading-relaxed">
                  Technology evolves rapidly, and I'm committed to staying current with the latest trends and best
                  practices. I regularly participate in online courses, attend tech conferences, and contribute to
                  open-source projects to expand my knowledge and skills.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
