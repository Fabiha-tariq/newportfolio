import { portfolioData } from "@/lib/portfolio-data"

export default function StructuredData() {
  const { personal, skills, experience } = portfolioData

  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: personal.name,
    jobTitle: personal.title,
    description: personal.bio,
    url: personal.website,
    email: personal.email,
    telephone: personal.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: personal.location.split(", ")[0],
      addressRegion: personal.location.split(", ")[1],
    },
    sameAs: [personal.social.github, personal.social.linkedin, personal.social.twitter, personal.social.instagram],
    knowsAbout: skills.map((skill) => skill.name),
    worksFor: experience.map((exp) => ({
      "@type": "Organization",
      name: exp.company,
    })),
  }

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: `${personal.name} - Portfolio`,
    description: `Professional portfolio of ${personal.name}, ${personal.title}`,
    url: personal.website,
    author: {
      "@type": "Person",
      name: personal.name,
    },
    inLanguage: "en-US",
  }

  const professionalServiceSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: `${personal.name} - ${personal.title}`,
    description: personal.bio,
    provider: {
      "@type": "Person",
      name: personal.name,
      email: personal.email,
      telephone: personal.phone,
    },
    areaServed: "Worldwide",
    serviceType: "Software Development",
    url: personal.website,
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(professionalServiceSchema),
        }}
      />
    </>
  )
}
