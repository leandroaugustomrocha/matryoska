import { agendarLink } from '../config'
import Simbolo from './Simbolo'

const casas = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII']
const ponto = (r: number, graus: number) => {
  const a = ((graus - 90) * Math.PI) / 180
  return { x: 100 + r * Math.cos(a), y: 100 + r * Math.sin(a) }
}

// Roda das 12 casas astrológicas, base da Mandala.
function Roda() {
  return (
    <svg viewBox="0 0 200 200" className="roda" aria-hidden="true">
      <g fill="none" stroke="currentColor">
        <circle cx="100" cy="100" r="98" strokeWidth="0.4" />
        <circle cx="100" cy="100" r="80" strokeWidth="0.3" />
        <circle cx="100" cy="100" r="50" strokeWidth="0.3" />
        {casas.map((_, i) => {
          const a = ponto(50, i * 30)
          const b = ponto(98, i * 30)
          return <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} strokeWidth="0.3" />
        })}
      </g>
      {casas.map((c, i) => {
        const p = ponto(89, i * 30 + 15)
        return (
          <text key={c} x={p.x} y={p.y} className="roda__casa" textAnchor="middle" dominantBaseline="central">
            {c}
          </text>
        )
      })}
    </svg>
  )
}

export default function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="hero__roda">
        <Roda />
        <Simbolo tamanho={132} className="hero__selo" />
      </div>
      <p className="sobretitulo">Senhora de um Outro Caminho</p>
      <h1 className="hero__titulo">
        Mandala <span>2027</span>
      </h1>
      <p className="hero__subtitulo">
        O jogo principal deste fim de ano. Uma leitura pelas 12 casas astrológicas para abrir o seu novo ciclo.
      </p>
      <ul className="hero__epocas" aria-label="Épocas fortes da Mandala">
        <li>Fim de ano</li>
        <li>Aniversário</li>
      </ul>
      <a className="botao" href={agendarLink('a Mandala')} target="_blank" rel="noopener noreferrer">
        Agendar minha Mandala 🌀
      </a>
      <p className="hero__frase">“Não há resposta sem uma boa pergunta.”</p>
    </section>
  )
}
