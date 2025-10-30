import { Wrench, Users, Award, Clock } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export function AboutSection() {
  const features = [
    {
      icon: Wrench,
      title: "Experiencia Técnica",
      description: "Más de 15 años de experiencia en reparación y mantenimiento automotriz",
    },
    {
      icon: Users,
      title: "Equipo Profesional",
      description: "Técnicos certificados y capacitados en las últimas tecnologías",
    },
    {
      icon: Award,
      title: "Calidad Garantizada",
      description: "Garantía en todos nuestros servicios y repuestos originales",
    },
    {
      icon: Clock,
      title: "Atención Rápida",
      description: "Diagnóstico eficiente y tiempos de entrega optimizados",
    },
  ]

  return (
    <section id="sobre-nosotros" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
            Sobre <span className="text-primary">Nosotros</span>
          </h2>
          <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
            En Trolop, nos especializamos en brindar servicios automotrices de alta calidad. Nuestro compromiso es
            mantener tu vehículo en óptimas condiciones con atención personalizada y tecnología de punta.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="bg-card border-border hover:border-primary transition-colors">
              <CardContent className="p-6 space-y-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">{feature.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
