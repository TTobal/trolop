"use client"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Gauge, Calendar, DollarSign } from "lucide-react"

export function CatalogSection() {
  const vehicles = [
    {
      id: 1,
      category: "suv",
      name: "Toyota Hilux 2020",
      year: 2020,
      km: "45.000 km",
      price: "$18.990.000 CLP",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/%7B40EA2D34-5041-4A90-882D-920F8B14FCE4%7D-nZfyOEXSfzuvhkmEjSYtN9WSah9We9.png",
      features: ["4x4", "Diesel", "Automática"],
      condition: "Excelente",
    },
    {
      id: 2,
      category: "suv",
      name: "Nissan NP300 2019",
      year: 2019,
      km: "60.500 km",
      price: "$15.990.000 CLP",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/%7B40EA2D34-5041-4A90-882D-920F8B14FCE4%7D-nZfyOEXSfzuvhkmEjSYtN9WSah9We9.png",
      features: ["4x2", "Diesel", "Manual"],
      condition: "Muy bueno",
    },
    {
      id: 3,
      category: "sedan",
      name: "Toyota Corolla 2021",
      year: 2021,
      km: "32.000 km",
      price: "$14.500.000 CLP",
      image: "/toyota-corolla-sedan.png",
      features: ["Híbrido", "Automática", "Full equipo"],
      condition: "Como nuevo",
    },
    {
      id: 4,
      category: "sedan",
      name: "Mazda 3 2020",
      year: 2020,
      km: "48.000 km",
      price: "$12.990.000 CLP",
      image: "/mazda-3-sedan.jpg",
      features: ["Bencina", "Automática", "Cuero"],
      condition: "Excelente",
    },
    {
      id: 5,
      category: "compacto",
      name: "Suzuki Swift 2021",
      year: 2021,
      km: "25.000 km",
      price: "$9.990.000 CLP",
      image: "/suzuki-swift-compact-car.jpg",
      features: ["Bencina", "Manual", "Aire acondicionado"],
      condition: "Excelente",
    },
    {
      id: 6,
      category: "compacto",
      name: "Hyundai i10 2020",
      year: 2020,
      km: "38.000 km",
      price: "$7.990.000 CLP",
      image: "/hyundai-i10-compact.jpg",
      features: ["Bencina", "Manual", "Económico"],
      condition: "Muy bueno",
    },
  ]

  const categories = [
    { value: "todos", label: "Todos los Vehículos" },
    { value: "suv", label: "SUV Moderno" },
    { value: "sedan", label: "Sedán Familiar" },
    { value: "compacto", label: "Auto Compacto" },
  ]

  return (
    <section id="catalogo" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
            Explora Nuestro <span className="text-primary">Catálogo de Vehículos</span>
          </h2>
          <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
            Descubre nuestra selección de autos inspeccionados y listos para entregar desempeño confiable. Haz clic en
            una categoría para ver ejemplos de modelos disponibles, con detalles como modelo, año, kilometraje y precio.
          </p>
        </div>

        <Tabs defaultValue="todos" className="w-full">
          <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-2 md:grid-cols-4 mb-12">
            {categories.map((category) => (
              <TabsTrigger key={category.value} value={category.value}>
                {category.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {categories.map((category) => (
            <TabsContent key={category.value} value={category.value}>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {vehicles
                  .filter((vehicle) => category.value === "todos" || vehicle.category === category.value)
                  .map((vehicle) => (
                    <Card
                      key={vehicle.id}
                      className="bg-card border-border overflow-hidden hover:border-primary transition-all"
                    >
                      <div className="relative h-48 bg-muted">
                        <img
                          src={vehicle.image || "/placeholder.svg"}
                          alt={vehicle.name}
                          className="w-full h-full object-cover"
                        />
                        <Badge className="absolute top-4 right-4 bg-primary text-primary-foreground">
                          {vehicle.condition}
                        </Badge>
                      </div>
                      <CardHeader>
                        <CardTitle className="text-xl">{vehicle.name}</CardTitle>
                        <CardDescription className="flex flex-wrap gap-2 mt-2">
                          {vehicle.features.map((feature, idx) => (
                            <Badge key={idx} variant="secondary" className="text-xs">
                              {feature}
                            </Badge>
                          ))}
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Calendar className="w-4 h-4" />
                          <span>{vehicle.year}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Gauge className="w-4 h-4" />
                          <span>{vehicle.km}</span>
                        </div>
                        <div className="flex items-center gap-2 text-2xl font-bold text-primary">
                          <DollarSign className="w-6 h-6" />
                          <span>{vehicle.price}</span>
                        </div>
                      </CardContent>
                      <CardFooter>
                        <Button className="w-full bg-transparent" variant="outline">
                          Ver detalles
                        </Button>
                      </CardFooter>
                    </Card>
                  ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  )
}
