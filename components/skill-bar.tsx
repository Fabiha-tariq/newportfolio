"use client"

import { useEffect, useState } from "react"
import { useInView } from "react-intersection-observer"

interface SkillBarProps {
  name: string
  level: number
  category: string
}

export default function SkillBar({ name, level, category }: SkillBarProps) {
  const [animatedLevel, setAnimatedLevel] = useState(0)
  const { ref, inView } = useInView({
    threshold: 0.3,
    triggerOnce: true,
  })

  useEffect(() => {
    if (inView) {
      const timer = setTimeout(() => {
        setAnimatedLevel(level)
      }, 200)
      return () => clearTimeout(timer)
    }
  }, [inView, level])

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Frontend":
        return "from-primary to-primary/70"
      case "Backend":
        return "from-secondary to-secondary/70"
      case "Database":
        return "from-accent to-accent/70"
      case "Cloud":
        return "from-purple-500 to-purple-400"
      case "DevOps":
        return "from-orange-500 to-orange-400"
      case "Tools":
        return "from-green-500 to-green-400"
      default:
        return "from-primary to-secondary"
    }
  }

  return (
    <div ref={ref} className="group">
      <div className="flex justify-between items-center mb-2">
        <span className="font-medium text-foreground group-hover:text-accent transition-colors">{name}</span>
        <span className="text-sm text-muted-foreground">{animatedLevel}%</span>
      </div>
      <div className="h-3 bg-muted rounded-full overflow-hidden">
        <div
          className={`h-full bg-gradient-to-r ${getCategoryColor(category)} rounded-full transition-all duration-1000 ease-out relative`}
          style={{ width: `${animatedLevel}%` }}
        >
          <div className="absolute inset-0 bg-white/20 animate-pulse" />
        </div>
      </div>
    </div>
  )
}
