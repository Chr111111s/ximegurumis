const ITEMS = [
  {
    name: 'Marian R.',
    quote: 'Pedí el ramo para mi mamá y se puso a llorar. Está hecho con tanto detalle que no puedo creer que sea tejido.',
    city: 'CDMX',
  },
  {
    name: 'Sofía L.',
    quote: 'El junior h que me hizo Xime quedó idéntico, hasta los lentes. Mi novio enloqueció.',
    city: 'Guadalajara',
  },
  {
    name: 'Andrea P.',
    quote: 'Lambie es el regalo perfecto para baby shower. Lo voy a pedir 3 veces más este año.',
    city: 'Querétaro',
  },
]

export function Testimonials() {
  return (
    <section id="testimonios" className="section">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="section-eyebrow">№ 03 · clientas</span>
            <h2 className="section-title">
              lo que<br /><em>dicen</em>
            </h2>
          </div>
          <p className="section-desc">
            Testimonios reales de quienes ya tienen un ximegurumi en casa.
          </p>
        </div>
        <div className="testimonial-grid">
          {ITEMS.map((t, i) => (
            <figure key={i} className="testimonial-card">
              <div className="testimonial-stars" aria-label="5 estrellas">★ ★ ★ ★ ★</div>
              <blockquote>"{t.quote}"</blockquote>
              <figcaption>
                <strong>{t.name}</strong> <span>· {t.city}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
