# Landing page — Rachel / Matryoska (Outro Caminho)

Landing page de divulgação e agendamento dos atendimentos de tarô da Rachel, conhecida como **Matryoska**.
Objetivo principal: levar a visitante a agendar um jogo pelo WhatsApp, com a **Mandala** como destaque.

Todo o conteúdo da página é em **português do Brasil**.

## Stack

- React + Vite + TypeScript
- CSS puro (CSS Modules ou um `styles/` com variáveis CSS). Sem bibliotecas de UI pesadas.
- Página única (single page) com rolagem por seções e âncoras no menu.
- Deploy previsto: Vercel ou Netlify (build estático).

Comandos:

```bash
npm create vite@latest . -- --template react-ts
npm install
npm run dev
npm run build
```

## Regras de conteúdo (obrigatórias)

1. **Só existem os jogos listados em "Jogos e valores".** Não inventar jogos, combos, descontos ou promoções.
2. **A Mandala é o jogo principal.** Ela aparece no topo da página (hero) e tem a seção de maior destaque.
3. **Fim de ano e aniversário são as épocas fortes da Mandala.** Isso deve estar explícito no hero e na seção da Mandala.
4. Não prometer resultados ("você vai reatar", "vai conseguir o emprego"). Falar em caminhos, ciclos, conselhos e tendências.
5. Não usar "últimas vagas", "esgotado" ou contadores de urgência falsos.
6. **Não mencionar na página** o pagamento via Pix depois do atendimento: é um acordo privado, só para clientes especiais, combinado pelo WhatsApp.
7. Não usar fotos de pessoas tiradas da internet. Imagens: fotos reais da Rachel, das cartas e da mesa (fornecidas por ela) ou elementos gráficos.
8. Os valores estão em reais (R$). Formatar como `R$ 422`.

## Quem é a Rachel (tom de voz)

Mãe. Cartomante. Bruxa. Feiticeira. Mãe de santo. Latina e sincrética. Atende desde 2000.
"Senhora de um Outro Caminho" · "Olhando o mundo com os olhos ocultos."

Tom: acolhedor, místico, sereno e direto. Primeira pessoa ("eu te auxilio"), falando com "você". Frases curtas. Nada de linguagem de vendedor agressivo.

Texto de apresentação dela (usar na seção "Quem sou", pode ser levemente adaptado):

> Muito prazer, Rachel. Mas pode ser que você me conheça como Matryoska. Cartomante há quase 25 anos, bruxa, feiticeira, mãe de santo. Latina e sincrética, sempre buscando novos caminhos, outros caminhos.
> Estou aqui para te ajudar a encontrar primeiramente a sua pergunta. Não há resposta sem uma boa pergunta.
> E ao encontrarmos respostas, te auxilio nos caminhos a serem percorridos.
> Conte comigo, você agora está em casa.

Frases-chave que podem ser reaproveitadas: "Não há resposta sem uma boa pergunta." · "Você agora está em casa." · "Outro Caminho".

## Identidade visual

Baseada nos slides de divulgação dela:

- **Fundo:** preto (`#0B0B0B` ou próximo).
- **Cor principal:** dourado (`#D4A84B` como base; tons de apoio `#B8913F` e `#E8C877`). Texto corrido em dourado claro ou bege, com bom contraste.
- **Títulos:** fonte display decorativa, de traço fino e estilo art nouveau, em caixa alta. Alternativas no Google Fonts: Cinzel Decorative, Cormorant Garamond ou Marcellus.
- **Corpo de texto:** sans-serif geométrica parecida com a dos slides (Josefin Sans).
- **Símbolo:** uma chave antiga dentro de um círculo estrelado (usar como ícone/assinatura; recriar em SVG simples se não houver o arquivo original).
- Emojis usados por ela: 💜 ✨ 🗝️ 🔮 🌀 (com moderação, nos CTAs e destaques).
- Visual sóbrio e elegante: muito espaço em preto, linhas finas douradas, sem gradientes chamativos.

## Estrutura da página

1. **Header fixo:** nome "Matryoska · Outro Caminho", links para as seções e botão "Agendar" (WhatsApp).
2. **Hero:** "MANDALA 2027" em destaque, com o subtítulo de que é o jogo principal deste fim de ano e também pode ser feito no aniversário. CTA principal: "Agendar minha Mandala" → WhatsApp.
3. **Mandala (seção de destaque):** descrição completa, o que inclui, valor, e um bloco explicando as duas épocas fortes (fim de ano e aniversário). CTA.
4. **Quem sou:** texto de apresentação + foto (placeholder até receber a foto real).
5. **Jogos e valores:** cards agrupados por categoria (Fast Tarô, Pacotes Básicos, Pacotes Especiais, Jogo Livre, Aconselhamento Espiritual), cada um com nome, descrição, valor e botão que abre o WhatsApp já citando o jogo.
6. **Como funciona:** os passos do atendimento.
7. **Agendamento:** CTA final para o WhatsApp (e, quando existir, link para a página do Cal.com).
8. **Rodapé:** WhatsApp, Instagram (@outro.caminho e @_matryoska), X (@matryoska), frase "Conte comigo, você agora está em casa."

Mobile first: a maior parte das visitas virá do Instagram e do X pelo celular. Os botões de WhatsApp precisam ser grandes e fáceis de tocar.

## Jogos e valores (fonte única da verdade)

Centralizar estes dados em `src/data/jogos.ts` e gerar os cards a partir dele.

### Mandala — R$ 422 (JOGO PRINCIPAL)

