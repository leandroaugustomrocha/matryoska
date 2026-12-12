# Matryoska · Outro Caminho — Landing page

Site de divulgação e agendamento dos atendimentos de tarô da **Rachel (Matryoska)**, cartomante desde 2000.

A página apresenta todos os jogos e valores, com destaque para a **Mandala**, o jogo principal de fim de ano e de aniversário, e leva a visitante ao WhatsApp para agendar.

## Stack

- [React](https://react.dev/) + [Vite](https://vite.dev/) + TypeScript
- CSS puro com variáveis (sem bibliotecas de UI)
- Build estático, publicado na Vercel ou na Netlify

## Pré-requisitos

- Node.js 20 ou superior
- npm

## Como rodar localmente

```bash
# instalar as dependências
npm install

# subir o servidor de desenvolvimento (http://localhost:5173)
npm run dev

# gerar a versão de produção na pasta dist/
npm run build

# visualizar a versão de produção localmente
npm run preview
```

## Estrutura do projeto

```
├── public/
│   └── images/            # fotos da Rachel, das cartas, da mesa e imagem de compartilhamento
├── src/
│   ├── components/        # uma seção da página por componente
│   │   ├── Header.tsx
│   │   ├── Hero.tsx
│   │   ├── Mandala.tsx
│   │   ├── QuemSou.tsx
│   │   ├── Jogos.tsx
│   │   ├── ComoFunciona.tsx
│   │   ├── Agendamento.tsx
│   │   └── Footer.tsx
│   ├── data/
│   │   └── jogos.ts       # jogos, descrições e valores (fonte única)
│   ├── styles/
│   │   └── variables.css  # cores, fontes e espaçamentos
│   ├── config.ts          # links de WhatsApp, redes sociais e agendamento
│   ├── App.tsx
│   └── main.tsx
├── CLAUDE.md              # briefing do projeto para o Claude Code
├── index.html             # título, descrição e tags de compartilhamento (SEO)
└── README.md
```

## Manutenção do dia a dia

### Alterar jogos, descrições ou valores
Edite **somente** o arquivo `src/data/jogos.ts`. Os cards da página são gerados a partir dele, então não é preciso mexer nos componentes.

Regras:
- Só entram na página os jogos que a Rachel realmente oferece.
- A Mandala continua sendo o destaque principal.
- O pacote Saúde sempre leva o aviso "O jogo não substitui visitas regulares ao médico".

### Alterar links e contatos
Edite `src/config.ts`:

| Constante | O que é |
| --- | --- |
| `WHATSAPP_NUMBER` | Número do WhatsApp no formato internacional (`5511995297982`) |
| `INSTAGRAM_URLS` | Perfis @outro.caminho e @_matryoska |
| `X_URL` | Perfil @matryoska no X |
| `CAL_URL` | Página de agendamento (Cal.com). Enquanto estiver vazia, os botões levam ao WhatsApp |

Os botões dos jogos abrem o WhatsApp com uma mensagem já preenchida citando o jogo escolhido.

### Trocar fotos
Coloque as imagens em `public/images/` e atualize o caminho no componente correspondente. Use fotos reais da Rachel, das cartas e da mesa, e preencha sempre o texto alternativo (`alt`).

### Mudar cores ou fontes
Edite `src/styles/variables.css`. A identidade segue os materiais de divulgação: fundo preto, dourado como cor principal e títulos com fonte decorativa.

## Publicação

### Vercel
1. Suba o projeto para um repositório no GitHub.
2. Em [vercel.com](https://vercel.com/), clique em **Add New → Project** e importe o repositório.
3. A Vercel detecta o Vite automaticamente (build: `npm run build`, saída: `dist`).
4. Cada `git push` na branch principal publica uma nova versão.

### Netlify
1. Em [netlify.com](https://www.netlify.com/), clique em **Add new site → Import an existing project** e escolha o repositório.
2. Build command: `npm run build` · Publish directory: `dist`.

Para usar um domínio próprio, configure-o no painel da plataforma escolhida.

## Checklist antes de publicar

- [ ] `npm run build` roda sem erros
- [ ] Valores conferidos com a tabela atual da Rachel
- [ ] Todos os botões de WhatsApp abrem a conversa certa
- [ ] Página testada no celular
- [ ] Título, descrição e imagem de compartilhamento revisados no `index.html`

## Contato

- WhatsApp: (11) 99529-7982
- Instagram: [@outro.caminho](https://www.instagram.com/outro.caminho/) · [@_matryoska](https://www.instagram.com/_matryoska/)
- X: [@matryoska](https://x.com/matryoska)

---

*Conte comigo, você agora está em casa.* 💜🗝️
