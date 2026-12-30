// Spanish versions of the content that lives in src/data/*. English stays the
// source of truth there; anything missing here falls back to English. Prices,
// links, images, and ids are never duplicated, so they cannot drift.
import type { Lang } from '@/context/LanguageProvider'
import { services, type Service } from '@/data/services'
import { products, type Product } from '@/data/products'
import { caseStudies, type CaseStudy } from '@/data/caseStudies'

const servicesEs: Record<string, Partial<Service>> = {
  'fractional-leadership': {
    title: 'Consultoría de Operaciones de A&B',
    subtitle: 'Retainer Mensual · En Sitio + Remoto',
    description: 'Liderazgo operativo senior en modalidad de consultoría: normalmente de 2 a 4 días por semana en sitio y el resto en remoto. Asumo el rol de Director de Operaciones o Director de A&B interino, con 20 años de sistemas probados para restaurantes independientes, programas de A&B hoteleros y grupos con varias unidades en todo el país.',
    price: 'Desde $7,000',
    priceUnit: '/mes',
    priceNote: '/ mes · mínimo 3 meses · $22,000/mes por supervisión completa de varias unidades',
    features: [
      'Presencia en sitio de 2 a 4 días por semana',
      'Revisión semanal de P&L y plan de acción',
      'Desarrollo e implementación de SOPs',
      'Programas de capacitación y desarrollo del equipo',
      'Negociación con proveedores y optimización de costos',
      'Reportes y análisis mensuales para la dirección',
    ],
    deliverables: [
      'Manual de operaciones a la medida',
      'Certificados de capacitación',
      'Informe de análisis de reducción de costos',
      'Revisiones de avance a 30, 60 y 90 días',
      'Documentación de entrega',
    ],
    idealFor: [
      'Restaurantes independientes con crecimiento estancado',
      'Grupos multiconcepto que han perdido consistencia operativa',
      'Administradoras hoteleras en transición',
      'Inversionistas que adquirieron activos de hospitalidad',
    ],
    cta: 'Agenda una Llamada',
  },
  'pre-opening-consulting': {
    title: 'Consultoría de Pre-Apertura',
    subtitle: 'Proyecto de Alcance Fijo · De la Obra a la Noche de Apertura',
    description: 'Gestión integral de pre-apertura para nuevos conceptos de restaurantes y A&B hoteleros en cualquier parte de EE. UU. Desde la primera visita de obra hasta capacitar al equipo de apertura y ejecutar el lanzamiento, en un proyecto estructurado de alcance fijo.',
    price: 'Desde $35,000',
    priceUnit: '/proyecto',
    priceNote: 'proyecto de alcance fijo · normalmente de 3 a 4 meses · A&B hotelero complejo hasta $75,000',
    features: [
      'Plan de pre-apertura de 120 días',
      'Apoyo en reclutamiento y contratación',
      'Desarrollo completo de SOPs y manuales de capacitación',
      'Selección de proveedores y negociación de contratos',
      'Desarrollo de menú y análisis de costos',
      'Ejecución del soft opening y la gran apertura',
    ],
    deliverables: [
      'Manual de operaciones completo',
      'Equipo de apertura capacitado',
      'Contratos y listas de precios de proveedores',
      'Menú final con recetas costeadas',
      'Guion operativo de la noche de apertura',
      '30 días de apoyo después de abrir',
    ],
    idealFor: [
      'Dueños de restaurante por primera vez',
      'Desarrollos hoteleros que agregan conceptos de A&B',
      'Expansiones a varias unidades',
      'Cambios de marca y relanzamientos',
    ],
    cta: 'Hablemos de tu Fecha de Apertura',
  },
  'operations-recovery': {
    title: 'Recuperación de Operaciones',
    subtitle: 'Diagnóstico + Plan de 90 Días · Propiedades con Bajo Desempeño',
    description: 'Un proyecto centrado en el diagnóstico para restaurantes y hoteles que no alcanzan sus metas. Comienza con un diagnóstico estructurado en sitio y continúa con un plan claro de recuperación de 90 días con seguimiento semanal, disponible en todo el país.',
    price: 'Desde $12,000',
    priceUnit: '/proyecto',
    priceNote: 'diagnóstico + plan de 90 días · proyectos de varias unidades se cotizan por separado',
    features: [
      'Diagnóstico completo de operaciones (5 a 7 días en sitio)',
      'Análisis a fondo de P&L y variaciones',
      'Optimización del modelo de labor',
      'Reajuste de estándares de servicio y recapacitación',
      'Auditoría de costos y plan de reducción',
      'Oportunidades para aumentar ingresos',
    ],
    deliverables: [
      'Informe de diagnóstico con hallazgos',
      'Plan de acción de 90 días',
      'Tablero de seguimiento semanal',
      'Modelo de labor reestructurado',
      'Informes mensuales de mejora de P&L',
      'Guía para sostener los resultados',
    ],
    idealFor: [
      'Propiedades por debajo de su meta de ingresos',
      'Adquisiciones recientes que necesitan estabilidad',
      'Conceptos que han perdido calidad',
      'Periodos de transición de liderazgo',
    ],
    cta: 'Solicita una Evaluación Inicial',
  },
  'speaking-training': {
    title: 'Conferencias y Capacitación',
    subtitle: 'Conferencias, Talleres y Desarrollo de Liderazgo',
    description: 'Conferencias y programas de capacitación a la medida para equipos de hospitalidad, congresos de la industria y retiros corporativos de liderazgo.',
    priceUnit: '/sesión',
    priceNote: 'por sesión · viaje aparte',
    features: [
      'Contenido de conferencia o taller a la medida',
      'Consulta y planificación previas al evento',
      'Materiales de capacitación interactivos',
      'Paquete de recursos posterior al evento',
      'Sesiones de seguimiento opcionales',
      'Apoyo de medios y relaciones públicas disponible',
    ],
    deliverables: [
      'Presentación a la medida',
      'Cuaderno para participantes',
      'Grabación (si se permite)',
      'Acciones de seguimiento',
      'Informe de impacto',
    ],
    idealFor: [
      'Congresos de la industria de hospitalidad',
      'Retiros corporativos de liderazgo',
      'Reuniones anuales de grupos hoteleros',
      'Jornadas de desarrollo de grupos de restaurantes',
    ],
    cta: 'Invita a Leander a tu Evento',
  },
}

