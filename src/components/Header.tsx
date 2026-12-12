import { CAL_URL, whatsappLink } from '../config'
import Simbolo from './Simbolo'

const links = [
  { href: '#mandala', label: 'Mandala' },
  { href: '#quem-sou', label: 'Quem sou' },
  { href: '#jogos', label: 'Jogos' },
  { href: '#como-funciona', label: 'Como funciona' },
]

export default function Header() {
  return (
    <header className="header">
      <div className="header__inner">
        <a href="#inicio" className="header__marca">
          <Simbolo tamanho={34} />
          Matryoska <span>· Outro Caminho</span>
        </a>
        <nav aria-label="Seções" className="header__nav">
          {links.map((l) => (
            <a key={l.href} href={l.href}>{l.label}</a>
          ))}
        </nav>
        <a
          className="botao botao--pequeno"
          href={CAL_URL || whatsappLink('Olá, Rachel! Quero agendar um jogo 🔮')}
          target="_blank"
          rel="noopener noreferrer"
        >
          Agendar
        </a>
      </div>
    </header>
  )
}
