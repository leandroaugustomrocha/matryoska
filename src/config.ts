export const WHATSAPP_NUMERO = '5511995297982'
export const WHATSAPP_EXIBICAO = '(11) 99529-7982'

// Página de agendamento do Cal.com: enquanto vazia, os botões levam ao WhatsApp.
export const CAL_URL = ''

export const INSTAGRAM = [
  { usuario: '@outro.caminho', url: 'https://www.instagram.com/outro.caminho/' },
  { usuario: '@_matryoska', url: 'https://www.instagram.com/_matryoska/' },
]
export const X_URL = 'https://x.com/matryoska'

export const whatsappLink = (texto?: string) =>
  `https://wa.me/${WHATSAPP_NUMERO}` + (texto ? `?text=${encodeURIComponent(texto)}` : '')

export const agendarLink = (jogo: string) =>
  whatsappLink(`Olá, Rachel! Quero agendar ${jogo} 🌀`)
