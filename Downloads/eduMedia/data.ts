import { Question } from './types';

// Banco de dados com 15 perguntas sobre Multimídia e Vídeo Digital
export const questionBank: Question[] = [
  {
    id: 1,
    text: "Qual é a principal diferença entre uma imagem matricial (bitmap) e uma vetorial?",
    options: [
      "Vetorial usa pixels; Matricial usa equações matemáticas.",
      "Matricial perde qualidade ao ampliar; Vetorial é escalável sem perda.",
      "Não há diferença, ambas usam pixels.",
      "Vetorial é apenas para preto e branco."
    ],
    correct: 1
  },
  {
    id: 2,
    text: "O que representa a taxa de amostragem (sample rate) em áudio digital?",
    options: [
      "O volume do som.",
      "A quantidade de bits por segundo.",
      "O número de vezes que o sinal analógico é medido por segundo.",
      "O tipo de compressão MP3."
    ],
    correct: 2
  },
  {
    id: 3,
    text: "Qual formato de arquivo é nativamente vetorial?",
    options: [
      "JPEG",
      "PNG",
      "SVG",
      "GIF"
    ],
    correct: 2
  },
  {
    id: 4,
    text: "O que significa a sigla MIDI?",
    options: [
      "Musical Instrument Digital Interface",
      "Media Interface Digital Input",
      "Music Input Direct Interchange",
      "Maximum Image Digital Interaction"
    ],
    correct: 0
  },
  {
    id: 5,
    text: "Em vídeo digital, o que é 'Frame Rate' (FPS)?",
    options: [
      "A resolução da imagem.",
      "A profundidade de cor.",
      "O número de quadros exibidos por segundo.",
      "O tamanho do arquivo final."
    ],
    correct: 2
  },
  {
    id: 6,
    text: "Qual destes é um princípio fundamental da animação?",
    options: [
      "Compressão com perdas.",
      "Persistência da visão.",
      "Renderização vetorial.",
      "Interpolação de pixels."
    ],
    correct: 1
  },
  {
    id: 7,
    text: "Qual formato de imagem suporta transparência (canal alfa) e é matricial?",
    options: [
      "JPG",
      "PNG",
      "SVG",
      "MP3"
    ],
    correct: 1
  },
  {
    id: 8,
    text: "O que caracteriza um arquivo de áudio 'Waveform' (ex: .wav)?",
    options: [
      "Contém instruções de notas musicais, não o som real.",
      "É sempre comprimido para economizar espaço.",
      "Representa a amplitude da onda sonora digitalizada diretamente.",
      "Só pode ser reproduzido em sintetizadores."
    ],
    correct: 2
  },
  {
    id: 9,
    text: "Qual a função de um Codec de vídeo?",
    options: [
      "Aumentar a resolução da tela.",
      "Codificar e decodificar o fluxo de dados do vídeo.",
      "Criar legendas automáticas.",
      "Transformar vídeo em vetor."
    ],
    correct: 1
  },
  {
    id: 10,
    text: "Em imagens digitais, o que é 'Pixel'?",
    options: [
      "Um tipo de cabo de conexão.",
      "A menor unidade de uma imagem digital matricial.",
      "Um software de edição.",
      "Uma fórmula matemática de curva."
    ],
    correct: 1
  },
  {
    id: 11,
    text: "A compactação 'Lossless' significa:",
    options: [
      "Compactação com perda de dados irrelevantes.",
      "Compactação sem perda de qualidade original.",
      "Aumento do tamanho do arquivo.",
      "Conversão para preto e branco."
    ],
    correct: 1
  },
  {
    id: 12,
    text: "Qual a resolução padrão Full HD?",
    options: [
      "1280 x 720",
      "1920 x 1080",
      "3840 x 2160",
      "640 x 480"
    ],
    correct: 1
  },
  {
    id: 13,
    text: "O sistema de cores aditivas usado em monitores é o:",
    options: [
      "CMYK",
      "Pantone",
      "RGB",
      "RYB"
    ],
    correct: 2
  },
  {
    id: 14,
    text: "Keyframe (Quadro-chave) em animação serve para:",
    options: [
      "Definir os pontos de início e fim de uma transição ou movimento.",
      "Travar o vídeo para não ser copiado.",
      "Aumentar o volume do áudio.",
      "Apagar o fundo da imagem."
    ],
    correct: 0
  },
  {
    id: 15,
    text: "A técnica de 'Anti-aliasing' serve para:",
    options: [
      "Aumentar o serrilhado das bordas.",
      "Suavizar as bordas serrilhadas de imagens digitais.",
      "Converter áudio em vídeo.",
      "Reduzir o brilho da tela."
    ],
    correct: 1
  }
];