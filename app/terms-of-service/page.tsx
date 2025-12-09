import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({ title: 'Términos y Condiciones' })

export default function TermsOfService() {
  return (
    <div className="divide-y divide-gray-200 dark:divide-gray-700">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="space-y-2 pb-8 pt-6 md:space-y-5">
          <h1 className="text-3xl font-extrabold leading-9 tracking-tight text-gray-900 dark:text-gray-100 sm:text-4xl sm:leading-10 md:text-6xl md:leading-14">
            Términos y Condiciones
          </h1>
        </div>
        <div className="items-start space-y-2 xl:grid xl:grid-cols-3 xl:gap-x-8 xl:space-y-0">
          <div className="prose max-w-none pb-8 pt-8 dark:prose-invert xl:col-span-3">
            <p>Fecha de última actualización: 3 de Septiembre de 2025</p>

            <h2>1. Aceptación de los Términos</h2>
            <p>
              Al acceder o utilizar Abianic ("el Servicio"), usted reconoce haber leído, entendido y
              aceptado estos Términos y Condiciones. Si no está de acuerdo con ellos, debe dejar de
              utilizar la plataforma inmediatamente.
            </p>

            <h2>2. Descripción del Servicio</h2>
            <p>
              Abianic es una plataforma SaaS que permite a profesionales y emprendedores automatizar
              la gestión de reservas de turnos tanto online como por WhatsApp mediante la API de
              WhatsApp Business. El Servicio también permite la integración con Google Calendar y
              Google Meet para la creación y sincronización de citas.
            </p>

            <h2>3. Integraciones con Terceros</h2>
            <h3>3.1 Google Calendar y Google Meet</h3>
            <p>
              Para utilizar ciertas funcionalidades, puede otorgar permisos a Abianic para acceder a
              su cuenta de Google. Usted puede revocar este acceso en cualquier momento desde la
              configuración de seguridad de Google. El uso de estos datos se detalla en nuestra
              Política de Privacidad.
            </p>

            <h3>3.2 WhatsApp Business API</h3>
            <p>
              Si conecta un número de WhatsApp Business, usted declara que es titular o está
              autorizado para administrarlo. La desconexión del número debe gestionarse desde Meta
              Business Suite, en la sección de Partners.
            </p>

            <h2>4. Cuentas de Usuario</h2>
            <ul>
              <li>Debe proporcionar información veraz y completa al crear una cuenta.</li>
              <li>Es responsable de mantener la confidencialidad de sus credenciales.</li>
              <li>Es responsable de todas las actividades realizadas desde su cuenta.</li>
              <li>
                Debe notificar cualquier uso no autorizado enviando un correo a admin@abianic.com.
              </li>
            </ul>

            <h2>5. Uso Permitido del Servicio</h2>
            <p>Usted se compromete a no utilizar el Servicio para:</p>
            <ul>
              <li>Actividades ilegales, fraudulentas o que violen leyes aplicables.</li>
              <li>Enviar spam, contenido no solicitado o mensajes abusivos.</li>
              <li>
                Interferir con la infraestructura del Servicio o intentar acceder a funciones no
                autorizadas.
              </li>
              <li>
                Manipular, modificar o intentar descompilar cualquier componente del software.
              </li>
            </ul>

            <h2>6. Planes, Pagos y Facturación</h2>
            <p>
              Algunos servicios de Abianic pueden requerir el pago de una suscripción. Al adquirir
              un plan, usted acepta:
            </p>
            <ul>
              <li>Proveer información de facturación válida.</li>
              <li>Que los cargos se realicen de manera recurrente según el plan seleccionado.</li>
              <li>
                Que la falta de pago puede resultar en la suspensión o cancelación de su cuenta.
              </li>
            </ul>
            <p>
              Todos los precios pueden cambiar según consideraciones comerciales. Notificaremos
              aumentos con antelación razonable.
            </p>

            <h2>7. Propiedad Intelectual</h2>
            <p>
              Abianic, su marca, su código, su diseño y todos los elementos asociados son propiedad
              exclusiva del desarrollador. No se otorga ningún derecho de reproducción,
              redistribución o uso comercial no autorizado.
            </p>

            <h2>8. Suspensión y Terminación</h2>
            <p>Podemos suspender o cerrar cuentas cuando:</p>
            <ul>
              <li>Existiera incumplimiento de estos Términos.</li>
              <li>Se detecte uso fraudulento o abusivo del Servicio.</li>
              <li>Sea requerido por autoridad legal competente.</li>
            </ul>

            <h2>9. Limitación de Responsabilidad</h2>
            <p>
              El Servicio se ofrece "tal cual" y "según disponibilidad". Abianic no garantiza que el
              sistema esté libre de interrupciones o errores. En la máxima medida permitida por la
              ley, Abianic no será responsable por daños indirectos, incidentales, especiales o
              consecuentes derivados del uso del Servicio.
            </p>

            <h2>10. Modificaciones a los Términos</h2>
            <p>
              Podemos actualizar estos Términos en cualquier momento. Las modificaciones serán
              publicadas en esta página y su uso continuo del Servicio constituirá aceptación de los
              cambios.
            </p>

            <h2>11. Ley Aplicable</h2>
            <p>
              Estos Términos se regirán conforme a las leyes vigentes en su país de residencia o
              desde donde utilice el Servicio, salvo disposición legal en contrario.
            </p>

            <h2>12. Contacto</h2>
            <p>
              Si tiene preguntas sobre estos Términos, puede escribirnos a:{' '}
              <a href="mailto:admin@abianic.com">admin@abianic.com</a>.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
