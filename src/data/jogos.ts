// Fonte única da verdade dos jogos e valores (ver CLAUDE.md).

export type Jogo = {
  nome: string
  valor: number
  descricao: string
  aviso?: string
}

export type Categoria = {
  id: string
  titulo: string
  subtitulo?: string
  jogos: Jogo[]
}

export const formatarValor = (valor: number) => `R$ ${valor}`

export const mandala = {
  nome: 'Mandala',
  valor: 422,
  descricao:
    'Este jogo pode ser realizado em finais de ano ou no seu aniversário. Nesta mandala baseada nas 12 casas astrológicas, abordaremos diversos aspectos de sua vida em um novo ciclo. Após a leitura da mandala, é aberta a mesa para perguntas caso haja necessidade. Haverá também a leitura de um panorama de conselhos com diversos oráculos para este ciclo, Arcano do ano/ciclo e um banho personalizado de acordo com a leitura para ser tomado no início desse novo ciclo.',
  inclui: [
    'Leitura das 12 casas astrológicas para o novo ciclo',
    'Mesa aberta para perguntas após a leitura',
    'Panorama de conselhos com diversos oráculos',
    'Arcano do ano/ciclo',
    'Banho personalizado para o início do novo ciclo',
  ],
}

export const categorias: Categoria[] = [
  {
    id: 'fast-taro',
    titulo: 'Fast Tarô',
    subtitulo: 'Jogo assíncrono',
    jogos: [
      { nome: 'Uma pergunta', valor: 53, descricao: 'Uma pergunta simples, direta e objetiva. Não há aprofundamento. Jogo assíncrono.' },
      { nome: 'Duas perguntas', valor: 98, descricao: 'Duas perguntas simples, diretas e objetivas. Não há aprofundamento. Jogo assíncrono.' },
      { nome: 'Três perguntas', valor: 134, descricao: 'Três perguntas simples, diretas e objetivas. Não há aprofundamento. Jogo assíncrono.' },
    ],
  },
  {
    id: 'pacotes-basicos',
    titulo: 'Pacotes Básicos',
    subtitulo: 'Sobre qualquer tema de interesse',
    jogos: [
      { nome: 'Jogo Simples', valor: 161, descricao: 'Panorama de um aspecto da sua vida mais uma pergunta de aprofundamento.' },
      { nome: 'Pilares', valor: 251, descricao: 'Panorama de dois aspectos da sua vida mais duas perguntas de aprofundamento.' },
      { nome: 'Grande Triângulo', valor: 368, descricao: 'Panorama de três aspectos da sua vida mais três perguntas de aprofundamento.' },
    ],
  },
  {
    id: 'pacotes-especiais',
    titulo: 'Pacotes Especiais',
    jogos: [
      { nome: 'Relacionamento', valor: 179, descricao: 'Para quem já está em um relacionamento, seja ele recente ou não. Panorama + Templo de Afrodite + Pergunta.' },
      { nome: 'Carreira', valor: 179, descricao: 'Análise da sua carreira. Panorama + Análise de Progresso + Pergunta.' },
      {
        nome: 'Saúde',
        valor: 179,
        descricao: 'Observa aspectos que merecem sua atenção pelos próximos 6 meses.',
        aviso: 'O jogo não substitui visitas regulares ao médico.',
      },
    ],
  },
  {
    id: 'jogo-livre',
    titulo: 'Jogo Livre',
    jogos: [
      {
        nome: 'Jogo Livre',
        valor: 431,
        descricao:
          'Nesta modalidade não há tema pré-definido. São 2 horas de jogo livre, onde você pode perguntar sobre absolutamente qualquer assunto. É um jogo dinâmico e profundo, que faz uso de diversas técnicas de tiragem para que o consulente encontre as respostas que busca.',
      },
    ],
  },
  {
    id: 'aconselhamento',
    titulo: 'Aconselhamento Espiritual',
    jogos: [
      {
        nome: 'Aconselhamento Espiritual',
        valor: 278,
        descricao:
          'Um jogo onde conversaremos sobre suas práticas espirituais, bem como analisaremos através do oráculo pontos que precisam ser fortalecidos, trabalhados e lapidados. Neste jogo há sugestão de práticas, por isso é importante que você sinta familiaridade com o meu trabalho.',
      },
    ],
  },
]
