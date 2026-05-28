import { InstagramIcon, GithubIcon, LinkedinIcon, MailIcon } from './Icons'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-ink text-bg pt-[clamp(60px,8vw,96px)]">
      <div className="mx-auto w-full max-w-[1320px] px-5 md:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 pb-16">

          {/* Brand */}
          <div>
            <span
              className="leading-none tracking-[-0.025em]"
              style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 400, fontSize: 'clamp(1.8rem,3vw,2.4rem)', color: 'var(--color-bg)' }}
            >
              ximegurumis
            </span>
            <p className="text-sm leading-[1.7] mt-4 max-w-[280px]" style={{ color: 'rgba(251,248,245,0.55)' }}>
              Amigurumis tejidos a mano en Cuernavaca, MX. Pedidos personalizados con cariño, envíos a toda la república.
            </p>
            <div className="flex gap-2.5 mt-6">
              {[
                { href: 'https://www.instagram.com/xime_gurumis', label: 'Instagram', Icon: InstagramIcon },
                { href: 'mailto:hola@ximegurumis.mx', label: 'Email', Icon: MailIcon },
              ].map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noopener' : undefined}
                  aria-label={label}
                  className="w-[38px] h-[38px] rounded-full border border-[rgba(251,248,245,0.15)] flex items-center justify-center no-underline transition-all hover:bg-[rgba(251,248,245,0.1)] hover:border-[rgba(251,248,245,0.3)]"
                  style={{ color: 'rgba(251,248,245,0.7)' }}
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {/* Tienda */}
          <div className="flex flex-col gap-2.5">
            <h4
              className="mb-2"
              style={{ fontFamily: 'var(--font-mono)', fontSize: 9, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'rgba(251,248,245,0.4)' }}
            >
              Tienda
            </h4>
            {[
              { label: 'Catálogo', href: '#catalogo' },
              { label: 'Contacto', href: '#contacto' },
            ].map(({ label, href }) => (
              <a
                key={label}
                href={href}
                className="text-sm no-underline flex items-center gap-2 transition-colors hover:text-bg"
                style={{ color: 'rgba(251,248,245,0.65)' }}
              >
                {label}
              </a>
            ))}
          </div>

          {/* Contacto */}
          <div className="flex flex-col gap-2.5">
            <h4
              className="mb-2"
              style={{ fontFamily: 'var(--font-mono)', fontSize: 9, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'rgba(251,248,245,0.4)' }}
            >
              Contacto
            </h4>
            <a
              href="https://www.instagram.com/xime_gurumis"
              target="_blank"
              rel="noopener"
              className="text-sm no-underline flex items-center gap-2 transition-colors hover:text-bg"
              style={{ color: 'rgba(251,248,245,0.65)' }}
            >
              @xime_gurumis
            </a>
            <span className="text-sm" style={{ color: 'rgba(251,248,245,0.65)' }}>Cuernavaca, Morelos · MX</span>
          </div>

          {/* Dev */}
          <div className="flex flex-col gap-2.5">
            <h4
              className="mb-2"
              style={{ fontFamily: 'var(--font-mono)', fontSize: 9, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'rgba(251,248,245,0.4)' }}
            >
              Desarrollado por
            </h4>
            <p className="text-sm leading-[1.6] m-0" style={{ color: 'rgba(251,248,245,0.6)' }}>
              <strong style={{ color: 'var(--color-bg)' }}>Christian Aviles</strong><br />
              Frontend Developer & Web Designer
            </p>
            <div className="flex flex-col gap-2 mt-2">
              {[
                { href: 'https://github.com/Chr111111s', label: 'GitHub', Icon: GithubIcon },
                { href: 'https://www.linkedin.com/in/christian-aviles-sotelo-5b1893362/', label: 'LinkedIn', Icon: LinkedinIcon },
                { href: 'mailto:avilessotelochristian@gmail.com', label: 'Email', Icon: MailIcon },
                { href: 'https://www.instagram.com/chriisaviles', label: 'Instagram', Icon: InstagramIcon },
              ].map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noopener' : undefined}
                  className="text-sm no-underline flex items-center gap-2 transition-colors hover:text-bg"
                  style={{ color: 'rgba(251,248,245,0.65)' }}
                >
                  <Icon /> {label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div
          className="flex justify-between items-center gap-4 flex-wrap py-[22px] border-t text-[12px]"
          style={{ borderColor: 'rgba(251,248,245,0.1)', color: 'rgba(251,248,245,0.35)' }}
        >
          <span>© {year} ximegurumis · todos los derechos reservados</span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase' }}>
            made with hilo & love
          </span>
        </div>
      </div>
    </footer>
  )
}
