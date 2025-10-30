import { Button } from "@/components/ui/button"
import Link from "next/link"

export function HeroSection() {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center pt-20">
      <div className="absolute inset-0 z-0">
        <img
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/%7B4FC75038-57C7-4B65-9CEA-855CD1E32BAE%7D-EhK9tQcp3AwEh2apKlkD6ALF364YIS.png"
          alt="Taller automotriz"
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/50" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-block px-4 py-2 bg-secondary rounded-full">
              <p className="text-sm font-medium text-primary">Taller automotriz especializado</p>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-balance">
              Bienvenido a <span className="text-primary">Trolop</span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground text-pretty leading-relaxed">
              Servicios modernos, atención personalizada y soluciones precisas para tu vehículo en Santiago.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="text-base">
                <Link href="#servicios">Explorar servicios</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="text-base bg-transparent">
                <Link href="#catalogo">Ver catálogo</Link>
              </Button>
            </div>
          </div>

          <div className="relative hidden md:block">
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/%7B4FC75038-57C7-4B65-9CEA-855CD1E32BAE%7D-EhK9tQcp3AwEh2apKlkD6ALF364YIS.png"
              alt="Mecánico trabajando"
              className="rounded-lg shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
