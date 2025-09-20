"use client"

import { Button } from "@/components/ui/button"
import { ArrowDown, Download, Github, Linkedin, Mail } from "lucide-react"
import Link from "next/link"
import TypingEffect from "./typing-effect"
import { portfolioData } from "@/lib/portfolio-data"

export default function HeroSection() {
  const scrollToNext = () => {
    const nextSection = document.getElementById("about-preview")
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Gradient background overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10" />

      {/* Floating geometric shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-20 h-20 border border-accent/30 rounded-lg animate-float" />
        <div
          className="absolute top-40 right-20 w-16 h-16 border border-primary/30 rounded-full animate-float"
          style={{ animationDelay: "1s" }}
        />
        <div
          className="absolute bottom-40 left-20 w-12 h-12 bg-secondary/20 rounded-lg animate-float"
          style={{ animationDelay: "2s" }}
        />
        <div
          className="absolute bottom-20 right-10 w-24 h-24 border border-accent/20 rounded-full animate-float"
          style={{ animationDelay: "0.5s" }}
        />
      </div>

      <div className="container mx-auto px-4 text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Profile image placeholder */}
          <div className="mb-8">
            <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-r from-primary to-secondary p-1 animate-glow">
              <div className="w-full h-full rounded-full bg-card flex items-center justify-center">
                <span className="text-4xl font-bold text-primary">FT</span>
              </div>
            </div>
          </div>

          {/* Main heading */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-balance">
            Hi, I'm{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent animate-gradient">
              {portfolioData.personal.name}
            </span>
          </h1>

          {/* Dynamic typing effect */}
          <div className="text-2xl md:text-3xl mb-8 h-12 flex items-center justify-center">
            <TypingEffect
              texts={[
                "Full Stack Developer",
                "WordPress Specialist",
                "Backend Engineer",
                "Cloud Architect",
                "Tech Enthusiast",
                "Problem Solver",
              ]}
            />
          </div>

          {/* Tagline */}
          <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-2xl mx-auto text-balance">
            {portfolioData.personal.tagline}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <Button
              size="lg"
              className="group relative overflow-hidden bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              <span className="relative z-10 flex items-center gap-2">
                <Mail className="w-5 h-5" />
                Get In Touch
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="group border-accent text-accent hover:bg-accent hover:text-accent-foreground bg-transparent"
            >
              <Download className="w-5 h-5 mr-2 group-hover:animate-bounce" />
              Download Resume
            </Button>
          </div>

          {/* Social Links */}
          <div className="flex justify-center space-x-6 mb-16">
            <Link
              href={portfolioData.personal.social.github}
              className="p-3 rounded-full border border-border hover:border-accent hover:bg-accent/10 transition-all duration-300 hover:scale-110"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github className="w-6 h-6" />
            </Link>
            <Link
              href={portfolioData.personal.social.linkedin}
              className="p-3 rounded-full border border-border hover:border-accent hover:bg-accent/10 transition-all duration-300 hover:scale-110"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin className="w-6 h-6" />
            </Link>
            <Link
              href={`mailto:${portfolioData.personal.email}`}
              className="p-3 rounded-full border border-border hover:border-accent hover:bg-accent/10 transition-all duration-300 hover:scale-110"
            >
              <Mail className="w-6 h-6" />
            </Link>
          </div>

          {/* Scroll indicator */}
          <button
            onClick={scrollToNext}
            className="animate-bounce hover:text-accent transition-colors duration-300"
            aria-label="Scroll to next section"
          >
            <ArrowDown className="w-8 h-8 mx-auto" />
          </button>
        </div>
      </div>
    </section>
  )
}
