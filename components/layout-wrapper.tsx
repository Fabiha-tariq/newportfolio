import type React from "react"
import Navigation from "./navigation"
import ParticleBackground from "./particle-background"
import FloatingElements from "./floating-elements"
import ScrollAnimations from "./scroll-animations"
import PerformanceMonitor from "./performance-monitor"

interface LayoutWrapperProps {
  children: React.ReactNode
}

export default function LayoutWrapper({ children }: LayoutWrapperProps) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <ParticleBackground />
      <FloatingElements />
      <ScrollAnimations />
      <PerformanceMonitor />
      <Navigation />
      <main className="relative z-10">{children}</main>
    </div>
  )
}
