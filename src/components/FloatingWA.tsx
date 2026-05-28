import { WhatsAppIcon } from './Icons'

export function FloatingWA() {
  return (
    <a
      className="float-wa"
      href="https://wa.me/527775201281?text=%C2%A1Hola%20Xime!%20me%20interesan%20tus%20amigurumis%20%E2%9C%A8"
      target="_blank"
      rel="noopener"
      aria-label="Contactar por WhatsApp"
    >
      <WhatsAppIcon />
      <span>Escríbeme</span>
    </a>
  )
}
