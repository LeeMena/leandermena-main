import SEO from '@/components/SEO'
import ScrollReveal from '@/components/ScrollReveal'
import { useLanguage } from '@/context/LanguageProvider'
import { Link } from 'react-router-dom'

// Employer-facing page. Every title, date, and number mirrors the resume
// (the master source for career history); change the resume first.
const copy = {
  en: {
    kicker: 'Professional Profile',
    headline: 'Restaurant General Manager | Multi-Unit Operations | Openings',
    summary: 'Restaurant and hospitality operator with 20+ years in Miami. I ran two restaurants at once for V&E Hospitality, opened Chef Hemant Mathur’s Maska and its fast-casual sister Cho:Tu, built an off-premise program from the ground up, and opened the banquet department at SLS Brickell. I am most effective on the floor with the team.',
    cta: 'Contact Leander',
    ctaCases: 'See Case Studies',
    highlightsTitle: 'Career Highlights',
    highlights: [
      { value: '1,800', label: 'guests at the SLS Brickell grand opening, run by a banquet team built from scratch' },
      { value: '$180K+', label: 'saved every year by centralizing hotel beverage purchasing' },
      { value: '2', label: 'restaurants run at the same time for V&E Hospitality' },
      { value: '5,000+', label: 'hotel rooms served by an in-room dining operation' },
    ],
    experienceTitle: 'Experience',
    roles: [
      {
        title: 'F&B Operations Advisor', venue: 'Independent practice · Miami, FL', years: '2025 – Present',
        points: [
          'Partner with ownership and management teams on labor planning, cost controls, and daily operations.',
          'Standardize operations with a 25-SOP library and a 120-day opening framework.',
        ],
      },
      {
        title: 'General Manager', venue: 'Marabú Cuban Coal Fire & Grill + La Cervecería de Barrio · V&E Hospitality Group', years: '2024 – 2025',
        points: [
          'Ran both restaurants at the same time, responsible for service, staffing, purchasing, and daily results in each.',
          'Built an off-premise program from the ground up while protecting dine-in margins through tighter labor deployment and prime cost control.',
          'Shared staff, prep, and purchasing across the two concepts, raising throughput and keeping service consistent in both rooms.',
        ],
      },
      {
        title: 'Local Area Operations Manager, Miami', venue: 'Butler Hospitality', years: '2021 – 2024',
        points: [
          'Ran in-room dining for partner hotels with 5,000+ rooms across Downtown, Brickell, and South Beach.',
          'Managed staffing, order fulfillment, and hotel integrations against a delivery standard of under 30 minutes.',
        ],
      },
      {
        title: 'Opening General Manager', venue: 'Maska Indian Kitchen + Bar | Cho:Tu Indian Street Food', years: '2018 – 2021',
        points: [
          'Built a 7,000 sq. ft., 140-seat restaurant operation from the ground up for Chef Hemant Mathur: hiring, training, purchasing, vendors, and inventory pars.',
          'Launched Cho:Tu next door from the same kitchen, adding a second revenue stream without a second back of house.',
        ],
      },
      {
        title: 'Director of Banquet Operations, Opening Team', venue: 'SLS Brickell Hotel · sbe Hotels', years: '2015 – 2018',
        points: [
          'Built the banquet department before opening day for a hotel with 58,000 sq. ft. of indoor and outdoor event space.',
          'Executed the grand opening event for about 1,800 guests.',
        ],
      },
      {
        title: 'Banquet Manager', venue: 'Sofitel Miami / Pullman Miami Airport · Accor', years: '2011 – 2015',
        points: [
          'Saved more than $180,000 a year by centralizing beverage purchasing across banquets and outlets.',
          'Wrote the banquet procedures and training tools that carried the team through the Sofitel-to-Pullman conversion.',
        ],
      },
    ],
    earlierTitle: 'Earlier Career: Miami Luxury Hotels',
    earlier: [
      { title: 'Banquet & Events Manager', venue: 'Viceroy Miami & Club Fifty', body: 'Corporate, social, private-event, and rooftop nightlife operations for a 148-room luxury hotel and its 50th-floor club.' },
      { title: 'Food & Beverage Manager', venue: 'InterContinental Miami', body: 'Outlets and catering doing $4M+ a year with 45+ union and non-union associates.' },
      { title: 'Catering Coordinator', venue: 'The Palms Hotel & Spa, Miami Beach', body: '150+ weddings and corporate events a year, turning about 40% of site tours into signed contracts.' },
    ],
    skillsTitle: 'Core Skills',
    skills: ['Multi-Unit Restaurant Operations', 'P&L Management', 'Labor & Prime Cost Control', 'Restaurant Openings', 'Private Events & Catering', 'Guest Experience', 'Hiring & Manager Development', 'SOPs & Training Programs', 'Purchasing & Vendor Negotiation', 'Inventory & Par Controls', 'Off-Premise & Delivery Growth', 'Full-Service & Fast-Casual'],
    credentials: [
      { label: 'Education', text: 'Bachelor of Science, International Hospitality Management & Travel. Glion Institute of Higher Education, Switzerland.' },
      { label: 'Languages', text: 'English (fluent), Spanish (fluent), French (conversational)' },
      { label: 'Certifications', text: 'ServSafe, TIPS, CPR/AED' },
      { label: 'Systems', text: 'Toast, Micros, Opera PMS, SkyTab, Square, Restaurant365, 7shifts, SevenRooms, Tripleseat, Microsoft Excel' },
    ],
  },
  es: {
    kicker: 'Perfil Profesional',
    headline: 'Gerente General de Restaurantes | Varias Unidades | Aperturas',
    summary: 'Operador de restaurantes y hospitalidad con más de 20 años en Miami. Dirigí dos restaurantes a la vez para V&E Hospitality, abrí Maska del chef Hemant Mathur y su concepto fast-casual Cho:Tu, creé desde cero un programa de consumo fuera del local y abrí el departamento de banquetes de SLS Brickell. Doy lo mejor de mí en el salón, junto al equipo.',
    cta: 'Contactar a Leander',
    ctaCases: 'Ver Casos',
    highlightsTitle: 'Logros Destacados',
    highlights: [
      { value: '1,800', label: 'invitados en la gran apertura de SLS Brickell, con un equipo de banquetes creado desde cero' },
      { value: '$180K+', label: 'ahorrados cada año al centralizar las compras de bebidas del hotel' },
      { value: '2', label: 'restaurantes dirigidos al mismo tiempo para V&E Hospitality' },
      { value: '5,000+', label: 'habitaciones de hotel atendidas con servicio a la habitación' },
    ],
    experienceTitle: 'Experiencia',
    roles: [
      {
        title: 'Asesor de Operaciones de A&B', venue: 'Práctica independiente · Miami, FL', years: '2025 – Presente',
        points: [
          'Trabajo con dueños y gerentes en planificación de labor, control de costos y operación diaria.',
          'Estandarizo operaciones con una biblioteca de 25 SOPs y un plan de apertura de 120 días.',
        ],
      },
      {
        title: 'Gerente General', venue: 'Marabú Cuban Coal Fire & Grill + La Cervecería de Barrio · V&E Hospitality Group', years: '2024 – 2025',
        points: [
          'Dirigí ambos restaurantes al mismo tiempo, a cargo del servicio, el personal, las compras y los resultados diarios de cada uno.',
          'Creé desde cero un programa de consumo fuera del local, protegiendo los márgenes del salón con mejor distribución de labor y control de prime cost.',
          'Compartí personal, preparación y compras entre los dos conceptos, con mayor rendimiento y un servicio consistente en ambos.',
        ],
      },
      {
        title: 'Gerente de Operaciones del Área Local, Miami', venue: 'Butler Hospitality', years: '2021 – 2024',
        points: [
          'Dirigí el servicio a la habitación para hoteles asociados con más de 5,000 habitaciones en Downtown, Brickell y South Beach.',
          'Gestioné personal, pedidos e integraciones con hoteles bajo un estándar de entrega de menos de 30 minutos.',
        ],
      },
      {
        title: 'Gerente General de Apertura', venue: 'Maska Indian Kitchen + Bar | Cho:Tu Indian Street Food', years: '2018 – 2021',
        points: [
          'Construí desde cero la operación de un restaurante de 7,000 pies cuadrados y 140 asientos para el chef Hemant Mathur: contratación, capacitación, compras, proveedores e inventario.',
          'Lancé Cho:Tu al lado desde la misma cocina, sumando otra fuente de ingresos sin una segunda cocina.',
        ],
      },
      {
        title: 'Director de Operaciones de Banquetes, Equipo de Apertura', venue: 'SLS Brickell Hotel · sbe Hotels', years: '2015 – 2018',
        points: [
          'Creé el departamento de banquetes antes de la apertura de un hotel con 58,000 pies cuadrados de espacio para eventos.',
          'Ejecuté el evento de gran apertura para unos 1,800 invitados.',
        ],
      },
      {
        title: 'Gerente de Banquetes', venue: 'Sofitel Miami / Pullman Miami Airport · Accor', years: '2011 – 2015',
        points: [
          'Ahorré más de $180,000 al año al centralizar las compras de bebidas de banquetes y puntos de venta.',
          'Escribí los procedimientos y materiales de capacitación que guiaron al equipo en la conversión de Sofitel a Pullman.',
        ],
      },
    ],
    earlierTitle: 'Trayectoria Anterior: Hoteles de Lujo en Miami',
    earlier: [
      { title: 'Gerente de Banquetes y Eventos', venue: 'Viceroy Miami & Club Fifty', body: 'Eventos corporativos, sociales y privados, y vida nocturna, en un hotel de lujo de 148 habitaciones y su club del piso 50.' },
      { title: 'Gerente de Alimentos y Bebidas', venue: 'InterContinental Miami', body: 'Puntos de venta y catering con más de $4M al año y más de 45 empleados, sindicalizados y no sindicalizados.' },
      { title: 'Coordinador de Catering', venue: 'The Palms Hotel & Spa, Miami Beach', body: 'Más de 150 bodas y eventos corporativos al año, con cerca del 40% de las visitas convertidas en contratos.' },
    ],
    skillsTitle: 'Competencias Clave',
    skills: ['Operación de Varias Unidades', 'Gestión de P&L', 'Control de Labor y Prime Cost', 'Apertura de Restaurantes', 'Eventos Privados y Catering', 'Experiencia del Huésped', 'Contratación y Desarrollo de Gerentes', 'SOPs y Capacitación', 'Compras y Negociación', 'Control de Inventario', 'Consumo Fuera del Local y Delivery', 'Servicio Completo y Fast-Casual'],
    credentials: [
      { label: 'Educación', text: 'Bachelor of Science, International Hospitality Management & Travel. Glion Institute of Higher Education, Suiza.' },
      { label: 'Idiomas', text: 'Inglés (fluido), español (fluido), francés (conversacional)' },
      { label: 'Certificaciones', text: 'ServSafe, TIPS, CPR/AED' },
      { label: 'Sistemas', text: 'Toast, Micros, Opera PMS, SkyTab, Square, Restaurant365, 7shifts, SevenRooms, Tripleseat, Microsoft Excel' },
    ],
  },
}

