"use client"

import { Button } from "@/components/ui/button"
import { ArrowDown, Download, Github, Linkedin, Mail } from "lucide-react"
import Link from "next/link"
import TypingEffect from "./typing-effect"
import TiltCard from "./tilt-card"
import { portfolioData } from "@/lib/portfolio-data"

export default function EnhancedHeroSection() {
  const scrollToNext = () => {
    const nextSection = document.getElementById("about-preview")
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Enhanced gradient background overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--primary)_0%,_transparent_50%)] opacity-20" />

      {/* Enhanced floating geometric shapes with 3D effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <TiltCard className="absolute top-20 left-10" intensity={5}>
          <div className="w-20 h-20 border border-accent/30 rounded-lg animate-float hover-glow" />
        </TiltCard>
        <TiltCard className="absolute top-40 right-20" intensity={8}>
          <div
            className="w-16 h-16 border border-primary/30 rounded-full animate-float hover-glow"
            style={{ animationDelay: "1s" }}
          />
        </TiltCard>
        <TiltCard className="absolute bottom-40 left-20" intensity={6}>
          <div
            className="w-12 h-12 bg-secondary/20 rounded-lg animate-float hover-glow"
            style={{ animationDelay: "2s" }}
          />
        </TiltCard>
        <TiltCard className="absolute bottom-20 right-10" intensity={7}>
          <div
            className="w-24 h-24 border border-accent/20 rounded-full animate-float hover-glow"
            style={{ animationDelay: "0.5s" }}
          />
        </TiltCard>
      </div>

      <div className="container mx-auto px-4 py-8 text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Enhanced profile image with 3D effects */}
          <div className="mb-8" data-animate="scale">
            <TiltCard intensity={15}>
              <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-r from-primary to-secondary p-1 animate-pulse-glow">
                <div className="w-full h-full rounded-full bg-card flex items-center justify-center">
                  <span className="text-4xl font-bold text-primary text-shimmer">FT</span>
                </div>
              </div>
            </TiltCard>
          </div>

          {/* Enhanced main heading with staggered animation */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-balance" data-animate="fade-in">
            Hi, I'm{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent animate-gradient">
              {portfolioData.personal.name}
            </span>
          </h1>

          {/* Enhanced dynamic typing effect */}
          <div className="text-2xl md:text-3xl mb-8 h-12 flex items-center justify-center" data-animate="slide-left">
            <TypingEffect
              texts={[
                "Full Stack Developer",
                "React Specialist",
                "Backend Engineer",
                "Cloud Architect",
                "Tech Enthusiast",
                "Problem Solver",
              ]}
            />
          </div>

          {/* Enhanced tagline */}
          <p
            className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-2xl mx-auto text-balance"
            data-animate="slide-right"
          >
            {portfolioData.personal.tagline}
          </p>

          {/* Enhanced CTA Buttons with magnetic effect */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16" data-animate="fade-in">
            <Button
              size="lg"
              className="group relative overflow-hidden bg-primary hover:bg-primary/90 text-primary-foreground btn-magnetic hover-lift"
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
              className="group border-accent text-accent hover:bg-accent hover:text-accent-foreground bg-transparent btn-magnetic hover-lift"
            >
              <Download className="w-5 h-5 mr-2 group-hover:animate-bounce" />
              Download Resume
            </Button>
          </div>

          {/* Enhanced social Links with 3D tilt */}
          <div className="flex justify-center space-x-6 mb-16" data-animate="scale">
            {[
              { href: portfolioData.personal.social.github, icon: Github },
              { href: portfolioData.personal.social.linkedin, icon: Linkedin },
              { href: `mailto:${portfolioData.personal.email}`, icon: Mail },
            ].map((social, index) => {
              const Icon = social.icon
              return (
                <TiltCard key={index} intensity={12}>
                  <Link
                    href={social.href}
                    className="p-3 rounded-full border border-border hover:border-accent hover:bg-accent/10 transition-all duration-300 hover-lift hover-glow"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Icon className="w-6 h-6" />
                  </Link>
                </TiltCard>
              )
            })}
          </div>

          {/* Enhanced scroll indicator */}
          <button
            onClick={scrollToNext}
            className="animate-bounce hover:text-accent transition-colors duration-300 hover-lift"
            aria-label="Scroll to next section"
            data-animate="fade-in"
          >
            <ArrowDown className="w-8 h-8 mx-auto" />
          </button>
        </div>
      </div>
    </section>
  )
}
