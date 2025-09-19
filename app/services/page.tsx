import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Star, Clock, Shield, Zap } from "lucide-react"
import ServiceCard from "@/components/service-card"
import { portfolioData } from "@/lib/portfolio-data"

export default function ServicesPage() {
  const { services } = portfolioData

  const benefits = [
    {
      icon: Star,
      title: "Quality Focused",
      description: "High-quality code and attention to detail in every project",
    },
    {
      icon: Clock,
      title: "Timely Delivery",
      description: "Meeting deadlines and delivering projects on schedule",
    },
    {
      icon: Shield,
      title: "Reliable Support",
      description: "Ongoing maintenance and support for all projects",
    },
    {
      icon: Zap,
      title: "Modern Tech",
      description: "Using the latest technologies and best practices",
    },
  ]

  return (
    <div className="pt-24 pb-16">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              My{" "}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Services</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-balance">
              Comprehensive development services to help bring your digital ideas to life with modern technologies and
              best practices.
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
            {services.map((service, index) => (
              <ServiceCard key={index} service={service} index={index} />
            ))}
          </div>

          {/* Why Choose Me */}
          <div className="mb-20">
            <h2 className="text-4xl font-bold text-center mb-12">
              Why{" "}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Choose Me
              </span>
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon
                return (
                  <Card
                    key={index}
                    className="text-center hover:border-accent/50 transition-all duration-300 hover:shadow-lg hover:shadow-accent/10"
                  >
                    <CardContent className="p-6">
                      <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-gradient-to-r from-primary to-secondary p-0.5">
                        <div className="w-full h-full rounded-full bg-card flex items-center justify-center">
                          <Icon className="w-6 h-6 text-accent" />
                        </div>
                      </div>
                      <h3 className="font-semibold mb-2 text-accent">{benefit.title}</h3>
                      <p className="text-sm text-muted-foreground text-balance">{benefit.description}</p>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>

          {/* Process */}
          <div className="mb-20">
            <h2 className="text-4xl font-bold text-center mb-12">
              My{" "}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Process</span>
            </h2>
            <div className="grid md:grid-cols-4 gap-6">
              {[
                {
                  step: "01",
                  title: "Discovery",
                  description: "Understanding your requirements and project goals",
                },
                {
                  step: "02",
                  title: "Planning",
                  description: "Creating detailed project roadmap and timeline",
                },
                {
                  step: "03",
                  title: "Development",
                  description: "Building your solution with regular updates",
                },
                {
                  step: "04",
                  title: "Delivery",
                  description: "Testing, deployment, and ongoing support",
                },
              ].map((phase, index) => (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center">
                    <span className="text-primary-foreground font-bold text-lg">{phase.step}</span>
                  </div>
                  <h3 className="font-semibold mb-2 text-accent">{phase.title}</h3>
                  <p className="text-sm text-muted-foreground text-balance">{phase.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Pricing */}
          <div className="mb-20">
            <h2 className="text-4xl font-bold text-center mb-12">
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Pricing</span>
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  name: "Starter",
                  price: "$2,500",
                  description: "Perfect for small projects and MVPs",
                  features: [
                    "Single page application",
                    "Responsive design",
                    "Basic SEO optimization",
                    "1 month support",
                  ],
                },
                {
                  name: "Professional",
                  price: "$5,000",
                  description: "Ideal for medium-sized applications",
                  features: [
                    "Multi-page application",
                    "Database integration",
                    "User authentication",
                    "API development",
                    "3 months support",
                  ],
                  popular: true,
                },
                {
                  name: "Enterprise",
                  price: "Custom",
                  description: "For large-scale applications",
                  features: [
                    "Complex web applications",
                    "Microservices architecture",
                    "Cloud deployment",
                    "Performance optimization",
                    "6 months support",
                  ],
                },
              ].map((plan, index) => (
                <Card
                  key={index}
                  className={`relative hover:border-accent/50 transition-all duration-300 hover:shadow-xl hover:shadow-accent/10 ${
                    plan.popular ? "border-accent/50 shadow-lg shadow-accent/10" : ""
                  }`}
                >
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                      <Badge className="bg-accent text-accent-foreground">Most Popular</Badge>
                    </div>
                  )}
                  <CardContent className="p-6 text-center">
                    <h3 className="text-xl font-semibold mb-2">{plan.name}</h3>
                    <div className="text-3xl font-bold text-accent mb-2">{plan.price}</div>
                    <p className="text-muted-foreground mb-6 text-balance">{plan.description}</p>
                    <ul className="space-y-2 mb-6">
                      {plan.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="text-sm text-muted-foreground">
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Button
                      className={`w-full ${plan.popular ? "bg-accent hover:bg-accent/90 text-accent-foreground" : ""}`}
                      variant={plan.popular ? "default" : "outline"}
                    >
                      Get Started
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center">
            <div className="bg-gradient-to-r from-primary/10 via-transparent to-secondary/10 rounded-lg p-8 border border-accent/20">
              <h3 className="text-2xl font-bold mb-4 text-accent">Ready to Start Your Project?</h3>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto text-balance">
                Let's discuss your project requirements and how I can help bring your vision to life.
              </p>
              <Button size="lg" className="bg-primary hover:bg-primary/90">
                Get a Free Quote
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
