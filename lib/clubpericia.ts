// Copy of the Club Pericia page. Spanish only: the club runs in Spanish.
// Source of truth for the wording: the vault note proyectos/club-pericia/pagina-web-enero.md
// (Yaiza edits there; this file mirrors it). Dates and links live here so the page
// changes in one place between editions.

export const CLUB_URL = 'https://club-pericia.circle.so'
export const DIAGNOSTIC_URL = 'https://cal.com/yaiza-temprado/diagnostico?canal=web-club'
// Kit form 10169707 ("PERICIA · Lista de espera Club"). The page posts to it directly (the email box on this page),
// so nobody has to leave the site; the Kit landing yaizatemprado.kit.com/pericia still works for old links. It does
// not tag: the waitlist is this form plus the waitlist_pericia tag (ManyChat). Sign-ups also join the newsletter
// (Kit's "any form" automation, accepted by Yaiza 10/11). After subscribing Kit redirects to WAITLIST_THANKS.
export const WAITLIST_URL = 'https://yaizatemprado.kit.com/pericia'
export const WAITLIST_FORM_ACTION = 'https://app.kit.com/forms/10169707/subscriptions'
export const WAITLIST_THANKS = '/es/clubpericia/gracias/'

// With SALES_OPEN false the main button joins the waitlist; true makes it "Quiero entrar" to the Circle
// checkout everywhere on the page. Opened on 22/11, the day before the masterclass (Yaiza: «la masterclass es
// mañana, cambiémosla ya»). Circle paywall «Club Pericia · Primera edición», 287 € IVA incluido; no closing date for sales (Yaiza, 23/11: no artificial urgency). Course starts Mon 11/1.
// The masterclass page sends here, and this page is the one that sells.
export const CHECKOUT_URL = 'https://club-pericia.circle.so/checkout/primera-edicion'
export const SALES_OPEN = true
export const PRIMARY = SALES_OPEN
  ? { label: 'Quiero entrar', href: CHECKOUT_URL }
  : { label: 'Avísame cuando abra', href: WAITLIST_URL }

// Pericia brand palette (proyectos/marca-pericia/index.md), not the personal-brand one.
export const BRAND = { night: '#1C2134', terracotta: '#C8694B', cream: '#FFF8F4' }

