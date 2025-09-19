"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Filter } from "lucide-react"
import ProjectCard from "@/components/project-card"
import { portfolioData } from "@/lib/portfolio-data"

export default function ProjectsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedTech, setSelectedTech] = useState<string | null>(null)

  const { projects } = portfolioData

  // Get all unique technologies
  const allTechnologies = Array.from(new Set(projects.flatMap((project) => project.technologies))).sort()

  // Filter projects based on search term and selected technology
  const filteredProjects = projects.filter((project) => {
    const matchesSearch =
      project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesTech = !selectedTech || project.technologies.includes(selectedTech)
    return matchesSearch && matchesTech
  })

  return (
    <div className="pt-24 pb-16">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              My{" "}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Projects</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-balance">
              A showcase of my recent work, featuring web applications, mobile apps, and innovative solutions built with
              modern technologies.
            </p>
          </div>

          {/* Filters */}
          <div className="mb-12 space-y-6">
            {/* Search */}
            <div className="relative max-w-md mx-auto">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Search projects..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Technology Filter */}
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 mb-4">
                <Filter className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">Filter by technology:</span>
              </div>
              <div className="flex flex-wrap gap-2 justify-center">
                <Button
                  variant={selectedTech === null ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedTech(null)}
                  className="text-xs"
                >
                  All
                </Button>
                {allTechnologies.map((tech) => (
                  <Button
                    key={tech}
                    variant={selectedTech === tech ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedTech(selectedTech === tech ? null : tech)}
                    className="text-xs"
                  >
                    {tech}
                  </Button>
                ))}
              </div>
            </div>
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>

          {/* No results */}
          {filteredProjects.length === 0 && (
            <div className="text-center py-16">
              <p className="text-xl text-muted-foreground mb-4">No projects found matching your criteria.</p>
              <Button
                variant="outline"
                onClick={() => {
                  setSearchTerm("")
                  setSelectedTech(null)
                }}
              >
                Clear Filters
              </Button>
            </div>
          )}

          {/* Call to Action */}
          <div className="mt-20 text-center">
            <div className="bg-gradient-to-r from-primary/10 via-transparent to-secondary/10 rounded-lg p-8 border border-accent/20">
              <h3 className="text-2xl font-bold mb-4 text-accent">Have a Project in Mind?</h3>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto text-balance">
                I'm always excited to work on new and challenging projects. Let's discuss how we can bring your ideas to
                life.
              </p>
              <Button size="lg" className="bg-primary hover:bg-primary/90">
                Start a Conversation
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
