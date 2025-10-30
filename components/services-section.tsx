import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Wrench, Cog, Droplet, Zap, Car, Shield } from "lucide-react"

export function ServicesSection() {
  const services = [
    {
      icon: Wrench,
      title: "Mantenimiento Preventivo",
      description: "Revisiones periódicas para mantener tu vehículo en óptimas condiciones",
      items: ["Cambio de aceite", "Filtros", "Revisión de frenos", "Alineación y balanceo"],
    },
    {
      icon: Cog,
      title: "Reparación Mecánica",
      description: "Diagnóstico y reparación de sistemas mecánicos complejos",
      items: ["Motor", "Transmisión", "Suspensión", "Sistema de escape"],
    },
    {
      icon: Zap,
      title: "Sistema Eléctrico",
      description: "Diagnóstico y reparación de componentes eléctricos y electrónicos",
      items: ["Batería", "Alternador", "Sistema de arranque", "Computadora"],
    },
    {
      icon: Droplet,
      title: "Sistema de Refrigeración",
      description: "Mantenimiento del sistema de enfriamiento del motor",
      items: ["Radiador", "Termostato", "Bomba de agua", "Mangueras"],
    },
    {
      icon: Car,
      title: "Diagnóstico Computarizado",
      description: "Escaneo completo con equipos de última generación",
      items: ["Lectura de códigos", "Análisis de sensores", "Calibración", "Reseteo"],
    },
    {
      icon: Shield,
      title: "Inspección Pre-compra",
      description: "Evaluación completa antes de adquirir un vehículo usado",
      items: ["Estado mecánico", "Carrocería", "Documentación", "Informe detallado"],
    },
  ]

  return (
    <section id="servicios" className="py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
            Nuestros Servicios <span className="text-primary">Especializados</span>
          </h2>
          <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
            Ofrecemos una amplia gama de servicios automotrices con tecnología de punta y personal altamente capacitado.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Card key={index} className="bg-card border-border hover:border-primary transition-all hover:shadow-lg">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <service.icon className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-xl">{service.title}</CardTitle>
                <CardDescription className="text-muted-foreground">{service.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {service.items.map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                      {item}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
