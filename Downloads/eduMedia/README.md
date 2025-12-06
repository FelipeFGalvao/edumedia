# 🎓 EduMedia - Vídeo Digital e Multimídia

<div align="center">

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![React](https://img.shields.io/badge/React-19.2.1-61dafb.svg?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8.2-3178c6.svg?logo=typescript)
![Vite](https://img.shields.io/badge/Vite-6.2.0-646cff.svg?logo=vite)
![License](https://img.shields.io/badge/license-MIT-green.svg)

**Uma plataforma educacional interativa para ensino de fundamentos de mídia digital**

[Demonstração](#demonstração) • [Características](#características) • [Instalação](#instalação) • [Uso](#uso) • [Documentação](#documentação)

</div>

---

## 📋 Índice

- [Sobre o Projeto](#sobre-o-projeto)
- [Características](#características)
- [Tecnologias Utilizadas](#tecnologias-utilizadas)
- [Pré-requisitos](#pré-requisitos)
- [Instalação](#instalação)
- [Uso](#uso)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [Funcionalidades Detalhadas](#funcionalidades-detalhadas)
- [Conteúdo Educacional](#conteúdo-educacional)
- [Contribuição](#contribuição)
- [Licença](#licença)
- [Contato](#contato)

---

## 🎯 Sobre o Projeto

O **EduMedia** é uma aplicação web educacional desenvolvida para auxiliar estudantes e profissionais no aprendizado dos conceitos fundamentais de mídia digital, incluindo:

- 🖼️ **Imagens Matriciais vs. Vetoriais**
- 🎵 **Áudio Digital e MIDI**
- 🎬 **Animação e Vídeo Digital**
- ✅ **Avaliação Interativa com Quiz**

Este projeto foi criado como uma ferramenta de ensino moderna e interativa, utilizando as melhores práticas de desenvolvimento web e design responsivo.

### 🎓 Contexto Acadêmico

Desenvolvido para a disciplina de **Sistemas Multimídia**, este software oferece uma abordagem prática e visual para conceitos tradicionalmente abstratos, facilitando o processo de aprendizagem através de interatividade e recursos multimídia.

---

## ✨ Características

### 🎨 Interface Moderna
- **Design Responsivo**: Funciona perfeitamente em desktop, tablet e mobile
- **Dark Mode**: Alternância entre temas claro e escuro para conforto visual
- **Animações Suaves**: Transições fluidas entre seções e componentes
- **Interface Intuitiva**: Navegação clara com menu lateral e mobile

### 📚 Conteúdo Educacional Completo
- **Módulo de Imagens**: Comparação detalhada entre imagens matriciais e vetoriais
- **Módulo de Áudio**: Explicação sobre áudio digital, sample rate e MIDI
- **Módulo de Animação**: Fundamentos de animação e estrutura de vídeo digital
- **Quiz Interativo**: 15 questões de múltipla escolha com seleção aleatória

### 🔊 Recursos Multimídia
- **Áudio de Fundo**: Música MIDI integrada com controle de mute
- **Placeholders para Mídia**: Espaços reservados para imagens, áudio e vídeo
- **Suporte a Formatos Diversos**: PNG, JPG, SVG, MP3, WAV, MP4, WebM

### 🎯 Sistema de Avaliação
- **Quiz Dinâmico**: 5 perguntas aleatórias do banco de 15 questões
- **Feedback Imediato**: Respostas corretas e incorretas destacadas visualmente
- **Pontuação Automática**: Cálculo e exibição do desempenho do aluno
- **Reset e Retry**: Possibilidade de refazer o quiz com novas perguntas

---

## 🛠️ Tecnologias Utilizadas

### Frontend
- **[React 19.2.1](https://react.dev/)** - Biblioteca JavaScript para construção de interfaces
- **[TypeScript 5.8.2](https://www.typescriptlang.org/)** - Superset tipado do JavaScript
- **[Vite 6.2.0](https://vitejs.dev/)** - Build tool e dev server de alta performance

### UI/UX
- **[Tailwind CSS](https://tailwindcss.com/)** - Framework CSS utility-first (via CDN)
- **[Lucide React 0.556.0](https://lucide.dev/)** - Biblioteca de ícones moderna e customizável

### Ferramentas de Desenvolvimento
- **[@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react)** - Plugin oficial React para Vite
- **[@types/node](https://www.npmjs.com/package/@types/node)** - Definições de tipos para Node.js

---

## 📦 Pré-requisitos

Antes de começar, certifique-se de ter instalado em sua máquina:

- **Node.js** (versão 16.x ou superior)
- **npm** (versão 7.x ou superior) ou **yarn**
- Um navegador moderno (Chrome, Firefox, Safari, Edge)

### Verificar Versões Instaladas

```bash
node --version
npm --version
```

---

## 🚀 Instalação

### 1. Clone o Repositório

```bash
git clone https://github.com/seu-usuario/edumedia.git
cd edumedia
```

### 2. Instale as Dependências

```bash
npm install
```

ou usando yarn:

```bash
yarn install
```

### 3. Execute o Projeto em Modo de Desenvolvimento

```bash
npm run dev
```

A aplicação estará disponível em: **http://localhost:5173**

---

## 💻 Uso

### Comandos Disponíveis

| Comando | Descrição |
|---------|-----------|
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Gera build de produção na pasta `dist/` |
| `npm run preview` | Visualiza o build de produção localmente |

### Navegação na Aplicação

1. **Introdução**: Visão geral do conteúdo e objetivos de aprendizagem
2. **Matricial vs Vetorial**: Comparação visual e técnica entre tipos de imagem
3. **Áudio e Música**: Conceitos de áudio digital, amostragem e MIDI
4. **Animação e Movimento**: Fundamentos de animação e estrutura de vídeo
5. **Quiz Final**: Teste seus conhecimentos com 5 questões aleatórias

### Controles Disponíveis

- 🌙 **Toggle Dark Mode**: Alterna entre modo claro e escuro
- 🔊 **Toggle Audio**: Liga/desliga música de fundo
- 📱 **Menu Mobile**: Acessível através do ícone de hambúrguer

---

## 📁 Estrutura do Projeto

```
eduMedia/
├── assets/                      # Recursos de mídia
│   ├── BeepBox-Song.html       # Arquivo fonte da música (BeepBox)
│   └── BeepBox-Song.mid        # Arquivo MIDI de áudio de fundo
├── components/                  # Componentes React reutilizáveis
│   ├── MediaPlaceholder.tsx    # Componente para placeholders de mídia
│   └── Quiz.tsx                # Componente do quiz interativo
├── App.tsx                      # Componente principal da aplicação
├── index.tsx                    # Ponto de entrada React
├── index.html                   # Template HTML principal
├── data.ts                      # Banco de dados de questões do quiz
├── types.ts                     # Definições de tipos TypeScript
├── package.json                 # Dependências e scripts do projeto
├── tsconfig.json                # Configuração do TypeScript
├── vite.config.ts              # Configuração do Vite
├── metadata.json               # Metadados do projeto
└── README.md                    # Documentação do projeto
```

### Descrição dos Arquivos Principais

#### `App.tsx`
Componente principal que gerencia:
- Estado da aplicação (seção ativa, modo escuro, menu mobile)
- Navegação entre seções
- Renderização condicional do conteúdo
- Controle de áudio de fundo

#### `components/Quiz.tsx`
Implementa o sistema de quiz com:
- Seleção aleatória de 5 perguntas de um banco de 15
- Validação de respostas
- Cálculo de pontuação
- Feedback visual de acertos/erros
- Função de reinício

#### `components/MediaPlaceholder.tsx`
Componente genérico para exibir placeholders de diferentes tipos de mídia:
- Imagens (IMAGE)
- Áudio (AUDIO)
- Vídeo (VIDEO)
- Genérico (GENERIC)

#### `data.ts`
Banco de dados com 15 questões de múltipla escolha sobre:
- Imagens matriciais e vetoriais
- Áudio digital e MIDI
- Animação e vídeo digital
- Formatos de arquivo e compressão

#### `types.ts`
Definições TypeScript para:
- Interface `Question` (estrutura das questões do quiz)
- Enum `MediaType` (tipos de mídia suportados)
- Interface `Section` (estrutura das seções de navegação)

---

## 🎓 Funcionalidades Detalhadas

### 1. Sistema de Navegação

A aplicação utiliza um sistema de navegação baseado em seções:

```typescript
const SECTIONS = [
  { id: 'home', title: 'Introdução', icon: BookOpen },
  { id: 'image', title: 'Matricial vs Vetorial', icon: Image },
  { id: 'audio', title: 'Áudio e Música', icon: Music },
  { id: 'animation', title: 'Animação e Movimento', icon: Film },
  { id: 'quiz', title: 'Quiz Final', icon: CheckSquare },
];
```

### 2. Dark Mode

Implementação completa de tema escuro:
- Toggle persistente durante a sessão
- Classes Tailwind otimizadas (`dark:`)
- Transições suaves entre temas
- Ícones dinâmicos (☀️/🌙)

### 3. Sistema de Áudio

Controle inteligente de áudio de fundo:
- Inicia mudo (política de autoplay dos navegadores)
- Toggle de mute com feedback visual
- Arquivo MIDI de baixo tamanho
- Reprodução contínua em loop

### 4. Quiz Interativo

Algoritmo de seleção aleatória:

```typescript
const shuffled = [...questionBank].sort(() => 0.5 - Math.random());
const selected = shuffled.slice(0, 5);
```

Sistema de validação:
- Verificação de todas as respostas antes da submissão
- Cálculo automático de pontuação
- Feedback visual com ícones (✓/✗)
- Possibilidade de reiniciar com novas questões

### 5. Responsividade

Breakpoints implementados:
- **Mobile**: < 768px (menu hambúrguer)
- **Tablet**: 768px - 1024px (layout adaptado)
- **Desktop**: > 1024px (sidebar fixa)

---

## 📖 Conteúdo Educacional

### Módulo 1: Imagens Digitais

**Conceitos Abordados:**
- Diferença entre imagem matricial (bitmap) e vetorial
- Resolução e DPI/PPI
- Formatos de arquivo (JPG, PNG, GIF, SVG)
- Aplicações práticas de cada tipo

**Comparação Visual:**
- Lado a lado: bitmap vs. vetorial
- Demonstração de escalabilidade
- Exemplos práticos

### Módulo 2: Áudio Digital

**Conceitos Abordados:**
- Digitalização de som analógico
- Taxa de amostragem (sample rate)
- Profundidade de bits (bit depth)
- Diferença entre áudio gravado e MIDI
- Formatos comuns (MP3, WAV, MIDI)

**Demonstrações:**
- Comparação de qualidades de áudio
- Exemplo de arquivo MIDI reproduzível

### Módulo 3: Animação e Vídeo

**Conceitos Abordados:**
- Princípios da animação (frame rate, FPS)
- Estrutura de um arquivo de vídeo
- Codecs de vídeo e áudio
- Containers multimídia
- Diferença entre animação 2D e 3D

**Recursos:**
- Placeholders para vídeos demonstrativos
- Explicações técnicas acessíveis

### Módulo 4: Quiz de Avaliação

**Banco de Questões:**
- 15 questões de múltipla escolha
- 4 alternativas por questão
- Cobertura de todos os módulos
- Nível de dificuldade progressivo

**Exemplos de Tópicos:**
- Formatos de arquivo
- Conceitos técnicos
- Aplicações práticas
- Comparações entre tecnologias

---

## 🤝 Contribuição

Contribuições são sempre bem-vindas! Para contribuir com o projeto:

### 1. Fork o Projeto

```bash
git clone https://github.com/seu-usuario/edumedia.git
```

### 2. Crie uma Branch para sua Feature

```bash
git checkout -b feature/MinhaNovaFeature
```

### 3. Commit suas Mudanças

```bash
git commit -m 'Adiciona MinhaNovaFeature'
```

### 4. Push para a Branch

```bash
git push origin feature/MinhaNovaFeature
```

### 5. Abra um Pull Request

Descreva claramente as mudanças propostas e o problema que resolvem.

### Diretrizes de Contribuição

- Siga os padrões de código existentes
- Adicione testes quando aplicável
- Atualize a documentação conforme necessário
- Certifique-se de que o código compila sem erros
- Use commits semânticos e descritivos

---

## 📝 Licença

Este projeto está sob a licença **MIT**. Consulte o arquivo `LICENSE` para mais informações.

```
MIT License

Copyright (c) 2025 EduMedia

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

## 📞 Contato

**Desenvolvedor**: GALVAO

**Email**: [seu-email@exemplo.com](mailto:seu-email@exemplo.com)

**Projeto**: [https://github.com/seu-usuario/edumedia](https://github.com/seu-usuario/edumedia)

---

## 🙏 Agradecimentos

- [React Team](https://react.dev/) - Framework incrível para UI
- [Vite](https://vitejs.dev/) - Tooling moderno e rápido
- [Tailwind CSS](https://tailwindcss.com/) - Framework CSS poderoso
- [Lucide](https://lucide.dev/) - Ícones lindos e consistentes
- [BeepBox](https://beepbox.co/) - Ferramenta para criação de música MIDI

---

## 🔄 Changelog

### [1.0.0] - 2025-12-05

#### Adicionado
- Interface completa com 5 seções navegáveis
- Sistema de Dark Mode
- Quiz interativo com 15 questões
- Controle de áudio de fundo
- Design responsivo para mobile/tablet/desktop
- Placeholders para mídia autoral
- Animações e transições suaves

#### Funcionalidades
- Navegação fluida entre seções
- Quiz com seleção aleatória de perguntas
- Feedback visual de respostas
- Menu mobile adaptativo

---

<div align="center">

**⭐ Se este projeto foi útil para você, considere dar uma estrela no repositório! ⭐**

Made with ❤️ by GALVAO

</div>
