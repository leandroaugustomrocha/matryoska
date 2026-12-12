import { agendarLink } from '../config'
import { formatarValor, mandala } from '../data/jogos'

export default function Mandala() {
  return (
    <section id="mandala" className="secao secao--destaque">
      <div className="mandala">
        <div className="mandala__texto">
          <p className="sobretitulo">Jogo principal ✨</p>
          <h2>Mandala</h2>
          <p>{mandala.descricao}</p>

          <div className="epocas">
            <article className="epoca">
              <h3>Fim de ano</h3>
              <p>A virada é a época mais forte da Mandala. Olhamos para 2027 antes que ele comece.</p>
            </article>
            <article className="epoca">
              <h3>Aniversário</h3>
              <p>O seu ano pessoal começa no dia em que você nasceu. A Mandala abre esse novo ciclo com você.</p>
            </article>
          </div>
        </div>

        <aside className="arco mandala__painel" aria-labelledby="mandala-inclui">
          <h3 id="mandala-inclui">O que inclui</h3>
          <ul className="inclui">
            {mandala.inclui.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="preco preco--grande">{formatarValor(mandala.valor)}</p>
          <a className="botao" href={agendarLink('a Mandala')} target="_blank" rel="noopener noreferrer">
            Agendar minha Mandala 🌀
          </a>
        </aside>
      </div>
    </section>
  )
}
