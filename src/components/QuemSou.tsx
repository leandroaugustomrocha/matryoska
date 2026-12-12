export default function QuemSou() {
  return (
    <section id="quem-sou" className="secao quem-sou">
      <div className="quem-sou__moldura">
        <img
          className="quem-sou__foto"
          src="/images/rachel.jpg"
          alt="Retrato de Rachel, a Matryoska, sorrindo"
          width={640}
          height={640}
          loading="lazy"
        />
      </div>
      <div>
        <p className="sobretitulo">Quem sou</p>
        <h2>
          Rachel <span className="quem-sou__apelido">Matryoska</span>
        </h2>
        <div className="texto">
          <p>
            Muito prazer, Rachel. Mas pode ser que você me conheça como Matryoska. Cartomante há quase 25 anos,
            bruxa, feiticeira, mãe de santo. Latina e sincrética, sempre buscando novos caminhos, outros caminhos.
          </p>
          <p>
            Estou aqui para te ajudar a encontrar primeiramente a sua pergunta. Não há resposta sem uma boa pergunta.
          </p>
          <p>E ao encontrarmos respostas, te auxilio nos caminhos a serem percorridos.</p>
          <p className="destaque">Conte comigo, você agora está em casa. 💜</p>
        </div>
      </div>
    </section>
  )
}
