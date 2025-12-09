import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({ title: 'Política de Privacidad' })

export default function PrivacyPolicy() {
  return (
    <div className="divide-y divide-gray-200 dark:divide-gray-700">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="space-y-2 pb-8 pt-6 md:space-y-5">
          <h1 className="text-3xl font-extrabold leading-9 tracking-tight text-gray-900 dark:text-gray-100 sm:text-4xl sm:leading-10 md:text-6xl md:leading-14">
            Política de Privacidad
          </h1>
        </div>
        <div className="items-start space-y-2 xl:grid xl:grid-cols-3 xl:gap-x-8 xl:space-y-0">
          <div className="prose max-w-none pb-8 pt-8 dark:prose-invert xl:col-span-3">
            <h2>Introducción</h2>
            <p>
              Abianic es una plataforma SaaS que permite a profesionales y emprendedores automatizar
              la gestión de reservas de turnos tanto de forma online como mediante WhatsApp usando
              la API de WhatsApp Business. También brindamos la opción de conectar cuentas de Google
              para utilizar Google Calendar y Google Meet. Esta Política de Privacidad describe cómo
              recopilamos, usamos, almacenamos y protegemos tu información.
            </p>

            <h2>Información que Recopilamos</h2>
            <h3>1. Información de WhatsApp Business API</h3>
            <p>
              Si conectas tu número o cuenta de WhatsApp Business, Abianic podrá procesar y
              almacenar:
            </p>
            <ul>
              <li>Identificadores del dispositivo o número de envío.</li>
              <li>
                Mensajes entrantes y salientes estrictamente necesarios para operar la
                automatización.
              </li>
              <li>
                Metadatos asociados a las conversaciones (horarios, IDs de mensajes, estados).
              </li>
            </ul>
            <p>
              Abianic no utiliza esta información para ningún propósito distinto al funcionamiento
              del servicio. No leemos ni procesamos mensajes para análisis externos o publicidad.
            </p>

            <h3>2. Información de Google</h3>
            <p>Si decides conectar tu cuenta de Google, solicitamos permisos limitados para:</p>
            <ul>
              <li>Crear, modificar y eliminar eventos en tu Google Calendar.</li>
              <li>Generar enlaces de Google Meet para tus citas virtuales.</li>
            </ul>
            <p>
              Abianic solo accede a la mínima información necesaria para operar estas funciones. No
              almacenamos datos personales adicionales de tu cuenta de Google.
            </p>

            <h2>Almacenamiento y Seguridad de los Datos</h2>
            <p>
              Abianic almacena de forma cifrada y segura los tokens de acceso de Google y WhatsApp
              necesarios para operar en tu nombre. Implementamos medidas de seguridad técnicas y
              administrativas para proteger tu información contra accesos no autorizados,
              alteraciones o divulgación.
            </p>
            <p>
              Nunca vendemos, comercializamos ni compartimos tu información con terceros, salvo
              cuando sea estrictamente necesario para prestar el servicio (por ejemplo, proveedores
              de infraestructura como hosting o servicios cloud), y siempre bajo estrictos acuerdos
              de confidencialidad.
            </p>

            <h2>Uso de la Información</h2>
            <p>Utilizamos la información recopilada únicamente para:</p>
            <ul>
              <li>Gestionar tus reservas y citas automáticas.</li>
              <li>Sincronizar tus eventos con Google Calendar.</li>
              <li>Generar enlaces de Google Meet.</li>
              <li>Enviar y recibir mensajes mediante la API oficial de WhatsApp Business.</li>
              <li>Brindarte soporte técnico y mejorar nuestra plataforma.</li>
            </ul>
            <p>
              El uso de la información derivada de Google se adhiere estrictamente a la{' '}
              <a
                href="https://developers.google.com/terms/api-services-user-data-policy"
                target="_blank"
                rel="noopener noreferrer"
              >
                Política de Datos de Usuario de los Servicios API de Google
              </a>{' '}
              y a los requisitos de Uso Limitado.
            </p>

            <h2>Retención y Eliminación de Datos</h2>
            <p>
              Conservamos tu información únicamente mientras tu cuenta esté activa o sea necesario
              para brindarte nuestros servicios. Puedes solicitar la eliminación completa de tu
              cuenta y datos enviando un correo a{' '}
              <a href="mailto:admin@abianic.com">admin@abianic.com</a>.
            </p>

            <h2>Revocación de Acceso</h2>
            <p>Puedes revocar el acceso otorgado a servicios externos en cualquier momento:</p>
            <ul>
              <li>
                Accesos de Google:{' '}
                <a
                  href="https://myaccount.google.com/permissions"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  https://myaccount.google.com/permissions
                </a>
              </li>
              <li>
                En el caso de WhatsApp Business, la desconexión o remoción del número debe
                gestionarse desde la administración de cuentas de WhatsApp en Meta Business Suite
                (Partners). Puedes hacerlo en:{' '}
                <a href="https://business.facebook.com" target="_blank" rel="noopener noreferrer">
                  https://business.facebook.com
                </a>{' '}
                — sección "Partners".
              </li>
            </ul>

            <h2>Transferencias Internacionales de Datos</h2>
            <p>
              Algunos proveedores de infraestructura pueden estar ubicados fuera de tu país. En
              estos casos, garantizamos que cumplan con estándares adecuados de protección de datos
              y que se adopten medidas contractuales y técnicas para salvaguardar tu información.
            </p>

            <h2>Derechos del Usuario</h2>
            <p>Tienes derecho a:</p>
            <ul>
              <li>Acceder a los datos que almacenamos sobre ti.</li>
              <li>Solicitar correcciones o actualizaciones.</li>
              <li>Solicitar la eliminación o portabilidad de tus datos.</li>
              <li>Retirar tu consentimiento en cualquier momento.</li>
            </ul>
            <p>
              Puedes ejercer estos derechos escribiendo a{' '}
              <a href="mailto:admin@abianic.com">admin@abianic.com</a>.
            </p>

            <h2>Cambios en esta Política</h2>
            <p>
              Podemos actualizar esta Política de Privacidad ocasionalmente. Si realizamos cambios
              significativos, te lo notificaremos dentro de la plataforma o por correo electrónico.
            </p>

            <h2>Contacto</h2>
            <p>
              Si tienes preguntas sobre esta Política de Privacidad o sobre cómo manejamos tu
              información, contáctanos en: <a href="mailto:admin@abianic.com">admin@abianic.com</a>.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