// Product names stay in English: the files themselves are in English and that
// is the name shown at checkout.
const productsEs: Record<string, Partial<Product>> = {
  'pre-opening-playbook': {
    subtitle: 'De la Obra a la Noche de Apertura',
    description: 'El sistema que usé para abrir Maska Indian Kitchen + Bar con el chef con estrella Michelin Hemant Mathur, además de aperturas hoteleras. Un plan de 120 días con listas semanales y plantillas editables. Es la versión completa del Blueprint gratuito de 90 días.',
    features: [
      '120 tareas con fecha y 15 puntos críticos',
      'Guiones de negociación y plantillas de correo para proveedores',
      'Guías de entrevista, proceso de contratación y matriz de capacitación',
      'Creación y costeo de menú, y configuración de POS',
      'Permisos, preparación para inspecciones y registros de seguridad alimentaria',
      'Presupuesto, P&L, escenarios y flujo de caja',
    ],
  },
  'complete-operator-bundle': {
    subtitle: 'Pre-Opening Playbook + Llamada Estratégica 1:1',
    description: 'El Pre-Opening Playbook completo más una videollamada 1:1 de 60 minutos conmigo. Trabaja el sistema y luego pon a prueba tu cronograma, presupuesto y plan de personal con el operador que lo creó. Terminas la llamada con una lista de acciones priorizada.',
    features: [
      'Todo lo incluido en el Pre-Opening Playbook',
      'Videollamada estratégica 1:1 de 60 minutos',
      'Cuestionario previo para aprovechar el tiempo',
      'Revisión de cronograma, presupuesto y personal',
      'Lista de acciones priorizada',
      'Reserva dentro de los 60 días de la compra',
    ],
  },
  'sop-core-collection': {
    subtitle: '25 Procedimientos Operativos Estándar',
    description: 'La biblioteca esencial de SOPs para equipos de A&B de restaurantes y hoteles: salón, bar, cocina, controles gerenciales y eventos. Cada SOP se puede usar tal como está o adaptar a tu operación.',
    features: [
      '25 SOPs en cinco departamentos',
      'Estándares de servicio de salón',
      'Procedimientos de bar y bebidas',
      'Protocolos de cocina y seguridad alimentaria',
      'Bitácoras gerenciales y control de labor',
      'Ejecución de banquetes y eventos',
    ],
  },
  'financial-model': {
    subtitle: 'Presupuesto, P&L, Escenarios y Flujo de Caja',
    description: 'Un modelo financiero listo para completar para un restaurante nuevo o un punto de venta de A&B hotelero. Ingresa tus supuestos una vez y el presupuesto inicial, el P&L mensual, los escenarios y el flujo de caja a 12 meses se calculan solos.',
    features: [
      'Presupuesto inicial',
      'P&L mensual en operación estable',
      'Escenarios bajo, base y alto',
      'Flujo de caja a 12 meses',
      'Verificación integrada del modelo',
      'Funciona en Excel, Google Sheets y Numbers',
    ],
  },
  'kitchen-cost-control': {
    subtitle: 'Costeo de Recetas, Inventario, Merma y Compras',
    description: 'Las herramientas que uso para controlar el costo de alimentos y bebidas: costeo de recetas, niveles de inventario, control de merma, comparación de proveedores y registro de órdenes de compra, junto con los SOPs de recepción e inventario.',
    features: [
      'Hoja de costeo de recetas',
      'Conteos y niveles de inventario',
      'Registro de merma',
      'Comparación de cotizaciones',
      'Registro de órdenes de compra',
      'SOPs de recepción e inventario',
    ],
  },
  'labor-performance-toolkit': {
    subtitle: 'Plan de Labor, Reporte Diario, Capacitación y Contratación',
    description: 'Planifica la labor con cargas patronales incluidas, registra ventas, labor y cubiertos cada día, y mantén en orden la capacitación y la contratación. Incluye los SOPs de reunión previa al turno, bitácora gerencial y control de labor.',
    features: [
      'Plan de labor con cargas patronales',
      'Reporte diario de resultados',
      'Matriz de capacitación',
      'Seguimiento de contratación',
      'SOPs de reunión previa y bitácora gerencial',
      'SOP de control de labor',
    ],
  },
  'food-safety-kit': {
    subtitle: '7 SOPs de Cocina + Registros de Control',
    description: 'Siete SOPs de cocina y preparación para inspecciones con sus registros de seguridad alimentaria, para que tu equipo siga el mismo proceso seguro en cada turno y esté listo cuando llegue el inspector.',
    features: [
      '7 SOPs de cocina y seguridad alimentaria',
      'Procedimiento de preparación para inspecciones',
      'Hoja de parámetros de seguridad alimentaria',
      'Registros de control',
      'Editable para tu operación',
      'Verifica con tu normativa local',
    ],
  },
  'foh-bar-standards': {
    subtitle: '10 SOPs de Servicio para Restaurantes y Hoteles',
    description: 'Seis SOPs de salón y cuatro de bar que definen cómo tu equipo recibe, atiende y despide a cada huésped. Úsalos para capacitar al personal nuevo y mantener el estándar en noches de alto volumen.',
    features: [
      '6 SOPs de salón',
      '4 SOPs de bar y bebidas',
      'Secuencia de servicio paso a paso',
      'Formato listo para capacitar',
      'Para restaurantes y hoteles',
      'Editable para tu operación',
    ],
  },
  'banquet-events-kit': {
    subtitle: '4 SOPs de Eventos + Registro de Recuperación',
    description: 'Cuatro SOPs que llevan un banquete o evento privado desde la BEO hasta el cierre final, más un registro para documentar incidencias de servicio, lo que se ofreció y el seguimiento.',
    features: [
      '4 SOPs de banquetes y eventos',
      'Proceso de la BEO al cierre',
      'Montaje y ejecución de eventos',
      'Registro de recuperación de servicio',
      'Para hoteles y restaurantes',
      'Editable para tu operación',
    ],
  },
}

