import { WHATSAPP_EXIBICAO } from '../config'

const passos = [
  { titulo: 'Escolha o seu jogo', texto: 'Veja os jogos acima e me chame no WhatsApp. Os pacotes básicos podem ser sobre qualquer tema do seu interesse.' },
  { titulo: 'Agende o horário', texto: 'Combinamos o dia e o horário com antecedência. O horário é sempre o de Brasília.' },
  { titulo: 'Faça o pagamento', texto: 'Por Mercado Pago, Pix ou transferência bancária.' },
  { titulo: 'Receba a sua leitura', texto: 'A leitura acontece pelo WhatsApp, em áudio + foto do jogo. Não há leituras por Skype ou videochamada.' },
]

export default function ComoFunciona() {
  return (
    <section id="como-funciona" className="secao">
      <p className="sobretitulo">Como funciona</p>
      <h2>O caminho até a mesa</h2>
      <ol className="passos">
        {passos.map((p) => (
          <li key={p.titulo}>
            <h3>{p.titulo}</h3>
            <p>{p.texto}</p>
          </li>
        ))}
      </ol>
      <p className="texto centro">Dúvidas e agenda: {WHATSAPP_EXIBICAO}</p>
    </section>
  )
}
