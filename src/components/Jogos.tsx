import { agendarLink } from '../config'
import { categorias, formatarValor } from '../data/jogos'

export default function Jogos() {
  return (
    <section id="jogos" className="secao">
      <p className="sobretitulo">Jogos e valores</p>
      <h2>Outros caminhos</h2>
      <div className="categorias">
        {categorias.map((cat) => (
          <div key={cat.id} className={`categoria${cat.jogos.length === 1 ? ' categoria--unica' : ''}`}>
            <h3 className="categoria__titulo">{cat.titulo}</h3>
            {cat.subtitulo && <p className="categoria__subtitulo">{cat.subtitulo}</p>}
            <div className="itens">
              {cat.jogos.map((jogo) => {
                const unico = jogo.nome === cat.titulo
                const nomeCompleto = unico ? jogo.nome : `${cat.titulo}: ${jogo.nome}`
                return (
                  <article key={jogo.nome} className="item">
                    <div className="item__linha">
                      {!unico && <h4>{jogo.nome}</h4>}
                      <span className="item__pontos" aria-hidden="true" />
                      <p className="preco">{formatarValor(jogo.valor)}</p>
                    </div>
                    <p className="item__descricao">{jogo.descricao}</p>
                    {jogo.aviso && <p className="item__aviso">{jogo.aviso}</p>}
                    <a
                      className="botao botao--contorno"
                      href={agendarLink(`o jogo ${nomeCompleto}`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Agendar ${nomeCompleto} pelo WhatsApp`}
                    >
                      Agendar 🔮
                    </a>
                  </article>
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
