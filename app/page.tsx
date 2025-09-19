import EnhancedHeroSection from "@/components/enhanced-hero-section"
import AboutPreview from "@/components/about-preview"
import FeaturedProjects from "@/components/featured-projects"

export default function HomePage() {
  return (
    <div className="pt-16 page-transition">
      <EnhancedHeroSection />
      <div data-animate="fade-in">
        <AboutPreview />
      </div>
      <div data-animate="slide-left">
        <FeaturedProjects />
      </div>
    </div>
  )
}
