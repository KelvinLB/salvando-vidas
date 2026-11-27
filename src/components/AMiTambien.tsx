import { useState } from 'react'
import { Check } from 'lucide-react'
import { Link, useSearchParams } from 'react-router-dom'
import { TEMAS, type Tema, type Voz, temasDe } from '../data/amiTambien'
import './a-mi-tambien.css'

// «A mí también»: frases de lo que mucha gente siente, para no sentirse la única persona. Va en
// tres lugares: su pantalla en Explorar, debajo del resultado de «Lo que siento» y una sola frase
// corta en el primer paso de Pánico.

const NOTA = 'Las frases las escribimos a partir de lo que mucha gente cuenta. Ninguna es de una persona real.'

function Frase({ voz }: { voz: Voz }) {
  return (
    <figure className="tambien-voz">
      <blockquote>«{voz.texto}»</blockquote>
      <figcaption>
        <Check size={16} strokeWidth={2.4} aria-hidden="true" />
        <span>Le ayudó: {voz.ayudo}</span>
        {voz.ir && (
          <Link to={voz.ir.to} className="tambien-ir">
            {voz.ir.label}
          </Link>
        )}
      </figcaption>
    </figure>
  )
}

/** En el resultado de «Lo que siento»: hasta dos frases que coinciden con lo que se marcó. */
export function VocesDe({ sensaciones }: { sensaciones: string[] }) {
  const temas = temasDe(sensaciones)
  if (!temas.length) return null
  // Una frase de cada tema primero; si solo hay un tema, sus dos frases.
  const voces = temas.length > 1 ? temas.slice(0, 2).map((t) => t.voces[0]) : temas[0].voces.slice(0, 2)
  return (
    <section className="stack tight tambien-en" aria-labelledby="tambien-en-titulo">
      <h2 id="tambien-en-titulo" className="section-title">
        A otras personas también les pasa
      </h2>
      {voces.map((v) => (
        <Frase key={v.texto} voz={v} />
      ))}
      <Link to={`/explorar/tambien?tema=${temas[0].id}`} className="tambien-mas">
        Ver más en A mí también
      </Link>
      <p className="muted small">{NOTA}</p>
    </section>
  )
}

/** En el primer paso de Pánico: una sola frase, quieta, debajo del texto. */
export function VozCorta() {
  return (
    <figure className="tambien-corta">
      <blockquote>«Me hormigueaban los brazos y sentía que no me entraba el aire. Se fue en unos minutos.»</blockquote>
      <figcaption>Así lo cuenta mucha gente</figcaption>
    </figure>
  )
}

/** La pantalla de Explorar: eliges lo que sientes y ves cómo lo cuentan otras personas. */
export default function AMiTambien() {
  const [params] = useSearchParams()
  const inicial = params.get('tema')
  const [tema, setTema] = useState<Tema>(() => TEMAS.find((t) => t.id === inicial) ?? TEMAS[0])
  return (
    <div className="stack tambien">
      <div className="chips" role="group" aria-label="Qué sientes">
        {TEMAS.map((t) => (
          <button
            key={t.id}
            type="button"
            className={`chip${t.id === tema.id ? ' selected' : ''}`}
            aria-pressed={t.id === tema.id}
            onClick={() => setTema(t)}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div className="stack tight" aria-live="polite">
        {tema.voces.map((v) => (
          <Frase key={v.texto} voz={v} />
        ))}
      </div>
      <section className="callout info" aria-labelledby="tambien-ahorita">
        <h2 id="tambien-ahorita">¿Lo sientes ahorita?</h2>
        <div className="row">
          <Link to="/panico" className="btn small">
            Bajarle juntos
          </Link>
          <Link to="/explorar/siento" className="btn small ghost">
            Ver lo que siento
          </Link>
        </div>
      </section>
      <p className="muted small">
        {NOTA} Si algo de esto te pasa por primera vez, que te revisen: ir no es exagerar.
      </p>
    </div>
  )
}