const h2 = 'font-display text-[clamp(1.5rem,3vw,2rem)] font-bold text-[color:var(--color-text)] mb-6'
const muted = 'text-[color:var(--color-text-muted)]'

export default function Profile() {
  const { lang } = useLanguage()
  const c = copy[lang]

  return (
    <>
      <SEO
        title="Leander Mena | Restaurant General Manager, Miami"
        description="Miami restaurant General Manager with 20+ years in hospitality: two restaurants run at once, a 1,800-guest hotel opening, and $180K+ saved yearly in purchasing."
        path="/profile"
        noindex
      />

      <section className="page-header">
        <div className="container">
          <div className="grid md:grid-cols-[220px_1fr] gap-8 md:gap-12 items-center">
            <img
              src="/images/about.jpg"
              alt="Leander Mena"
              width="414"
              height="418"
              className="w-40 md:w-full rounded-xl shadow-md object-cover aspect-square"
            />
            <div>
              <span className="kicker">{c.kicker}</span>
              <h1 className="font-display text-[clamp(2.25rem,5vw,3.5rem)] font-bold leading-[1.08] tracking-tight text-[color:var(--color-text)] mb-3">
                Leander Mena
              </h1>
              <p className="text-[color:var(--color-primary)] font-semibold mb-4">{c.headline}</p>
              <p className={`${muted} max-w-[68ch] leading-relaxed mb-6`}>{c.summary}</p>
              <div className="flex flex-wrap gap-3">
                <Link to="/contact" className="btn btn-primary">{c.cta}</Link>
                <Link to="/case-studies" className="btn btn-secondary">{c.ctaCases}</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--color-surface)', borderBlock: '1px solid var(--color-border)' }}>
        <div className="container">
          <h2 className="sr-only">{c.highlightsTitle}</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {c.highlights.map((h) => (
              <div key={h.value}>
                <p className="font-display text-4xl text-[color:var(--color-primary)] mb-2">{h.value}</p>
                <p className={`${muted} text-sm leading-relaxed text-left`}>{h.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: 'var(--content-default)' }}>
          <h2 className={h2}>{c.experienceTitle}</h2>
          <div className="flex flex-col gap-8 mb-16">
            {c.roles.map((r) => (
              <ScrollReveal key={r.years}>
                <article className="role">
                  <span className="role-meta">{r.years}</span>
                  <h3 className="font-display text-xl font-bold text-[color:var(--color-text)] mb-1">{r.title}</h3>
                  <p className={`${muted} text-sm mb-3`}>{r.venue}</p>
                  <ul className="list">
                    {r.points.map((p) => <li key={p}>{p}</li>)}
                  </ul>
                </article>
              </ScrollReveal>
            ))}
          </div>

          <h2 className={h2}>{c.earlierTitle}</h2>
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {c.earlier.map((e) => (
              <div key={e.venue} className="card">
                <h3 className="text-base font-bold text-[color:var(--color-text)] mb-1">{e.title}</h3>
                <p className="text-sm text-[color:var(--color-primary)] mb-3">{e.venue}</p>
                <p className={`${muted} text-sm leading-relaxed`}>{e.body}</p>
              </div>
            ))}
          </div>

          <h2 className={h2}>{c.skillsTitle}</h2>
          <div className="skills-wall mb-16">
            {c.skills.map((s) => <span key={s} className="skill-tag">{s}</span>)}
          </div>

          <dl className="grid sm:grid-cols-2 gap-8">
            {c.credentials.map((d) => (
              <div key={d.label}>
                <dt className="text-sm font-bold text-[color:var(--color-text)] mb-1">{d.label}</dt>
                <dd className={`${muted} text-sm leading-relaxed`}>{d.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  )
}
