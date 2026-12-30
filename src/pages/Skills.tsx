import ScrollReveal from '@/components/ScrollReveal'
import SEO from '@/components/SEO'
import { useLanguage } from '@/context/LanguageProvider'
import { Link } from 'react-router-dom'

const copy = {
  en: {
    kicker: 'Skills',
    title: 'Hospitality & F&B Operations Skills | Miami, FL',
    sub: 'Pre-opening leadership, cost control, team development, and operational systems built from 20 years in Miami F&B.',
    whatKicker: 'What I Do',
    whatTitle: 'What I Do and How It Translates to Results',
    summary: 'I specialize in making pre-opening phases predictable, controlled, and on-budget, from construction coordination through soft open and full launch. Every system I build is designed to be owned by your team after I leave.',
    sections: [
      { kicker: 'Pre-Opening', title: 'Pre-Opening Leadership', items: [
        'Built opening SOPs, staffing plans, and training roadmaps from scratch, covering FOH, BOH, banquets, and service outlets.',
        'Hired and trained opening teams, from sourcing and screening through onboarding and certification.',
        'Negotiated vendor contracts, established supply chain relationships, and implemented cost control frameworks before opening week.',
        'Coordinated with construction, ownership, and brand teams to align physical space, permits, and operational readiness.',
      ] },
      { kicker: 'Team Development', title: 'Training & Team Development', items: [
        'Designed structured training programs for servers, bartenders, supervisors, and banquet captains, with measurable milestones.',
        'Built learning paths by role, covering product knowledge, service sequence, POS operation, and safety compliance.',
        'Developed manager training protocols focused on scheduling, floor management, shift reporting, and team accountability.',
      ] },
      { kicker: 'Menu Strategy', title: 'Menu Engineering & Costing', items: [
        'Applied menu engineering principles (contribution margin analysis, item positioning, category mix) to increase check averages.',
        'Priced menus with full cost-build methodology, factoring in yield, waste, and target food cost by category.',
        'Collaborated with chefs on menu development from an operational and financial perspective, not just culinary.',
      ] },
      { kicker: 'Operations', title: 'Operations & Financial Management', items: [
        'Saved more than $180,000 a year by centralizing beverage purchasing across hotel banquets and outlets.',
        'Ran two restaurants at once, sharing staff, prep, and purchasing under tighter labor and prime cost control.',
        'Managed hotel in-room dining for 5,000+ partner rooms against a delivery standard of under 30 minutes.',
        'Work daily in Toast, Micros, Opera PMS, Restaurant365, 7shifts, SevenRooms, and Tripleseat.',
      ] },
      { kicker: 'Formats', title: 'Venue Types & Formats', items: [
        'Independent restaurants, upscale, casual, fast-casual, and bar-focused concepts.',
        'Hotel F&B programs, all-day dining, specialty restaurants, lobby bars, and in-room dining.',
        'Banquet and catering operations, from 50-person private dinners to 1,000+ person convention events.',
        'Multi-outlet hotel operations, coordinating across F&B, events, and rooms divisions.',
      ] },
    ],
    stats: [
      { num: '1,800', label: 'Guests at the SLS Brickell Grand Opening' },
      { num: '$180K+', label: 'Saved Yearly in Purchasing' },
      { num: '3', label: 'Openings Led' },
      { num: '20', label: 'Years in F&B Operations' },
    ],
    faqTitle: 'Common Questions',
    faq: [
      { q: 'Do you work with restaurants outside Miami?', a: 'Yes. My network and market knowledge are deepest in Miami and South Florida, and I also take projects in other markets when the fit is right. Reach out and let’s talk through the specifics.' },
      { q: 'How do you typically engage with a new client?', a: 'I embed alongside your existing team, not as a replacement, but as an operating layer that builds systems, fills gaps, and elevates the team already in place. Most engagements start with a scoping call to understand your operation, then a proposed scope and timeline.' },
      { q: 'What’s the difference between ongoing consulting and pre-opening support?', a: 'Pre-opening support is a fixed-scope project with GM-level oversight through launch. Ongoing consulting is month-to-month operational leadership scoped to your needs.' },
    ],
    ctaKicker: 'Work Together',
    ctaTitle: 'Ready to Put These Skills to Work?',
    ctaBody: 'Whether you’re opening a new concept, turning around a struggling operation, or building systems that scale, I can step in and run it.',
    ctaButton: 'Start the Conversation',
  },
  es: {
    kicker: 'Competencias',
    title: 'Competencias en Hospitalidad y Operaciones de A&B | Miami, FL',
    sub: 'Liderazgo de pre-apertura, control de costos, desarrollo de equipos y sistemas operativos con 20 años en A&B en Miami.',
    whatKicker: 'Lo que Hago',
    whatTitle: 'Lo que Hago y Cómo se Convierte en Resultados',
    summary: 'Me especializo en que la pre-apertura sea predecible, controlada y dentro del presupuesto, desde la coordinación de obra hasta el soft opening y el lanzamiento. Cada sistema que construyo está pensado para que tu equipo lo haga suyo.',
    sections: [
      { kicker: 'Pre-Apertura', title: 'Liderazgo de Pre-Apertura', items: [
        'Creé desde cero SOPs de apertura, planes de personal y rutas de capacitación para salón, cocina, banquetes y puntos de servicio.',
        'Contraté y capacité equipos de apertura, desde la búsqueda y selección hasta la incorporación y certificación.',
        'Negocié contratos con proveedores, establecí relaciones de suministro e implementé controles de costos antes de la semana de apertura.',
        'Coordiné con equipos de obra, propietarios y marca para alinear el espacio, los permisos y la preparación operativa.',
      ] },
      { kicker: 'Desarrollo de Equipos', title: 'Capacitación y Desarrollo', items: [
        'Diseñé programas de capacitación para meseros, bartenders, supervisores y capitanes de banquetes, con metas medibles.',
        'Creé rutas de aprendizaje por puesto: producto, secuencia de servicio, uso del POS y seguridad.',
        'Desarrollé la formación de gerentes en horarios, manejo del salón, reportes de turno y responsabilidad del equipo.',
      ] },
      { kicker: 'Estrategia de Menú', title: 'Ingeniería y Costeo de Menú', items: [
        'Apliqué ingeniería de menú (margen de contribución, posición de platos y mezcla de categorías) para aumentar el ticket promedio.',
        'Fijé precios con costeo completo, considerando rendimiento, merma y costo objetivo por categoría.',
        'Colaboré con chefs en el desarrollo de menús con criterio operativo y financiero, no solo culinario.',
      ] },
      { kicker: 'Operaciones', title: 'Gestión Operativa y Financiera', items: [
        'Ahorré más de $180,000 al año al centralizar las compras de bebidas de banquetes y puntos de venta de un hotel.',
        'Dirigí dos restaurantes a la vez, compartiendo personal, preparación y compras con mejor control de labor y prime cost.',
        'Gestioné el servicio a la habitación para más de 5,000 habitaciones asociadas con un estándar de entrega de menos de 30 minutos.',
        'Trabajo con Toast, Micros, Opera PMS, Restaurant365, 7shifts, SevenRooms y Tripleseat.',
      ] },
      { kicker: 'Formatos', title: 'Tipos de Operación', items: [
        'Restaurantes independientes, de alta gama, casuales, fast-casual y conceptos centrados en el bar.',
        'Programas de A&B hoteleros, restaurantes de todo el día y de especialidad, bares de lobby y servicio a la habitación.',
        'Banquetes y catering, desde cenas privadas de 50 personas hasta convenciones de más de 1,000.',
        'Hoteles con varios puntos de venta, en coordinación con A&B, eventos y habitaciones.',
      ] },
    ],
    stats: [
      { num: '1,800', label: 'Invitados en la Gran Apertura de SLS Brickell' },
      { num: '$180K+', label: 'Ahorro Anual en Compras' },
      { num: '3', label: 'Aperturas Lideradas' },
      { num: '20', label: 'Años en Operaciones de A&B' },
    ],
    faqTitle: 'Preguntas Frecuentes',
    faq: [
      { q: '¿Trabajas con restaurantes fuera de Miami?', a: 'Sí. Mi red y conocimiento son más profundos en Miami y el sur de Florida, y también acepto proyectos en otros mercados cuando encajan bien. Escríbeme y hablamos de los detalles.' },
      { q: '¿Cómo empiezas a trabajar con un cliente nuevo?', a: 'Me integro con tu equipo actual, no para reemplazarlo, sino para construir sistemas, cubrir vacíos y elevar a las personas que ya están. Normalmente empezamos con una llamada para entender tu operación y luego propongo un alcance y un cronograma.' },
      { q: '¿Cuál es la diferencia entre la consultoría continua y el apoyo de pre-apertura?', a: 'La pre-apertura es un proyecto de alcance fijo con supervisión a nivel de gerente general hasta el lanzamiento. La consultoría continua es liderazgo operativo mes a mes según tus necesidades.' },
    ],
    ctaKicker: 'Trabajemos Juntos',
    ctaTitle: '¿Listo para Poner Esta Experiencia a Trabajar?',
    ctaBody: 'Ya sea que abras un concepto nuevo, recuperes una operación en dificultades o construyas sistemas para crecer, puedo asumir el mando.',
    ctaButton: 'Inicia la Conversación',
  },
}

