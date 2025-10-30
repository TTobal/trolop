"use server"

import { Resend } from "resend"

export interface AppointmentData {
  name: string
  phone: string
  email: string
  vehicle: string
  service: string
  date: string
  time: string
  message: string
}

export async function createAppointment(data: AppointmentData) {
  try {
    const apiKey = process.env.RESEND_API_KEY
    const adminEmail = process.env.ADMIN_EMAIL

    if (!apiKey) {
      console.error("[v0] RESEND_API_KEY is not configured")
      return {
        success: false,
        message: "El sistema de correo no está configurado. Por favor, contacta al administrador.",
      }
    }

    if (!adminEmail) {
      console.error("[v0] ADMIN_EMAIL is not configured")
      return {
        success: false,
        message: "El correo de administrador no está configurado. Por favor, contacta al administrador.",
      }
    }

    const resend = new Resend(apiKey)

    // Send email notification to admin with all appointment details
    const emailResult = await resend.emails.send({
      from: "Trolop Taller <onboarding@resend.dev>",
      to: adminEmail,
      replyTo: data.email,
      subject: `Nueva Cita Agendada - ${data.name}`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <style>
              body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
              .container { max-width: 600px; margin: 0 auto; padding: 20px; }
              .header { background: linear-gradient(135deg, #10b981 0%, #059669 100%); color: white; padding: 30px; text-align: center; border-radius: 8px 8px 0 0; }
              .content { background: #f9fafb; padding: 30px; border-radius: 0 0 8px 8px; }
              .info-row { margin: 15px 0; padding: 15px; background: white; border-radius: 6px; border-left: 4px solid #10b981; }
              .label { font-weight: bold; color: #059669; display: block; margin-bottom: 5px; }
              .value { color: #1f2937; }
              .footer { text-align: center; margin-top: 30px; color: #6b7280; font-size: 14px; }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h1 style="margin: 0;">🚗 Nueva Cita Agendada</h1>
                <p style="margin: 10px 0 0 0; opacity: 0.9;">Trolop Taller Automotriz</p>
              </div>
              <div class="content">
                <p style="font-size: 16px; margin-bottom: 25px;">Se ha recibido una nueva solicitud de cita:</p>
                
                <div class="info-row">
                  <span class="label">👤 Cliente:</span>
                  <span class="value">${data.name}</span>
                </div>
                
                <div class="info-row">
                  <span class="label">📧 Email:</span>
                  <span class="value">${data.email}</span>
                </div>
                
                <div class="info-row">
                  <span class="label">📱 Teléfono:</span>
                  <span class="value">${data.phone}</span>
                </div>
                
                <div class="info-row">
                  <span class="label">🚙 Vehículo:</span>
                  <span class="value">${data.vehicle}</span>
                </div>
                
                <div class="info-row">
                  <span class="label">🔧 Servicio:</span>
                  <span class="value">${getServiceName(data.service)}</span>
                </div>
                
                <div class="info-row">
                  <span class="label">📅 Fecha y Hora:</span>
                  <span class="value">${formatDate(data.date)} a las ${data.time}</span>
                </div>
                
                <div class="info-row">
                  <span class="label">💬 Descripción:</span>
                  <span class="value">${data.message}</span>
                </div>
                
                <div class="footer">
                  <p>Este correo fue generado automáticamente desde el sitio web de Trolop.</p>
                  <p><strong>IMPORTANTE:</strong> Por favor, contacta al cliente a ${data.email} o ${data.phone} para confirmar la cita.</p>
                  <p style="margin-top: 15px; font-size: 12px; color: #9ca3af;">
                    Nota: El cliente NO recibió correo de confirmación automático. Debes contactarlo manualmente.
                  </p>
                </div>
              </div>
            </div>
          </body>
        </html>
      `,
    })

    console.log("[v0] Appointment created successfully, admin email sent")

    return {
      success: true,
      message: "Cita agendada exitosamente. Nos pondremos en contacto contigo pronto para confirmar.",
    }
  } catch (error) {
    console.error("[v0] Error creating appointment:", error)
    return {
      success: false,
      message: "Hubo un error al agendar la cita. Por favor, intenta nuevamente o contáctanos directamente.",
    }
  }
}

function getServiceName(service: string): string {
  const services: Record<string, string> = {
    mantenimiento: "Mantenimiento preventivo",
    reparacion: "Reparación mecánica",
    electrico: "Sistema eléctrico",
    diagnostico: "Diagnóstico computarizado",
    inspeccion: "Inspección pre-compra",
    otro: "Otro servicio",
  }
  return services[service] || service
}

function formatDate(dateString: string): string {
  const date = new Date(dateString + "T00:00:00")
  return date.toLocaleDateString("es-CL", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  })
}