export const club = {
  title: 'Club Pericia — Liderazgo con IA | Yaiza Temprado',
  description:
    'Un mes para decirle a tu jefe, al comité o a ese compañero lo que llevas meses callándote, y que te tomen en serio. Programa en grupo, desde el 11 de enero.',
  // The hero shows «CLUB», Ali's wordmark and this line next to its triangle (no second «Pericia»).
  eyebrow: 'Liderazgo con IA',
  heading: 'Estás metida en un juego con unas reglas que nadie te ha explicado.',
  // Date at the foot of the hero, with an arrow down to the edition strip. Change it when the next edition has a date.
  startCue: 'Arrancamos el 11 de enero',
  lead: 'Un mes para decirle a tu jefe, al comité o a ese compañero lo que llevas meses callándote, y que te tomen en serio.',
  ctaSecondary: 'Cuéntame tu caso en 15 min',
  ctaAfterProof: '¡Ahora sí que quiero entrar!',

  // Offer reworked with Yaiza, 19-22/12/2026 (vault: proyectos/club-pericia/ingenieria-de-oferta.md).
  problemHeading: 'Lo que te está pasando',
  problem: [
    'Tienes la experiencia. Trabajas más que nadie. Y, sin embargo, ves cómo otras personas te van adelantando. Más ascensos, más oportunidades, más peso en las decisiones. Y no entiendes qué estás haciendo mal.',
    'Pero no eres tú.',
    'Es que nadie te ha contado cómo se juega. El Club Pericia es un programa en grupo de cuatro semanas donde aprendes las reglas del juego corporativo y te sientas delante de tu jefe, del comité o de ese compañero sabiendo qué quieres, cómo lo vas a decir y qué vas a contestar cuando te pongan pegas.',
  ],

  methodHeading: 'Cómo funciona: el Método Pericia',
  method: [
    { title: 'Aprendes la regla.', body: 'Cómo se lleva una idea a quien decide, cómo se dice que no, cómo se cuenta lo que has conseguido. Te lo explico con cosas que me han pasado a mí en 20 años.' },
    { title: 'La aplicas a tu caso con la IA.', body: 'Le cuentas a quién tienes delante y qué quieres. Te busca los agujeros, hace de tu jefe para que ensayes y te ayuda a decirlo claro y con tus palabras.' },
    { title: 'El lunes lo haces.', body: 'Te sientas con esa persona y se lo dices. Y luego nos lo cuentas en el grupo.' },
  ],

  dayOneHeading: 'El primer día ya sabes por dónde empezar',
  dayOne: [
    'Tu propia IA te hace 20 preguntas, de una en una, sobre lo que haces de verdad en el trabajo: qué dijiste la última vez que te pidieron algo imposible, o qué haces cuando tienes una idea.',
    'Al acabar tienes tu punto de partida, con una nota del 1 al 10 en cuatro situaciones: defender tus ideas, decir que no, que se vea lo que haces, y qué haces cuando algo no funciona. Te dice qué haces ya bien, dónde se te va la autoridad y un reto para esa misma semana.',
    'En la semana 4 lo repites. Y comparas.',
  ],

  // The four modules describe what is being recorded for the January edition; to be reviewed against the
  // Método Pericia once the four are done (Yaiza, 22/12/2026).
  modulesHeading: 'Cada semana, un módulo',
  modulesIntro: 'Cuatro situaciones en las que se decide si se te ve o no. Cada semana ves los vídeos, eliges una situación tuya real y la preparas. Y el lunes la trabajamos en directo, durante hora y media.',
  modulesWorkLabel: 'Lo que trabajas:',
  modulesAiLabel: 'Lo que montas con IA:',
  modules: [
    { title: 'Semana 1 · Influencia', work: 'Cómo analizar si tu idea merece la pena, y posicionarla antes, durante y después de la reunión. Y qué haces cuando la decisión no es tuya.', ai: 'El proyecto de tu idea, con tu ficha y la de cada persona, y cuatro prompts montados desde cero: análisis de la idea, posicionamiento, generación de minutas y el email de seguimiento.' },
    { title: 'Semana 2 · Negociación', work: 'Cómo decir que no sin quedar mal o generar un conflicto, cómo adaptar tu mensaje para conseguir lo que quieres y definir el siguiente paso.', ai: 'Tu primer agente para ensayar las conversaciones y te hace de coach para ayudarte a mejorarlas. E iremos un poco más allá: recogeremos el guante del módulo anterior, y haremos otro agente para crear presentaciones.' },
    { title: 'Semana 3 · Vender tu impacto', work: 'Estar ocupada no es lo mismo que impacto. Qué hace falta para el siguiente nivel, contar lo que sacas adelante, y cómo conseguir que hablen de ti cuando no estás delante.', ai: 'Un asistente que te ordena el día, te mantiene pegada a tus prioridades y extrae tus logros. Y dos auditorías: la de tus reuniones (dónde te has hecho pequeña o has pedido perdón sin motivo) y la de tus emails (disculpas, coletillas y explicaciones de más).' },
    { title: 'Semana 4 · Gestión de conflictos', work: 'Aquí se junta todo: preparas esa conversación que llevas tiempo evitando con lo que has aprendido en los otros tres módulos. Cómo orientarla, dar feedback (y recibirlo), qué hacer cuando la otra persona se pone a la defensiva y el desacuerdo sin que parezca una queja.', ai: 'Un sparring que se pone a la defensiva, para ensayarla antes de tenerla.' },
  ],

  mondaysHeading: 'Los lunes, los casos',
  mondays: [
    'La que trae su caso lo cuenta y dice la frase que piensa usar. Y entre todas, yo incluida, vemos cómo suena, qué cambiaríamos y por dónde le pueden venir las pegas.',
    '¿Esa semana no te ha dado tiempo a preparar nada? Vienes igual. Es mucho más fácil ver lo que falla en el caso de otra, y luego lo reconoces en el tuyo.',
  ],

  forWhomHeading: 'Para quién es',
  forWhom: [
    'Para ti, si sabes hacer tu trabajo de sobra y, por algún motivo que no entiendes, arriba no se te ve. Y mientras, ves que hacen más caso a gente que sabe menos, pero que se mueve y se vende mejor.',
    'Da igual tu cargo y da igual si tienes equipo. Si tus ideas dependen de que otra persona diga que sí, es para ti.',
  ],
  forWhomQuote: { quote: 'Da igual la posición en tu trabajo, le encontrarán la aplicabilidad en cualquier caso.', who: 'Pilar, Responsable de Sostenibilidad Ambiental' },
  notForWhom: 'No es para ti si solo buscas un tutorial de IA, o si ahora mismo no tienes un trabajo donde aplicarlo.',

  // From proyectos/club-pericia/testimonios-piloto.md: literal fragments, signed as each one chose (13/11).
  // Pilar appears twice with two different fragments: here and in «Para quién es».
  proofHeading: 'Lo que dicen las que han pasado por el Club',
  proof: [
    { quote: 'Muchas veces hacemos un trabajo enorme, pero no siempre sabemos cómo mostrar todo su valor o conseguir que se reconozca. Para mí, aprender a comunicarlo y defenderlo mejor ha sido una de las aportaciones más útiles del programa.', who: 'Henar, Ingeniera informática' },
    { quote: 'Me ha proporcionado herramientas clave para trabajar en el día a día: me ayudan a empezar el día, a organizar mi trabajo, a comunicar mejor y a terminar la jornada con la sensación de haber avanzado en lo importante. Un antes y un después en mi forma de trabajar.', who: 'Vicky' },
    { quote: 'El curso con Yaiza me ha ayudado, no sólo a saber manejar la IA y a hacer nuevas cosas con ella, si no a hacerlo con un enfoque de liderazgo.', who: 'Pilar, Responsable de Sostenibilidad Ambiental' },
    { quote: 'Uso la IA cada día: me organiza la jornada, me dice qué “rana” toca comerse primero y me ayuda a mantener el foco en los objetivos estratégicos para no quedarme atrapada en lo operativo.', who: 'Yolanda' },
    { quote: 'Me ha hecho ganar un montón de tiempo en tareas repetitivas, y de cara al resto de mis compañeros siento que estoy mucho más avanzada que ellos en cuanto al uso de la IA.', who: 'Alicia, Account Manager' },
  ],

  // No struck-through prices, group size or refund terms on purpose (Yaiza); no offers that only live in a live session.
  includesHeading: 'Qué incluye',
  includesValueLabel: 'Valor',
  includes: [
    { name: 'Cuatro módulos en vídeo', detail: ', uno por semana, en vídeos de 15 a 25 minutos', value: '480 €' },
    { name: 'Cuatro directos conmigo', detail: 'para trabajar vuestros casos, de hora y media, además del de arranque', value: '720 €' },
    { name: 'Tus agentes y tus prompts', detail: ', con el paso a paso para ChatGPT, Copilot, Gemini y Claude', value: '220 €' },
    { name: 'Una mentoría individual conmigo', detail: ', de una hora, para ver dónde estás y a dónde quieres llegar', value: '180 €' },
    { name: 'Tu punto de partida', detail: ', el primer día y otra vez en la semana 4', value: '180 €' },
  ],
  includesTotal: '1.780 €',
  priceLine: 'Tú pagas 287 €, IVA incluido.',
  priceNote: 'Un solo pago.',
  accessNote: 'Los directos se quedan grabados, y tienes todo el material durante seis meses.',

  guaranteeHeading: '¿Y si se me complica el mes?',
  guarantee: [
    'Puede pasar. Una semana horrible, tu jefe de viaje, o que no llegue el momento.',
    'Si llegas a la semana 4 sin haber tenido esa conversación, entras gratis en la siguiente edición.',
  ],

  editionHeading: 'Primera edición',
  // The strip under the hero: the facts someone checks before buying.
  editionFacts: [
    { label: 'Empieza', value: 'Lunes 11 de enero' },
    { label: 'Directos', value: 'Los lunes a las 18:30 (hora de Madrid), del 11 de enero al 8 de febrero' },
    { label: 'Precio', value: '287 €, IVA incluido' },
  ],

  datesHeading: 'Las fechas',
  dates: [
    { date: 'Lunes 11 de enero', body: 'Arrancamos. Se abre el primer módulo y nos vemos en un directo más corto, para conocernos y contaros cómo trabajamos los casos.' },
    { date: 'Lunes 18 de enero', body: 'Casos de influencia.' },
    { date: 'Lunes 25 de enero', body: 'Casos de negociación.' },
    { date: 'Lunes 1 de febrero', body: 'Casos de vender tu impacto.' },
    { date: 'Lunes 8 de febrero', body: 'Casos de gestión de conflictos.' },
  ],
  datesNote: 'Siempre a las 18:30 (hora de Madrid). Puedes entrar hasta el mismo 11 de enero a las 18:30.',

  whoHeading: '¿Quién lo imparte?',
  who: [
    'Yo, Yaiza Temprado. Fundé Pericia después de 20 años en corporate, pasando por toda la cadena de mando, de ingeniera junior a Senior Director, en siete empresas y con equipos en cinco países.',
    'Casi nada de esto me salió natural: lo tuve que aprender, así que sé que se puede enseñar. Y en estos 20 años he visto los mismos errores una y otra vez, da igual el sector, el puesto o el género.',
    'Pericia es mi apuesta para pasarte todo lo que he aprendido por el camino, para que tú no tengas que pelearte tanto como me he peleado yo.',
    'De ahí sale el Método Pericia: he destilado esos 20 años en recetas que puedes repetir, con tu caso y sin que yo esté delante. Porque liderar no es un don. Es pericia, y se entrena.',
  ],

  faqHeading: 'Preguntas',
  // FUNDAE is held back until Yaiza has called them: it is in the vault note, bloque 14.
  faq: [
    { q: 'No me da la vida. ¿Cuánto tiempo necesito?', a: 'Unas 4 horas a la semana: entre 2 y 3 de vídeo, a tu ritmo, y el directo de los lunes. Y ojo, que buena parte de ese tiempo ya lo estás gastando: preparando reuniones, reescribiendo el mismo email tres veces y dándole vueltas en casa a lo que tenías que haber dicho. Aquí lo practicas con algo que ya tienes en la agenda esa semana.' },
    { q: 'En mi empresa ahora no es el momento.', a: 'No tienes que implantar nada, ni pedirle permiso a nadie. Lo que cambia es cómo hablas tú en tu próxima reunión.' },
    { q: 'No dirijo a personas. ¿Me sirve?', a: 'Sí. Liderar no es tener gente a tu cargo: es que te tomen en serio, que tu trabajo tenga impacto y que cuenten contigo para lo importante. Todo eso se entrena tengas equipo o no. Y si lo que quieres es llegar a tener uno, mejor aprenderlo antes que después.' },
    { q: 'Es que yo no soy así, a mí esto no me sale.', a: 'A mí tampoco me salía. Tiene reglas y se entrena.' },
    { q: '¿Es un curso de IA?', a: 'No exactamente. Es un curso de liderazgo en el que la IA es tu herramienta. Vas a aprender muchísimo sobre cómo usarla, siempre ligada a los objetivos de tus proyectos.' },
    { q: '¿Tengo que saber de IA?', a: 'No. Tienes una clase cero en Circle: los conceptos básicos de IA que necesitas para entender todo lo demás, y el paso a paso para organizarla. Lo demás lo vamos construyendo juntas.' },
    { q: 'En el trabajo tengo ChatGPT, Copilot, Gemini o Claude. ¿Me vale?', a: 'Sí. El método es el mismo para todas, y tendrás los pasos específicos para la tuya.' },
    { q: 'Solo tengo una versión gratuita. ¿Me vale?', a: 'Puedes intentarlo, pero no te lo recomiendo. Trabajamos con proyectos y con tus documentos, y en las versiones gratuitas la potencia es limitada. Te recomiendo la de tu empresa o una de pago tuya: con las versiones básicas de pago es suficiente.' },
    { q: '¿Y si no puedo ir a un directo?', a: 'Se quedan grabados, y puedes dejar tu caso en el grupo para que lo veamos.' },
    { q: '¿Me lo puede pagar mi empresa?', a: 'Sí. Escríbeme a hola@yaizatemprado.es y te hago la factura a nombre de tu empresa.' },
  ],

  closing: '¿No sabes si es para ti? Cuéntame tu caso en 15 minutos y te lo digo.',

  waitlistPlaceholder: 'Tu email',
  waitlistNote:
    'Te escribo el día que abran las plazas. Al apuntarte entras también en mi newsletter; si no la quieres, te das de baja con un clic desde cualquier email.',
  thanks: {
    title: 'Estás en la lista — Club Pericia',
    heading: 'Estás en la lista.',
    body: 'Las plazas de la primera edición ya están abiertas: empezamos el lunes 11 de enero. Si no ves mi email, mira en promociones o en spam.',
    back: 'Volver al Club Pericia',
  },
}
