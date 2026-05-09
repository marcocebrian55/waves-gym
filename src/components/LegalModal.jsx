import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const CONTENT = {
  privacidad: {
    title: 'Política de Privacidad',
    body: `
      <h3>Responsable del tratamiento</h3>
      <p>Waves Gym S.L. · CIF: B-XXXXXXXX · info@wavesgym.eu · Gran Canaria, España.</p>

      <h3>Finalidad y base legal</h3>
      <p>Los datos personales que nos facilites a través del formulario de reserva (nombre, email, teléfono) serán tratados con la finalidad de gestionar tu solicitud de clase de cortesía y, si corresponde, tu suscripción. Base legal: ejecución de un contrato o interés legítimo.</p>

      <h3>Conservación de datos</h3>
      <p>Conservamos tus datos durante el tiempo necesario para la gestión del servicio y durante los plazos legales aplicables.</p>

      <h3>Destinatarios</h3>
      <p>No cedemos tus datos a terceros salvo obligación legal o proveedores de servicios estrictamente necesarios (hosting, email).</p>

      <h3>Tus derechos</h3>
      <p>Puedes ejercer tus derechos de acceso, rectificación, supresión, limitación, portabilidad y oposición escribiendo a info@wavesgym.eu. También puedes reclamar ante la AEPD (aepd.es).</p>
    `,
  },
  legal: {
    title: 'Aviso Legal',
    body: `
      <h3>Titular del sitio web</h3>
      <p>Waves Gym S.L. · CIF: B-XXXXXXXX · Domicilio: Gran Canaria, España · Email: info@wavesgym.eu</p>

      <h3>Objeto</h3>
      <p>El presente aviso legal regula el uso del sitio web métododual.wavesgym.eu, del que es titular Waves Gym S.L.</p>

      <h3>Propiedad intelectual</h3>
      <p>Todos los contenidos del sitio web (textos, imágenes, diseño) son propiedad de Waves Gym S.L. o de sus licenciantes y están protegidos por la normativa de propiedad intelectual.</p>

      <h3>Limitación de responsabilidad</h3>
      <p>Waves Gym S.L. no se hace responsable de los daños derivados del uso inadecuado de la web o de la información contenida en ella.</p>

      <h3>Legislación aplicable</h3>
      <p>Las presentes condiciones se rigen por la legislación española. Para cualquier controversia, las partes se someten a los Juzgados y Tribunales de Las Palmas de Gran Canaria.</p>
    `,
  },
  cookies: {
    title: 'Política de Cookies',
    body: `
      <h3>¿Qué son las cookies?</h3>
      <p>Las cookies son pequeños archivos de texto que se almacenan en tu dispositivo cuando visitas un sitio web. Nos ayudan a mejorar tu experiencia de navegación.</p>

      <h3>Cookies que utilizamos</h3>
      <p><strong>Cookies técnicas (necesarias):</strong> Imprescindibles para el funcionamiento básico del sitio. No requieren consentimiento.</p>
      <p><strong>Cookies analíticas:</strong> Nos permiten conocer cómo los usuarios interactúan con el sitio (páginas visitadas, tiempo de sesión). Solo se activan con tu consentimiento.</p>
      <p><strong>Cookies de terceros:</strong> El widget de reservas puede instalar cookies de la plataforma Cal.com. Consulta su política de privacidad para más información.</p>

      <h3>Cómo gestionar las cookies</h3>
      <p>Puedes aceptar o rechazar las cookies no esenciales a través del banner de cookies. También puedes configurar tu navegador para bloquearlas o eliminarlas en cualquier momento.</p>

      <h3>Más información</h3>
      <p>Para más información sobre el uso de cookies, escríbenos a info@wavesgym.eu.</p>
    `,
  },
  rgpd: {
    title: 'Información RGPD',
    body: `
      <h3>Reglamento General de Protección de Datos</h3>
      <p>En cumplimiento del Reglamento (UE) 2016/679 del Parlamento Europeo y del Consejo (RGPD) y la Ley Orgánica 3/2018 de Protección de Datos Personales (LOPDGDD), te informamos de lo siguiente:</p>

      <h3>Derechos que te asisten</h3>
      <p>• <strong>Acceso:</strong> Puedes solicitar qué datos personales tuyos tratamos.<br/>
      • <strong>Rectificación:</strong> Puedes solicitar la corrección de datos inexactos.<br/>
      • <strong>Supresión:</strong> Puedes solicitar el borrado de tus datos cuando ya no sean necesarios.<br/>
      • <strong>Limitación:</strong> Puedes solicitar que limitemos el tratamiento de tus datos.<br/>
      • <strong>Portabilidad:</strong> Puedes solicitar recibir tus datos en formato estructurado.<br/>
      • <strong>Oposición:</strong> Puedes oponerte al tratamiento de tus datos.</p>

      <h3>Cómo ejercer tus derechos</h3>
      <p>Enviando un email a info@wavesgym.eu con tu nombre, copia de tu DNI y la solicitud concreta. Responderemos en el plazo máximo de 30 días.</p>

      <h3>Reclamación ante la AEPD</h3>
      <p>Si consideras que el tratamiento de tus datos vulnera la normativa, tienes derecho a presentar una reclamación ante la Agencia Española de Protección de Datos (aepd.es).</p>
    `,
  },
}

export default function LegalModal({ type, onClose }) {
  const content = CONTENT[type]

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  if (!content) return null

  return (
    <AnimatePresence>
      <motion.div
        className="modal-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="modal-box"
          initial={{ opacity: 0, y: 30, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.3 }}
          onClick={e => e.stopPropagation()}
        >
          <button className="modal-close" onClick={onClose} aria-label="Cerrar">✕</button>
          <h2>{content.title}</h2>
          <div dangerouslySetInnerHTML={{ __html: content.body }} />
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
