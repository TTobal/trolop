# Configuración del Sistema de Citas - Trolop

## Funcionalidad Implementada

El sistema de agendamiento de citas ahora es 100% funcional y envía correos electrónicos automáticamente cuando un cliente agenda una cita.

### Características:

✅ Formulario de agendamiento completo
✅ Validación de datos en tiempo real
✅ Envío automático de email al administrador con los detalles de la cita
✅ Envío automático de email de confirmación al cliente
✅ Diseño profesional de emails con HTML
✅ Manejo de errores y notificaciones al usuario

## Configuración Requerida

### 1. Crear cuenta en Resend

1. Ve a [https://resend.com](https://resend.com)
2. Crea una cuenta gratuita (incluye 100 emails/día gratis)
3. Verifica tu email

### 2. Obtener API Key

1. En el dashboard de Resend, ve a "API Keys"
2. Crea una nueva API key
3. Copia la key (comienza con `re_`)

### 3. Configurar Variables de Entorno en v0

En la interfaz de v0:

1. Abre el sidebar izquierdo
2. Haz clic en "Vars" (Variables de entorno)
3. Agrega las siguientes variables:

\`\`\`
RESEND_API_KEY=tu_api_key_aqui
ADMIN_EMAIL=tu_email@ejemplo.com
\`\`\`

### 4. (Opcional) Configurar Dominio Personalizado

Para usar tu propio dominio (ej: contacto@trolop.cl):

1. En Resend, ve a "Domains"
2. Agrega tu dominio
3. Configura los registros DNS según las instrucciones
4. Una vez verificado, actualiza el archivo `app/actions/appointments.ts`:
   - Cambia `from: "Trolop Taller <onboarding@resend.dev>"` 
   - Por `from: "Trolop Taller <contacto@tudominio.cl>"`

## Cómo Funciona

### Cuando un cliente agenda una cita:

1. **Cliente completa el formulario** con sus datos y preferencias
2. **Sistema valida** toda la información
3. **Se envían 2 emails automáticamente:**
   - 📧 **Email al administrador** con todos los detalles de la cita
   - 📧 **Email de confirmación al cliente** con resumen de su solicitud
4. **Notificación en pantalla** confirma que la cita fue agendada
5. **Formulario se limpia** automáticamente

### Información incluida en los emails:

- Nombre del cliente
- Email y teléfono de contacto
- Marca y modelo del vehículo
- Tipo de servicio solicitado
- Fecha y hora preferida
- Descripción del problema o servicio

## Personalización

### Cambiar el email del remitente:

Edita `app/actions/appointments.ts` línea 15:
\`\`\`typescript
from: "Tu Nombre <tu@email.com>"
\`\`\`

### Modificar el diseño de los emails:

Los emails usan HTML con estilos inline. Puedes personalizar:
- Colores (actualmente verde #10b981)
- Textos y mensajes
- Estructura y formato

### Agregar más campos al formulario:

1. Agrega el campo en `components/appointment-section.tsx`
2. Actualiza la interfaz `AppointmentData` en `app/actions/appointments.ts`
3. Incluye el nuevo campo en el HTML del email

## Pruebas

Para probar el sistema:

1. Completa el formulario de citas
2. Verifica que recibes el email en ADMIN_EMAIL
3. Verifica que el cliente recibe su confirmación
4. Revisa los logs en la consola si hay errores

## Límites del Plan Gratuito de Resend

- 100 emails por día
- 3,000 emails por mes
- Perfecto para empezar y probar

Para más volumen, considera actualizar a un plan pago.

## Soporte

Si tienes problemas:
- Verifica que las variables de entorno estén correctamente configuradas
- Revisa la consola del navegador para errores
- Asegúrate de que tu API key de Resend sea válida