Este jogo pode ser realizado em finais de ano ou no seu aniversário. Nesta mandala baseada nas 12 casas astrológicas, abordaremos diversos aspectos de sua vida em um novo ciclo. Após a leitura da mandala, é aberta a mesa para perguntas caso haja necessidade. Haverá também a leitura de um panorama de conselhos com diversos oráculos para este ciclo, Arcano do ano/ciclo e um banho personalizado de acordo com a leitura para ser tomado no início desse novo ciclo.

Inclui:
- Leitura das 12 casas astrológicas para o novo ciclo
- Mesa aberta para perguntas após a leitura
- Panorama de conselhos com diversos oráculos
- Arcano do ano/ciclo
- Banho personalizado para o início do novo ciclo

### Fast Tarô (jogo assíncrono)

| Jogo | Valor | Descrição |
| --- | --- | --- |
| Uma pergunta | R$ 53 | Uma pergunta simples, direta e objetiva. Não há aprofundamento. Jogo assíncrono. |
| Duas perguntas | R$ 98 | Duas perguntas simples, diretas e objetivas. Não há aprofundamento. Jogo assíncrono. |
| Três perguntas | R$ 134 | Três perguntas simples, diretas e objetivas. Não há aprofundamento. Jogo assíncrono. |

### Pacotes Básicos (sobre qualquer tema de interesse)

| Jogo | Valor | Descrição |
| --- | --- | --- |
| Jogo Simples | R$ 161 | Panorama de um aspecto da sua vida mais uma pergunta de aprofundamento. |
| Pilares | R$ 251 | Panorama de dois aspectos da sua vida mais duas perguntas de aprofundamento. |
| Grande Triângulo | R$ 368 | Panorama de três aspectos da sua vida mais três perguntas de aprofundamento. |

### Pacotes Especiais

| Jogo | Valor | Descrição |
| --- | --- | --- |
| Relacionamento | R$ 179 | Para quem já está em um relacionamento, seja ele recente ou não. Panorama + Templo de Afrodite + Pergunta. |
| Carreira | R$ 179 | Análise da sua carreira. Panorama + Análise de Progresso + Pergunta. |
| Saúde | R$ 179 | Observa aspectos que merecem sua atenção pelos próximos 6 meses. O jogo não substitui visitas regulares ao médico. |

O aviso "O jogo não substitui visitas regulares ao médico" deve aparecer sempre junto do pacote Saúde.

### Jogo Livre — R$ 431

Nesta modalidade não há tema pré-definido. São 2 horas de jogo livre, onde você pode perguntar sobre absolutamente qualquer assunto. É um jogo dinâmico e profundo, que faz uso de diversas técnicas de tiragem para que o consulente encontre as respostas que busca.

### Aconselhamento Espiritual — R$ 278

Um jogo onde conversaremos sobre suas práticas espirituais, bem como analisaremos através do oráculo pontos que precisam ser fortalecidos, trabalhados e lapidados. Neste jogo há sugestão de práticas, por isso é importante que você sinta familiaridade com o meu trabalho.

## Como funciona

- As leituras são feitas via WhatsApp, com agendamento prévio (horário sempre de Brasília).
- A leitura se dá via áudio + foto do jogo. Não há leituras por Skype ou videochamada.
- Os pacotes básicos podem ser sobre qualquer tema de interesse do consulente.
- Pagamentos por Mercado Pago, Pix ou transferência bancária.
- Dúvidas e agenda: (11) 99529-7982.

## Links e contatos

- WhatsApp: `https://wa.me/5511995297982`
  - Botões dos jogos devem usar mensagem pré-preenchida, por exemplo:
    `https://wa.me/5511995297982?text=Ol%C3%A1%2C%20Rachel!%20Quero%20agendar%20a%20Mandala%20%F0%9F%8C%80`
  - Gerar o texto com `encodeURIComponent` a partir do nome do jogo.
- Instagram: `https://www.instagram.com/outro.caminho/` e `https://www.instagram.com/_matryoska/`
- X: `https://x.com/matryoska`
- Página de agendamento (Cal.com): ainda não criada. Deixar uma constante `CAL_URL` em `src/config.ts`; enquanto estiver vazia, os botões levam ao WhatsApp.

## Agenda (contexto, não precisa aparecer na página)

- Atendimentos das 9h às 20h, em janelas de 2 h (3 ou 4 jogos por dia).
- Dia de 4 jogos: 09–11, 12–14, 15–17, 18–20. Dia de 3 jogos: 09–11, 13–15, 17–19.

## SEO e compartilhamento

- `<html lang="pt-BR">`, `title` e `meta description` focados em "Mandala 2027", "tarô", "cartomante", "leitura de tarô à distância".
- Tags Open Graph e Twitter Card com imagem de capa (preto e dourado, "MANDALA 2027").
- Textos reais na página (não colocar as informações só dentro de imagens), para acessibilidade e busca.

## Convenções de código

- Componentes em `src/components/` (um por seção: `Header`, `Hero`, `Mandala`, `QuemSou`, `Jogos`, `ComoFunciona`, `Agendamento`, `Footer`).
- Dados em `src/data/jogos.ts`, configurações e links em `src/config.ts`.
- Cores, fontes e espaçamentos como variáveis CSS em `src/styles/variables.css`.
- Acessibilidade: contraste adequado do dourado sobre o preto, `alt` em todas as imagens, foco visível nos botões, links externos com `rel="noopener noreferrer"`.
- Antes de considerar uma tarefa pronta, rodar `npm run build` sem erros.
