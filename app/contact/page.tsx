import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Mail, Phone, MapPin, Clock, Github, Linkedin, Twitter, Instagram, MessageCircle } from "lucide-react"
import Link from "next/link"
import ContactForm from "@/components/contact-form"
import { portfolioData } from "@/lib/portfolio-data"

export default function ContactPage() {
  const { personal } = portfolioData

  const contactMethods = [
    {
      icon: Mail,
      title: "Email",
      value: personal.email,
      description: "Best for detailed project discussions",
      href: `mailto:${personal.email}`,
      color: "text-blue-400",
    },
    {
      icon: Phone,
      title: "Phone",
      value: personal.phone,
      description: "Available Mon-Fri, 9AM-6PM PST",
      href: `tel:${personal.phone}`,
      color: "text-green-400",
    },
    {
      icon: MapPin,
      title: "Location",
      value: personal.location,
      description: "Available for local meetings",
      href: "#",
      color: "text-red-400",
    },
    {
      icon: MessageCircle,
      title: "Response Time",
      value: "Within 24 hours",
      description: "I'll get back to you quickly",
      href: "#",
      color: "text-purple-400",
    },
  ]

  const socialLinks = [
    {
      icon: Github,
      name: "GitHub",
      href: personal.social.github,
      color: "hover:text-gray-400",
    },
    {
      icon: Linkedin,
      name: "LinkedIn",
      href: personal.social.linkedin,
      color: "hover:text-blue-400",
    },
    {
      icon: Twitter,
      name: "Twitter",
      href: personal.social.twitter,
      color: "hover:text-sky-400",
    },
    {
      icon: Instagram,
      name: "Instagram",
      href: personal.social.instagram,
      color: "hover:text-pink-400",
    },
  ]

  return (
    <div className="pt-24 pb-16">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Get In{" "}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Touch</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-balance">
              Ready to start your next project? I'd love to hear about your ideas and discuss how we can bring them to
              life together.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact Information */}
            <div className="lg:col-span-1 space-y-8">
              {/* Contact Methods */}
              <div className="space-y-6">
                {contactMethods.map((method, index) => {
                  const Icon = method.icon
                  return (
                    <Card
                      key={index}
                      className="group hover:border-accent/50 transition-all duration-300 hover:shadow-lg hover:shadow-accent/10"
                    >
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 rounded-full bg-gradient-to-r from-primary to-secondary p-0.5 flex-shrink-0">
                            <div className="w-full h-full rounded-full bg-card flex items-center justify-center">
                              <Icon className={`w-5 h-5 ${method.color}`} />
                            </div>
                          </div>
                          <div className="flex-1">
                            <h3 className="font-semibold mb-1 group-hover:text-accent transition-colors">
                              {method.title}
                            </h3>
                            <p className="text-foreground font-medium mb-1">{method.value}</p>
                            <p className="text-sm text-muted-foreground">{method.description}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>

              {/* Social Links */}
              <Card className="hover:border-accent/50 transition-all duration-300">
                <CardHeader>
                  <CardTitle className="text-xl text-accent">Connect With Me</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    {socialLinks.map((social, index) => {
                      const Icon = social.icon
                      return (
                        <Link
                          key={index}
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`flex items-center gap-3 p-3 rounded-lg border border-border hover:border-accent/50 transition-all duration-300 hover:bg-accent/5 ${social.color}`}
                        >
                          <Icon className="w-5 h-5" />
                          <span className="text-sm font-medium">{social.name}</span>
                        </Link>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>

              {/* Availability */}
              <Card className="bg-gradient-to-r from-primary/10 via-transparent to-secondary/10 border-accent/20">
                <CardContent className="p-6 text-center">
                  <Clock className="w-8 h-8 mx-auto mb-3 text-accent" />
                  <h3 className="font-semibold mb-2 text-accent">Current Availability</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    I'm currently accepting new projects and would love to discuss your ideas.
                  </p>
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-500/10 text-green-400 rounded-full text-sm">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                    Available for new projects
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <ContactForm />
            </div>
          </div>

          {/* Map Section */}
          <div className="mt-16">
            <Card className="overflow-hidden hover:border-accent/50 transition-all duration-300">
              <CardHeader>
                <CardTitle className="text-2xl text-accent">Location</CardTitle>
                <p className="text-muted-foreground">Based in {personal.location}</p>
              </CardHeader>
              <CardContent className="p-0">
                <div className="w-full h-64 bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="w-12 h-12 mx-auto mb-4 text-accent" />
                    <p className="text-muted-foreground">Interactive map would be embedded here</p>
                    <p className="text-sm text-muted-foreground mt-2">
                      Google Maps integration available in production
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* FAQ Section */}
          <div className="mt-16">
            <h2 className="text-3xl font-bold text-center mb-12">
              Frequently{" "}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Asked Questions
              </span>
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  question: "What's your typical project timeline?",
                  answer:
                    "Project timelines vary based on complexity, but most projects take 2-8 weeks from start to finish. I'll provide a detailed timeline during our initial consultation.",
                },
                {
                  question: "Do you work with international clients?",
                  answer:
                    "I work with clients worldwide and am comfortable with different time zones. Most communication happens via email and scheduled video calls.",
                },
                {
                  question: "What's included in your development services?",
                  answer:
                    "My services include planning, design, development, testing, deployment, and post-launch support. I also provide documentation and training as needed.",
                },
                {
                  question: "How do you handle project communication?",
                  answer:
                    "I believe in transparent communication with regular updates, milestone reviews, and am always available for questions via email or scheduled calls.",
                },
              ].map((faq, index) => (
                <Card key={index} className="hover:border-accent/50 transition-all duration-300">
                  <CardContent className="p-6">
                    <h3 className="font-semibold mb-3 text-accent">{faq.question}</h3>
                    <p className="text-muted-foreground text-balance">{faq.answer}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
