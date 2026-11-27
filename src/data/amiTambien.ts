// «A mí también»: lo que mucha gente siente con la ansiedad, contado con sus palabras, para que
// nadie piense que es la única persona a la que le pasa. Las frases las escribimos nosotros a
// partir de lo que se cuenta en grupos y consultas: ninguna es de una persona real ni lleva nombre.
// Cada una termina en algo que se puede hacer, y las del corazón nunca dicen que no haga falta
// revisarse. Las señales de alarma no llevan voces: esas se dicen claro en su propio aviso.

export type Voz = { texto: string; ayudo: string; ir?: { to: string; label: string } }
export type Tema = { id: string; label: string; voces: Voz[] }

const SOLTAR = { to: '/calma', label: 'Respirar ahora' }

export const TEMAS: Tema[] = [
  {
    id: 'hormigueo',
    label: 'Hormigueo',
    voces: [
      {
        texto:
          'Me empezaron a hormiguear los dos brazos y sentí que no me entraba el aire. Pensé lo peor. Ahora sé que me pasa cuando respiro rápido, y que se va.',
        ayudo: 'soltar el aire despacio',
        ir: SOLTAR,
      },
      {
        texto:
          'Se me dormían las manos y alrededor de la boca. Me daba miedo moverme. Cuando solté el aire lento, poco a poco regresó todo.',
        ayudo: 'soltar el aire despacio',
        ir: SOLTAR,
      },
    ],
  },
  {
    id: 'aire',
    label: 'Falta de aire',
    voces: [
      {
        texto:
          'Sentía que si dejaba de jalar aire me iba a ahogar. Lo que me ayudó fue al revés: soltarlo lento, como apagando una vela.',
        ayudo: 'soltar el aire despacio',
        ir: SOLTAR,
      },
      {
        texto: 'Me tocaba el pecho para ver si seguía respirando. Ahora pongo la mano en la panza y la siento subir y bajar.',
        ayudo: 'respirar con la panza',
        ir: SOLTAR,
      },
    ],
  },
  {
    id: 'corazon',
    label: 'Corazón rápido',
    voces: [
      {
        texto: 'El corazón me latía tan fuerte que lo sentía en el cuello. Me repetía: es la alarma, no el peligro.',
        ayudo: 'decirse algo que calma',
        ir: { to: '/panico', label: 'Atravesarlo paso a paso' },
      },
      {
        texto:
          'La primera vez fui a urgencias y todo salió bien. Acordarme de eso en el momento me quita la mitad del miedo.',
        ayudo: 'que la revisaran una vez',
      },
    ],
  },
  {
    id: 'mareo',
    label: 'Mareo',
    voces: [
      {
        texto: 'Sentí que me iba a desmayar en el súper. Me senté en el piso un ratito, con los pies firmes, y se me pasó.',
        ayudo: 'sentarse con los pies en el suelo',
      },
    ],
  },
  {
    id: 'pelicula',
    label: 'Como en una película',
    voces: [
      {
        texto:
          'Todo se veía lejos, como si estuviera viendo una película. Me asustaba más que nada. Agarrar algo frío me regresó.',
        ayudo: 'algo frío en las manos',
      },
    ],
  },
  {
    id: 'control',
    label: 'Perder el control',
    voces: [
      {
        texto: 'Sentía que iba a perder el control y ya no iba a regresar. Siempre regresé. Saberlo ahora me ayuda a esperar.',
        ayudo: 'recordar que la ola siempre baja',
        ir: { to: '/explorar/ansiedad', label: 'Ver cómo sube y baja' },
      },
    ],
  },
  {
    id: 'pensamientos',
    label: 'La mente no para',
    voces: [
      {
        texto:
          'Le daba vueltas a lo mismo hasta la madrugada. Escribirlo en una hoja y dejarlo ahí me ayudó a soltarlo un rato.',
        ayudo: 'escribirlo',
        ir: { to: '/diario', label: 'Escribir en mi diario' },
      },
      {
        texto: 'Me digo: «ahorita no lo voy a resolver, lo veo mañana en la tarde». Al otro día casi siempre pesa menos.',
        ayudo: 'darle su hora a la preocupación',
      },
    ],
  },
]

/** Qué tema le toca a cada cosa de «Lo que siento» (las señales de alarma no tienen). */
const POR_SENSACION: Record<string, string> = {
  hormigueo: 'hormigueo',
  aire: 'aire',
  corazon: 'corazon',
  mareo: 'mareo',
  irreal: 'pelicula',
  miedo: 'control',
  pensamientos: 'pensamientos',
}

/** Los temas que corresponden a lo que la persona marcó, sin repetir y en el orden de TEMAS. */
export function temasDe(sensaciones: string[]): Tema[] {
  const ids = new Set(sensaciones.map((s) => POR_SENSACION[s]).filter(Boolean))
  return TEMAS.filter((t) => ids.has(t.id))
}
