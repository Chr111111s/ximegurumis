const STEPS = [
  {
    n: '01',
    t: 'Idea',
    d: 'Platicamos sobre el amigurumi que imaginas: colores, tamaño, detalles, dedicatoria.',
    c: 'var(--rose)',
  },
  {
    n: '02',
    t: 'Diseño',
    d: 'Hago un boceto rápido y elegimos los hilos. Te mando una mini muestra de la paleta.',
    c: 'var(--lilac)',
  },
  {
    n: '03',
    t: 'Tejido',
    d: 'Tejo punto por punto. Cada pieza toma entre 6 y 20 horas dependiendo del detalle.',
    c: 'var(--sage)',
  },
  {
    n: '04',
    t: 'Entrega',
    d: 'Empacado bonito, listo para regalar. Envío con guía o entrega local en Cuernavaca.',
    c: 'var(--cream)',
  },
]

export function Process() {
  return (
    <section id="proceso" className="section section--alt">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="section-eyebrow">№ 02 · proceso</span>
            <h2 className="section-title">
              cómo<br /><em>se hacen</em>
            </h2>
          </div>
          <p className="section-desc">
            No es producción en masa: es tiempo, manos y paciencia. Así nace cada pieza.
          </p>
        </div>
        <div className="process-grid">
          {STEPS.map((s) => (
            <div key={s.n} className="process-card">
              <div className="process-num" style={{ background: s.c }}>{s.n}</div>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
