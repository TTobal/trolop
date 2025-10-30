import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { ServicesSection } from "@/components/services-section"
import { CatalogSection } from "@/components/catalog-section"
import { AppointmentSection } from "@/components/appointment-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"
import { Toaster } from "@/components/ui/toaster"

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <CatalogSection />
        <AppointmentSection />
        <ContactSection />
      </main>
      <Footer />
      <Toaster />
    </div>
  )
}
