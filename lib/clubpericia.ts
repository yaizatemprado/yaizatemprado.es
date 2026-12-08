// Copy of the Club Pericia page. Spanish only: the club runs in Spanish.
// Source of truth for the wording: the vault note proyectos/club-pericia/pagina-web.md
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
    '20 años de cabezazos contra la pared, en cuatro semanas: influencia, negociación, impacto y conversaciones difíciles, con la IA que ya usas en el trabajo.',
  // The hero shows «CLUB», Ali's wordmark and this line next to its triangle (no second «Pericia»).
  eyebrow: 'Liderazgo con IA',
  // Hero rewritten 8/12/2026 (Yaiza, option A): her four scenes from the sales email, covering the four modules.
  heading: '20 años de cabezazos contra la pared, en cuatro semanas.',
  // Date at the foot of the hero, with an arrow down to the edition strip. Change it when the next edition has a date.
  startCue: 'Arrancamos el 11 de enero',
  lead:
    'Ideas buenísimas que no salen adelante. Gente brillante a la que no se la reconoce. Conversaciones difíciles que se aplazan meses. Y la IA, para escribir correos. El Club Pericia es liderazgo de toda la vida, con la IA para ir muchísimo más lejos con menos esfuerzo: cuatro semanas en grupo, un tema por semana.',
  ctaSecondary: 'Cuéntame tu caso en 15 min',
  // Button texts further down (same link as «Quiero entrar»), with sales open.
  ctaAfterProof: '¡Ahora sí que quiero entrar!',
  ctaAfterHow: '¡Dame mi plaza!',

  scenesHeading: '¿Te suena?',
  scenes: [
    {
      title: 'Te dicen que sí, y se queda ahí.',
      body: 'Llevas tu propuesta a la reunión, te dicen que es buena idea y a la semana nadie se acuerda. O sale adelante, pero la acaba presentando otra persona.',
    },
    {
      title: 'La IA de los demás.',
      body: 'Alguien en un puesto como el tuyo dice que ya prepara las reuniones con la IA. Tú la usas para repasar un correo y poco más, y no ves qué hace distinto.',
    },
  ],
  scenesClose:
    'Las dos cosas tienen arreglo, y el arreglo es el mismo: preparar mejor lo que pides, con la IA como multiplicador. Piensa contigo, te ordena las ideas y se queda con el trabajo que no aporta, para que tú te centres en el que sí.',

  outcomesHeading: 'Qué cambia en cuatro semanas',
  outcomes: [
    'Entras en la reunión sabiendo qué sí necesitas, de quién y para cuándo.',
    'Llegas con las preguntas de la sala ya contestadas.',
    'Tu idea sale de la reunión con un seguimiento y una fecha, y no se muere ahí.',
    'Tienes tu IA del trabajo montada con tu contexto, y ves con tus propios casos cómo sacarle toda su potencia.',
  ],

  // From proyectos/club-pericia/testimonios-piloto.md: literal fragments ([…] marks a cut), signed as each one chose
  // (13/11). Alicia signed as she chose; Yaiza decided on 25/11 not to add the family link.
  proofHeading: 'Lo que dicen las que han pasado por el Club',
  proof: [
    {
      quote: 'Me ha proporcionado herramientas clave para trabajar en el día a día: me ayudan a empezar el día, a organizar mi trabajo, a comunicar mejor y a terminar la jornada con la sensación de haber avanzado en lo importante. Un antes y un después en mi forma de trabajar.',
      who: 'Vicky',
    },
    {
      quote: 'Ahora, cuando preparo una propuesta, intento entender mejor a quién se la voy a presentar, qué necesita esa persona y desde qué perspectiva va a valorarla. Esto me ayuda a estructurar mejor mis ideas y a detectar puntos débiles que antes podían pasarme desapercibidos.',
      who: 'Henar, Ingeniera informática',
    },
    {
      quote: 'Uso la IA cada día: me organiza la jornada, me dice qué “rana” toca comerse primero y me ayuda a mantener el foco en los objetivos estratégicos para no quedarme atrapada en lo operativo.',
      who: 'Yolanda',
    },
    {
      quote: 'El curso con Yaiza me ha ayudado, no sólo a saber manejar la IA y a hacer nuevas cosas con ella, si no a hacerlo con un enfoque de liderazgo. […] Da igual la posición en tu trabajo, le encontrarán la aplicabilidad en cualquier caso.',
      who: 'Pilar, Responsable de Sostenibilidad Ambiental',
    },
    {
      quote: 'Me ha hecho ganar un montón de tiempo en tareas repetitivas, y de cara al resto de mis compañeros siento que estoy mucho más avanzada que ellos en cuanto al uso de la IA.',
      who: 'Alicia, Account Manager',
    },
  ],

  howHeading: 'Cómo funciona',
  steps: [
    { title: 'Un módulo por semana', body: 'Cada módulo trabaja una parte del liderazgo y cómo llevarla a la práctica con IA. Tiene varios vídeos, de 15 a 25 minutos, y cada vídeo, su ejercicio con tu caso real, no con uno inventado.' },
    { title: 'Un directo los lunes', body: 'Trabajamos los casos del grupo, durante una hora u hora y media. Se queda grabado.' },
    { title: 'Entre semana, lo haces fuera', body: 'Con tu jefe, tu equipo o la persona que tiene que decirte que sí. Y lo cuentas en el grupo.' },
  ],


  // The four modules, word for word from the vault note campaigns/pericia-primera-edicion/modulos-texto-publico.md
  // (rewritten by Yaiza on 8/12/2026): what you work on (leadership) and what you build with AI, kept apart.
  modulesHeading: 'Cada semana, un módulo',
  // One line on the format above the modules: «Cómo funciona» stops being its own block (Yaiza, 8/12/2026).
  modulesIntro:
    'Cada semana se abre un módulo con sus vídeos, de 15 a 25 minutos, y cada vídeo tiene su ejercicio con tu caso real. Los lunes, un directo de una hora u hora y media para trabajar los casos del grupo, que se queda grabado. Y entre semana, lo haces fuera, con tu trabajo real.',
  modulesWorkLabel: 'Lo que trabajas:',
  modulesAiLabel: 'Lo que montas con IA:',
  modules: [
    {
      title: 'Semana 1 · Influencia',
      work: 'Cómo analizar si tu idea merece la pena, y posicionarla antes, durante y después de la reunión. Y qué haces cuando la decisión no es tuya.',
      ai: 'El proyecto de tu idea, con tu ficha y la de cada persona, y cuatro prompts montados desde cero: análisis de la idea, posicionamiento, generación de minutas y el email de seguimiento.',
    },
    {
      title: 'Semana 2 · Negociación',
      work: 'Cómo decir que no sin quedar mal o generar un conflicto, cómo adaptar tu mensaje para conseguir lo que quieres y definir el siguiente paso.',
      ai: 'Tu primer agente para ensayar las conversaciones y te hace de coach para ayudarte a mejorarlas. E iremos un poco más allá: recogeremos el guante del módulo anterior, y haremos otro agente para crear presentaciones.',
    },
    {
      title: 'Semana 3 · Vender tu impacto',
      work: 'Estar ocupada no es lo mismo que impacto. Qué hace falta para el siguiente nivel, contar lo que sacas adelante, y cómo conseguir que hablen de ti cuando no estás delante.',
      ai: 'Un asistente que te ordena el día, te mantiene pegada a tus prioridades y extrae tus logros. Y dos auditorías: la de tus reuniones (dónde te has hecho pequeña o has pedido perdón sin motivo) y la de tus emails (disculpas, coletillas y explicaciones de más).',
    },
    {
      title: 'Semana 4 · Gestión de conflictos',
      work: 'Cómo orientar esa conversación difícil que estás evitando, dar feedback (y recibirlo), qué hacer cuando la otra persona se pone a la defensiva y el desacuerdo sin que parezca una queja.',
      ai: 'Un sparring que se pone a la defensiva, para ensayarla antes de tenerla.',
    },
  ],

  editionHeading: 'Primera edición',
  // The strip under the hero: the facts someone checks before buying. No offers here (Yaiza, 3/12/2026: the page is the
  // edition as is; bonuses for a live session go in emails and DMs, not on the page).
  editionFacts: [
    { label: 'Empieza', value: 'Lunes 11 de enero' },
    { label: 'Directos', value: 'Lunes 11, 18 y 25 de enero y 1 de febrero, a las 18:30 (hora de Madrid)' },
    { label: 'Precio', value: '287 €, IVA incluido' },
  ],
  editionBullets: [
    'Empezamos el lunes 11 de enero. Directos los lunes 11, 18 y 25 de enero y 1 de febrero, a las 18:30 (hora de Madrid).',
    'Todos los directos se quedan grabados.',
    'Los módulos se abren uno por semana, para que te dé tiempo a hacerlo fuera.',
  ],
  editionNote: 'Precio de primera edición: 287 €, IVA incluido.',


  // Its own block with a photo since 8/12/2026 (it was the first FAQ).
  whoHeading: '¿Quién lo imparte?',
  // Same words as before, split in three paragraphs for air (Yaiza, 8/12/2026).
  who: [
    'Yo, Yaiza Temprado. Fundé Pericia después de 20 años en corporate, pasando por toda la cadena de mando, de ingeniera junior a Senior Director, en siete empresas y con equipos en cinco países.',
    'Casi nada de esto me salió natural: lo tuve que aprender, así que sé que se puede enseñar. Y en estos 20 años he visto los mismos errores una y otra vez, da igual el sector, el puesto o el género.',
    'Pericia es mi apuesta para pasarte todo lo que he aprendido por el camino, para que tú no tengas que pelearte tanto como me he peleado yo.',
  ],

  faqHeading: 'Preguntas',
  faq: [
    {
      q: '¿Es un curso de IA?',
      a: 'No exactamente. Es un curso de liderazgo en el que la IA es tu herramienta. Vas a aprender muchísimo sobre cómo usarla, siempre ligada a los objetivos de tus proyectos.',
    },
    {
      q: 'No dirijo a personas. ¿Me sirve?',
      a: 'Sí. Es para cualquiera cuyas ideas dependen de que otra persona diga que sí, tengas equipo o no. Si diriges proyectos o trabajas en una empresa donde tienes que colaborar con más gente, te sirve.',
    },
    {
      q: '¿Tengo que saber de IA?',
      a: 'No. Nada más entrar tienes la clase cero en Circle: los conceptos básicos de IA que necesitas para entender todo lo demás, y el paso a paso para organizarla, para que llegues al curso con todo preparado.',
    },
    {
      q: 'En el trabajo tengo ChatGPT, Copilot, Gemini o Claude. ¿Me vale?',
      a: 'Sí. El método es el mismo para todas, y tendrás los pasos específicos para la tuya.',
    },
    {
      q: 'Solo tengo una versión gratuita. ¿Me vale?',
      a: 'Puedes intentarlo, pero no te lo recomiendo. Trabajamos con proyectos y con tus documentos, y en las versiones gratuitas la potencia es limitada. Te recomiendo la de tu empresa o una de pago tuya: con las versiones básicas de pago es suficiente.',
    },
    { q: '¿Y si no puedo ir a un directo?', a: 'Se quedan grabados, y puedes dejar tu caso en el grupo para que lo veamos.' },
    {
      q: '¿Me lo puede pagar mi empresa?',
      a: 'Sí. Escríbeme a hola@yaizatemprado.es y te hago la factura a nombre de tu empresa.',
    },
  ],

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
