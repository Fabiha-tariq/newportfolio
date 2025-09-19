"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useInView } from "react-intersection-observer"
import { Code, Smartphone, Database, Cloud, Server, Users, ArrowRight, CheckCircle } from "lucide-react"

interface Service {
  title: string
  description: string
  icon: string
  features: string[]
}

interface ServiceCardProps {
  service: Service
  index: number
}

const iconMap = {
  Code,
  Smartphone,
  Database,
  Cloud,
  Server,
  Users,
}

export default function ServiceCard({ service, index }: ServiceCardProps) {
  const { ref, inView } = useInView({
    threshold: 0.2,
    triggerOnce: true,
  })

  const IconComponent = iconMap[service.icon as keyof typeof iconMap] || Code

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <Card className="group h-full hover:border-accent/50 transition-all duration-300 hover:shadow-xl hover:shadow-accent/10 hover:-translate-y-2 relative overflow-hidden">
        {/* Gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        <CardHeader className="text-center relative z-10">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-primary to-secondary p-0.5 group-hover:animate-pulse">
            <div className="w-full h-full rounded-full bg-card flex items-center justify-center">
              <IconComponent className="w-8 h-8 text-accent" />
            </div>
          </div>
          <CardTitle className="text-xl group-hover:text-accent transition-colors">{service.title}</CardTitle>
        </CardHeader>

        <CardContent className="relative z-10 flex flex-col h-full">
          <p className="text-muted-foreground mb-6 text-balance flex-grow">{service.description}</p>

          <div className="space-y-4">
            <div className="space-y-2">
              {service.features.map((feature, featureIndex) => (
                <div key={featureIndex} className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-accent flex-shrink-0" />
                  <span className="text-sm text-muted-foreground">{feature}</span>
                </div>
              ))}
            </div>

            <Button
              variant="outline"
              className="w-full group/btn border-accent text-accent hover:bg-accent hover:text-accent-foreground bg-transparent"
            >
              Learn More
              <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
