import { Card, CardContent } from "@/components/ui/card"
import { MapPin, Phone, Mail, Clock } from "lucide-react"

export function ContactSection() {
  const contactInfo = [
    {
      icon: MapPin,
      title: "Dirección",
      content: "Av. Libertador Bernardo O'Higgins 1234, Santiago, Chile",
    },
    {
      icon: Phone,
      title: "Teléfono",
      content: "+56 9 1234 5678",
      link: "tel:+56912345678",
    },
    {
      icon: Mail,
      title: "Email",
      content: "contacto@trolop.cl",
      link: "mailto:contacto@trolop.cl",
    },
    {
      icon: Clock,
      title: "Horario",
      content: "Lun - Vie: 9:00 - 18:00 | Sáb: 9:00 - 14:00",
    },
  ]

  return (
    <section id="contacto" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
            <span className="text-primary">Contáctanos</span>
          </h2>
          <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
            Estamos aquí para ayudarte. Visítanos o comunícate con nosotros para cualquier consulta.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {contactInfo.map((info, index) => (
            <Card key={index} className="bg-card border-border">
              <CardContent className="p-6 text-center space-y-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto">
                  <info.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold">{info.title}</h3>
                {info.link ? (
                  <a
                    href={info.link}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors block"
                  >
                    {info.content}
                  </a>
                ) : (
                  <p className="text-sm text-muted-foreground">{info.content}</p>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="bg-card border-border overflow-hidden">
          <div className="aspect-video bg-muted">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3329.4!2d-70.6506!3d-33.4489!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzPCsDI2JzU2LjAiUyA3MMKwMzknMDIuMiJX!5e0!3m2!1sen!2scl!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación de Trolop"
            />
          </div>
        </Card>
      </div>
    </section>
  )
}
