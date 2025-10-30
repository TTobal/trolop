"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar, Clock, Wrench } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { createAppointment, type AppointmentData } from "@/app/actions/appointments"

export function AppointmentSection() {
  const { toast } = useToast()
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    const formData = new FormData(e.currentTarget)
    const data: AppointmentData = {
      name: formData.get("name") as string,
      phone: formData.get("phone") as string,
      email: formData.get("email") as string,
      vehicle: formData.get("vehicle") as string,
      service: formData.get("service") as string,
      date: formData.get("date") as string,
      time: formData.get("time") as string,
      message: formData.get("message") as string,
    }

    const result = await createAppointment(data)

    if (result.success) {
      toast({
        title: "¡Cita agendada exitosamente!",
        description: result.message,
      })
      ;(e.target as HTMLFormElement).reset()
    } else {
      toast({
        title: "Error al agendar cita",
        description: result.message,
        variant: "destructive",
      })
    }

    setIsSubmitting(false)
  }

  return (
    <section id="agendar-cita" className="py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
              Agenda tu <span className="text-primary">Visita Hoy</span>
            </h2>
            <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
              En Trolop, estamos listos para ayudarte con la mantención, diagnóstico o compra de tu vehículo. Contacta a
              nuestro equipo y recibe asesoría experta en cada etapa del proceso.
            </p>
          </div>

          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-2xl flex items-center gap-2">
                <Wrench className="w-6 h-6 text-primary" />
                Agendar Cita para Reparación
              </CardTitle>
              <CardDescription>Completa el formulario y nos pondremos en contacto contigo</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Nombre completo</Label>
                    <Input id="name" name="name" placeholder="Juan Pérez" required />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Teléfono</Label>
                    <Input id="phone" name="phone" type="tel" placeholder="+56 9 1234 5678" required />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Correo electrónico</Label>
                  <Input id="email" name="email" type="email" placeholder="juan@ejemplo.com" required />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="vehicle">Marca y modelo del vehículo</Label>
                    <Input id="vehicle" name="vehicle" placeholder="Toyota Hilux 2020" required />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="service">Tipo de servicio</Label>
                    <Select name="service" required>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecciona un servicio" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="mantenimiento">Mantenimiento preventivo</SelectItem>
                        <SelectItem value="reparacion">Reparación mecánica</SelectItem>
                        <SelectItem value="electrico">Sistema eléctrico</SelectItem>
                        <SelectItem value="diagnostico">Diagnóstico computarizado</SelectItem>
                        <SelectItem value="inspeccion">Inspección pre-compra</SelectItem>
                        <SelectItem value="otro">Otro</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="date">Fecha preferida</Label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input id="date" name="date" type="date" className="pl-10" required />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="time">Hora preferida</Label>
                    <div className="relative">
                      <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input id="time" name="time" type="time" className="pl-10" required />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Descripción del problema o servicio requerido</Label>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder="Describe brevemente el problema o servicio que necesitas..."
                    rows={4}
                    required
                  />
                </div>

                <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
                  {isSubmitting ? "Enviando..." : "Agendar Cita"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