const caseStudiesEs: Record<string, Partial<CaseStudy>> = {
  'maska-indian-kitchen': {
    industry: 'Apertura de Restaurante / Concepto de Chef Michelin',
    title: 'Abrir desde Cero el Restaurante de un Chef con Estrella Michelin',
    challenge: 'Abrir Maska Indian Kitchen + Bar, un restaurante indio moderno de 7,000 pies cuadrados y 140 asientos en Midtown Miami, dirigido por el chef Hemant Mathur, sin equipo, proveedores ni sistemas existentes.',
    approach: 'Como Gerente General de apertura, construí la operación desde cero: contratación y capacitación, controles de compras, relaciones con proveedores, niveles de inventario, procedimientos de salón y cocina, estándares de servicio y el cronograma de preparación. Después de abrir, lancé Cho:Tu Indian Street Food al lado, un concepto fast-casual y de consumo fuera del local operado desde la cocina de Maska.',
    outcome: 'Maska abrió en enero de 2019 con 140 asientos, y la misma cocina pasó a sostener también Cho:Tu, otra fuente de ingresos sin una segunda cocina.',
    results: [
      { metric: 'Ene 2019', label: 'Apertura a tiempo en Midtown' },
      { metric: '140', label: 'Asientos en 7,000 pies cuadrados' },
      { metric: '2', label: 'Conceptos desde una cocina' },
    ],
    services: ['Pre-Apertura', 'Contratación y Capacitación', 'Desarrollo de SOPs'],
    duration: 'Gerente General de Apertura',
  },
  've-hospitality-turnaround': {
    industry: 'Grupo de Restaurantes Multiconcepto',
    title: 'Dirigir Dos Restaurantes a la Vez para V&E Hospitality',
    challenge: 'V&E Hospitality necesitaba un solo líder para dirigir al mismo tiempo dos restaurantes muy distintos: Marabú Cuban Coal Fire & Grill en Brickell City Centre y La Cervecería de Barrio en Miami Beach, aumentando ventas sin afectar los márgenes.',
    approach: 'Compartí personal, preparación y compras entre ambos conceptos con el equipo culinario; ajusté la distribución de labor y el control de prime cost; y creé un programa de consumo fuera del local que creció junto al servicio en salón en lugar de competir con él.',
    outcome: 'Los dos restaurantes operaron bajo un mismo gerente general, con personal, preparación y compras compartidas, mayor rendimiento, servicio consistente en ambos y un nuevo programa de consumo fuera del local.',
    results: [
      { metric: '2', label: 'Restaurantes dirigidos a la vez' },
      { metric: '2', label: 'Zonas: Brickell y Miami Beach' },
      { metric: 'Nuevo', label: 'Programa fuera del local' },
    ],
    services: ['Operación de Varias Unidades', 'Control de Labor y Prime Cost', 'Crecimiento Fuera del Local'],
    duration: 'Gerente General, Dos Conceptos',
  },
  'sls-brickell-banquets': {
    industry: 'Apertura de Hotel de Lujo',
    title: 'Crear el Departamento de Banquetes de un Hotel de Lujo antes de Abrir',
    challenge: 'SLS Brickell, un hotel de sbe de 124 habitaciones diseñado por Philippe Starck con 58,000 pies cuadrados de espacio para eventos, necesitaba un departamento de banquetes creado desde cero antes de su apertura en octubre de 2016.',
    approach: 'Como Director de Operaciones de Banquetes en el equipo de apertura, creé los flujos de trabajo, la plantilla, la capacitación, los estándares de servicio y los procedimientos de eventos, y mantuve el servicio al nivel de la marca de lujo de sbe en el salón, las terrazas y los espacios privados.',
    outcome: 'El nuevo equipo ejecutó el evento de gran apertura para unos 1,800 invitados y el departamento quedó operando en 58,000 pies cuadrados de espacio para eventos.',
    results: [
      { metric: '1,800', label: 'Invitados en la gran apertura' },
      { metric: '58,000', label: 'Pies cuadrados para eventos' },
      { metric: 'Oct 2016', label: 'Apertura del hotel' },
    ],
    services: ['Pre-Apertura', 'Operación de Banquetes', 'Capacitación'],
    duration: 'Director de Operaciones de Banquetes, Equipo de Apertura',
  },
  'butler-hospitality-scale': {
    industry: 'Servicio a la Habitación en Hoteles',
    title: 'Servicio a la Habitación en Más de 5,000 Habitaciones',
    challenge: 'Butler Hospitality entregaba servicio a la habitación a hoteles asociados desde cocinas centrales, y su mercado de Miami necesitaba un servicio rápido y consistente en propiedades de Downtown, Brickell y South Beach.',
    approach: 'Como Gerente de Operaciones del Área Local, dirigí el personal, el cumplimiento de pedidos y las integraciones con hoteles, e incorporé nuevos hoteles con creación de menús, pedidos conectados al sistema del hotel, alta de proveedores y capacitación en campo.',
    outcome: 'El servicio alcanzó a hoteles asociados con más de 5,000 habitaciones en tres zonas de Miami, con un estándar de entrega de menos de 30 minutos.',
    results: [
      { metric: '5,000+', label: 'Habitaciones de hoteles asociados' },
      { metric: '< 30 min', label: 'Estándar de entrega' },
      { metric: '3', label: 'Zonas de Miami' },
    ],
    services: ['Operación de Varias Propiedades', 'Servicio a la Habitación', 'Incorporación de Hoteles'],
    duration: 'Gerente de Operaciones del Área Local',
  },
}

export function getServices(lang: Lang): Service[] {
  return lang === 'es' ? services.map((s) => ({ ...s, ...servicesEs[s.id] })) : services
}

export function getProducts(lang: Lang): Product[] {
  return lang === 'es' ? products.map((p) => ({ ...p, ...productsEs[p.id] })) : products
}

export function getCaseStudies(lang: Lang): CaseStudy[] {
  return lang === 'es' ? caseStudies.map((c) => ({ ...c, ...caseStudiesEs[c.slug] })) : caseStudies
}
