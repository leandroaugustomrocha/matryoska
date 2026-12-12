import { CAL_URL, whatsappLink } from '../config'
import Simbolo from './Simbolo'

export default function Agendamento() {
  return (
    <section id="agendamento" className="secao secao--destaque centro">
      <Simbolo tamanho={72} />
      <h2>Vamos encontrar a sua pergunta?</h2>
      <p className="texto">Me chame no WhatsApp e combinamos o seu jogo. 🗝️</p>
      <a
        className="botao"
        href={CAL_URL || whatsappLink('Olá, Rachel! Quero agendar um jogo 🔮')}
        target="_blank"
        rel="noopener noreferrer"
      >
        {CAL_URL ? 'Escolher meu horário' : 'Agendar pelo WhatsApp'}
      </a>
    </section>
  )
}