export default function Skills() {
  const { lang } = useLanguage()
  const c = copy[lang]

  return (
    <>
      <SEO
        title="Hospitality & F&B Operations Skills | Leander Mena"
        description="Detailed skill set in pre-opening leadership, labor and cost control, SOP development, P&L management, and team training for Miami hotels and restaurants | Leander Mena."
        path="/skills"
        schemaType="profile"
      />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-[#2a2a2a]" style={{ minHeight: '380px' }}>
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: 'url(/images/labor.jpg)' }} />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to right,rgba(10,10,10,0.92) 40%,rgba(10,10,10,0.5) 100%)' }} />
        <div className="container relative z-10" style={{ paddingBlock: 'clamp(3.5rem,8vw,6rem)' }}>
          <span className="kicker">{c.kicker}</span>
          <h1 className="font-display text-[clamp(2rem,4.5vw,3rem)] font-bold leading-[1.08] tracking-tight text-white max-w-[26ch] mb-4">
            {c.title}
          </h1>
          <p className="text-[#b8b8b8] text-base max-w-[52ch] leading-relaxed">
            {c.sub}
          </p>
        </div>
      </section>

      {/* Summary */}
      <section className="section" style={{ borderBottom: '1px solid var(--color-border)' }}>
        <div className="container" style={{ maxWidth: 'var(--content-narrow)' }}>
          <ScrollReveal>
            <span className="kicker">{c.whatKicker}</span>
            <h2 className="font-display text-[clamp(1.5rem,3vw,2rem)] font-bold mb-4">{c.whatTitle}</h2>
            <p style={{ fontSize: '0.975rem', color: 'var(--color-text-muted)', lineHeight: 1.8 }}>{c.summary}</p>
          </ScrollReveal>
        </div>
      </section>

      {/* Skill groups */}
      {c.sections.map((sec, n) => (
        <section
          key={sec.title}
          className="section"
          style={n % 2 ? { background: 'var(--color-surface)', borderBlock: '1px solid var(--color-border)' } : undefined}
        >
          <div className="container" style={{ maxWidth: 'var(--content-narrow)' }}>
            <ScrollReveal>
              <span className="kicker">{sec.kicker}</span>
              <h2 className="font-display text-[clamp(1.35rem,2.5vw,1.75rem)] font-bold mb-4">{sec.title}</h2>
              <ul className="list">
                {sec.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </ScrollReveal>
          </div>
        </section>
      ))}

      {/* Stats */}
      <section className="section" style={{ background: 'var(--color-surface)', borderTop: '1px solid var(--color-border)' }}>
        <div className="container">
          <ScrollReveal>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(180px,1fr))', gap: '1.5rem' }}>
              {c.stats.map((s) => (
                <div key={s.label} className="card" style={{ textAlign: 'center', padding: '1.5rem 1rem' }}>
                  <div className="font-display" style={{ fontSize: 'clamp(1.75rem,3vw,2.25rem)', fontWeight: 800, color: 'var(--color-primary)', lineHeight: 1 }}>{s.num}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginTop: '0.4rem', letterSpacing: '0.04em' }}>{s.label}</div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="container" style={{ maxWidth: 'var(--content-narrow)' }}>
          <ScrollReveal>
            <span className="kicker">FAQ</span>
            <h2 className="font-display text-[clamp(1.35rem,2.5vw,1.75rem)] font-bold mb-6">{c.faqTitle}</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {c.faq.map((f, i) => (
                <div key={i} className="card" style={{ padding: '1.25rem 1.5rem' }}>
                  <h3 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '0.5rem' }}>{f.q}</h3>
                  <p style={{ fontSize: '0.88rem', color: 'var(--color-text-muted)', lineHeight: 1.75 }}>{f.a}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* CTA */}
      <section className="section" style={{ background: 'var(--color-surface)', borderTop: '1px solid var(--color-border)' }}>
        <div className="container" style={{ maxWidth: 'var(--content-narrow)', textAlign: 'center' }}>
          <ScrollReveal>
            <span className="kicker">{c.ctaKicker}</span>
            <h2 className="font-display text-[clamp(1.5rem,3vw,2rem)] font-bold mb-4">{c.ctaTitle}</h2>
            <p className="section-intro" style={{ marginInline: 'auto', marginBottom: '1.5rem' }}>{c.ctaBody}</p>
            <Link to="/contact" className="btn btn-primary">{c.ctaButton}</Link>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
