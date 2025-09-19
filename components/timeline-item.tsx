"use client"

import { Card, CardContent } from "@/components/ui/card"
import { useInView } from "react-intersection-observer"

interface TimelineItemProps {
  title: string
  company?: string
  school?: string
  location: string
  period: string
  description: string
  isLeft?: boolean
}

export default function TimelineItem({
  title,
  company,
  school,
  location,
  period,
  description,
  isLeft = false,
}: TimelineItemProps) {
  const { ref, inView } = useInView({
    threshold: 0.3,
    triggerOnce: true,
  })

  return (
    <div ref={ref} className={`flex items-center mb-8 ${isLeft ? "flex-row-reverse" : ""}`}>
      <div className={`flex-1 ${isLeft ? "text-right pr-8" : "pl-8"}`}>
        <Card
          className={`transition-all duration-700 hover:border-accent/50 hover:shadow-lg hover:shadow-accent/10 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <CardContent className="p-6">
            <div className="mb-2">
              <h3 className="text-xl font-semibold text-foreground hover:text-accent transition-colors">{title}</h3>
              <p className="text-accent font-medium">{company || school}</p>
              <p className="text-sm text-muted-foreground">{location}</p>
            </div>
            <div className="mb-3">
              <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-sm rounded-full border border-primary/20">
                {period}
              </span>
            </div>
            <p className="text-muted-foreground text-balance">{description}</p>
          </CardContent>
        </Card>
      </div>

      {/* Timeline dot */}
      <div className="relative">
        <div
          className={`w-4 h-4 rounded-full border-4 border-accent bg-background transition-all duration-700 ${
            inView ? "scale-100" : "scale-0"
          }`}
        />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-accent rounded-full animate-pulse" />
      </div>

      <div className="flex-1" />
    </div>
  )
}
