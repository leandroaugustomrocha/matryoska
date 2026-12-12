import { INSTAGRAM, WHATSAPP_EXIBICAO, X_URL, whatsappLink } from '../config'
import Simbolo from './Simbolo'

export default function Footer() {
  const ext = { target: '_blank', rel: 'noopener noreferrer' }
  return (
    <footer className="footer">
      <Simbolo tamanho={56} />
      <p className="footer__frase">Conte comigo, você agora está em casa.</p>
      <ul className="footer__links">
        <li><a href={whatsappLink()} {...ext}>WhatsApp {WHATSAPP_EXIBICAO}</a></li>
        {INSTAGRAM.map((i) => (
          <li key={i.usuario}><a href={i.url} {...ext}>Instagram {i.usuario}</a></li>
        ))}
        <li><a href={X_URL} {...ext}>X @matryoska</a></li>
      </ul>
      <p className="footer__copy">Matryoska · Outro Caminho · Olhando o mundo com os olhos ocultos</p>
    </footer>
  )
}
