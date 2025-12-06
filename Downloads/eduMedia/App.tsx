import React, { useState, useEffect, useRef } from 'react';
import { BookOpen, Image, Music, Film, CheckSquare, Menu, X, MonitorPlay, Moon, Sun, Volume2, VolumeX } from 'lucide-react';
import { MediaPlaceholder } from './components/MediaPlaceholder';
import { Quiz } from './components/Quiz';
import { MediaType } from './types';

// Define the sections for navigation
const SECTIONS = [
  { id: 'home', title: 'Introdução', icon: BookOpen },
  { id: 'image', title: 'Matricial vs Vetorial', icon: Image },
  { id: 'audio', title: 'Áudio e Música', icon: Music },
  { id: 'animation', title: 'Animação e Movimento', icon: Film },
  { id: 'quiz', title: 'Quiz Final', icon: CheckSquare },
];

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  
  // Estado para controlar o som (inicia mudo para respeitar autoplay dos navegadores)
  const [isMuted, setIsMuted] = useState(true);
  const audioRef = useRef<HTMLAudioElement>(null);

  // Toggle Dark Mode Class on HTML element
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Função para alternar o som
  const toggleAudio = () => {
    if (audioRef.current) {
      // Inverte o estado de mute
      audioRef.current.muted = !audioRef.current.muted;
      
      // Se não estiver mudo, garante que está tocando
      if (!audioRef.current.muted) {
        const playPromise = audioRef.current.play();
        if (playPromise !== undefined) {
          playPromise.catch(error => {
            console.log("Reprodução automática impedida pelo navegador. Interação necessária.", error);
          });
        }
      }
      setIsMuted(!isMuted);
    }
  };

  // Content Components
  const renderContent = () => {
    switch (activeSection) {
      case 'home':
        return (
          <div className="space-y-6 animate-fade-in">
            <header className="mb-10 text-center">
              <div className="inline-block p-4 bg-blue-100 dark:bg-blue-900/30 rounded-full mb-4 transition-colors">
                <MonitorPlay size={48} className="text-blue-600 dark:text-blue-400" />
              </div>
              <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-2 transition-colors">Vídeo Digital para Sistemas Multimídia</h1>
              <p className="text-xl text-slate-600 dark:text-slate-400 transition-colors">Um guia interativo sobre os fundamentos da mídia digital.</p>
            </header>
            
            <div className="prose prose-slate max-w-none text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-800 p-8 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700 transition-all">
              <h2 className="text-2xl font-bold mb-4 text-slate-800 dark:text-white">Bem-vindo</h2>
              <p>
                Este software educacional foi desenvolvido para explorar os conceitos fundamentais que compõem o vídeo digital e os sistemas multimídia modernos.
                Navegue pelas seções laterais para entender como imagens, sons e movimentos são processados digitalmente.
              </p>
              <h3 className="text-xl font-semibold mt-6 mb-2 text-slate-800 dark:text-white">O que você vai aprender:</h3>
              <ul className="list-disc pl-5 space-y-2">
                <li>A diferença matemática e visual entre gráficos vetoriais e bitmaps.</li>
                <li>Como o som é digitalizado e a diferença entre áudio gravado e MIDI.</li>
                <li>Os princípios da animação e a estrutura de um arquivo de vídeo.</li>
              </ul>
              <div className="mt-8 p-4 bg-yellow-50 dark:bg-yellow-900/20 border-l-4 border-yellow-400 text-yellow-800 dark:text-yellow-200 text-sm">
                <strong>Nota do Desenvolvedor:</strong> Este é um protótipo funcional. Nas seções a seguir, você encontrará espaços reservados para inserir suas próprias produções de mídia autoral.
              </div>
            </div>
          </div>
        );

      case 'image':
        return (
          <div className="space-y-8 animate-fade-in">
            <h2 className="text-3xl font-bold text-slate-800 dark:text-white border-b border-slate-200 dark:border-slate-700 pb-4 transition-colors">Imagem Matricial vs. Vetorial</h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              {/* Coluna Matricial */}
              <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 transition-all">
                <h3 className="text-xl font-bold text-blue-600 dark:text-blue-400 mb-3">Imagem Matricial (Bitmap)</h3>
                <p className="text-slate-600 dark:text-slate-300 mb-4 text-sm leading-relaxed">
                  Composta por uma grade de pixels. A qualidade depende da resolução (DPI/PPI). Se ampliada, perde definição (fica "pixelada"). Ideal para fotos e pinturas digitais complexas. Formatos comuns: JPG, PNG, GIF.
                </p>
                <div className="mt-4">
                  <img src="/assets/malenacia.png" alt="Imagem Matricial - Melancia" className="w-full h-auto rounded-lg shadow-md" />
                </div>
              </div>

              {/* Coluna Vetorial */}
              <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 transition-all">
                <h3 className="text-xl font-bold text-purple-600 dark:text-purple-400 mb-3">Imagem Vetorial</h3>
                <p className="text-slate-600 dark:text-slate-300 mb-4 text-sm leading-relaxed">
                  Composta por equações matemáticas (pontos, linhas, curvas). É infinitamente escalável sem perda de qualidade. Ideal para logotipos, ícones e ilustrações técnicas. Formatos comuns: SVG, AI, EPS.
                </p>
                <div className="mt-4 flex items-center justify-center bg-slate-50 dark:bg-slate-900/30 p-8 rounded-lg">
                  <img src="/assets/Icon.svg" alt="Imagem Vetorial - Ícone SVG" className="w-64 h-auto" />
                </div>
              </div>
            </div>
          </div>
        );

      case 'audio':
        return (
          <div className="space-y-8 animate-fade-in">
            <h2 className="text-3xl font-bold text-slate-800 dark:text-white border-b border-slate-200 dark:border-slate-700 pb-4 transition-colors">Áudio Digital e Música</h2>

            <div className="bg-white dark:bg-slate-800 p-8 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 transition-all">
              <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-4">Áudio Waveform (Voz/Efeitos)</h3>
              <p className="text-slate-600 dark:text-slate-300 mb-6">
                O áudio digital "waveform" é uma representação amostrada da onda sonora analógica. A qualidade depende da taxa de amostragem (Sample Rate) e da profundidade de bits (Bit Depth). É como uma "foto" do som.
              </p>
              
              <div className="mt-4">
                <audio controls className="w-full">
                  <source src="/assets/gravaçao_take_3 .mp3" type="audio/mpeg" />
                  Seu navegador não suporta o elemento de áudio.
                </audio>
              </div>
            </div>

            <div className="bg-slate-800 dark:bg-slate-900 text-white p-8 rounded-xl shadow-md border border-slate-700 dark:border-slate-800 transition-all">
              <h3 className="text-2xl font-bold text-yellow-400 mb-4">MIDI (Musical Instrument Digital Interface)</h3>
              <p className="text-slate-300 mb-6">
                MIDI não é som, é <strong>instrução</strong>. Ele diz ao computador: "Toque a nota Dó, com força 80, por 2 segundos". Por isso, arquivos MIDI são minúsculos e podem ter os instrumentos alterados facilmente.
              </p>
              
              <div className="mt-4">
                <iframe 
                  src="https://www.beepbox.co/#9n31s0k0l00e02t2Ua7g0fj07r1i0o432T5v1ud3f10m8q011d23HVxh90000000000h0E0T1v1uc0f10l7q011d23A4F3B5Q0506Pd474E361963279T7v1u38f20o5134q011d0aHt7760Md9xb9pb9h1IcE0T4v1uf0f0q011z6666ji8k8k3jSBKSJJAArriiiiii07JCABrzrrrrrrr00YrkqHrsrrrrjr005zrAqzrjzrrqr1jRjrqGGrrzsrsA099ijrABJJJIAzrrtirqrqjqixzsrAjrqjiqaqqysttAJqjikikrizrHtBJJAzArzrIsRCITKSS099ijrAJS____Qg99habbCAYrDzh00E0b4h400000000h4g000000014h000000004h400000000p1nIQuBaJ8U-OOZd7-pt800000"
                  className="w-full h-64 rounded-lg border border-slate-600"
                  title="BeepBox MIDI Player"
                  allowFullScreen
                />
                <p className="text-xs text-slate-400 mt-2">Player interativo BeepBox - Clique em "Play" para ouvir a composição MIDI.</p>
              </div>
            </div>
          </div>
        );

      case 'animation':
        return (
          <div className="space-y-8 animate-fade-in">
            <h2 className="text-3xl font-bold text-slate-800 dark:text-white border-b border-slate-200 dark:border-slate-700 pb-4 transition-colors">Animação e Movimento</h2>
            
            <div className="bg-white dark:bg-slate-800 p-8 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 transition-all">
              <h3 className="text-xl font-bold text-red-600 dark:text-red-400 mb-3">Vídeo Digital</h3>
              <p className="text-slate-600 dark:text-slate-300 mb-6">
                O vídeo é uma sequência de imagens (frames) exibidas em alta velocidade (ex: 24, 30 ou 60 FPS) sincronizadas com áudio.
              </p>
              <div className="mt-4">
                <video controls className="w-1/4 mx-auto rounded-lg shadow-md">
                  <source src="/assets/ze.mp4" type="video/mp4" />
                  Seu navegador não suporta o elemento de vídeo.
                </video>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-800 p-8 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 transition-all">
              <h3 className="text-xl font-bold text-orange-600 dark:text-orange-400 mb-3">Animação (Frame a Frame / Tweening)</h3>
              <p className="text-slate-600 dark:text-slate-300 mb-6">
                A animação cria a ilusão de vida através da mudança sequencial. Pode ser feita desenhando quadro a quadro ou usando interpolação (tweening) onde o computador calcula os quadros intermediários.
              </p>
              <div className="mt-4">
                <video controls className="w-1/4 mx-auto rounded-lg shadow-md">
                  <source src="/assets/cogumelo_verde.mp4" type="video/mp4" />
                  Seu navegador não suporta o elemento de vídeo.
                </video>
              </div>
            </div>
          </div>
        );

      case 'quiz':
        return (
          <div className="animate-fade-in">
             <Quiz />
          </div>
        );

      default:
        return <div>Seção não encontrada</div>;
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      
      {/* 
        ================================================================================
        ELEMENTO DE ÁUDIO DE FUNDO
        ================================================================================
        Instrução: Substitua o 'src' abaixo pelo caminho do seu arquivo de áudio autoral.
        O atributo 'muted' inicial é necessário para que o navegador não bloqueie o autoplay.
        O usuário deve clicar no botão de som para ouvir.
      */}
      <audio ref={audioRef} autoPlay loop muted>
        <source src="/assets/BeepBox-Song.mp3" type="audio/mpeg" />
      </audio>

      {/* Mobile Menu Button */}
      <button 
        className="md:hidden fixed top-4 right-4 z-50 p-2 bg-blue-600 text-white rounded-lg shadow-lg hover:bg-blue-700 transition-colors"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
      >
        {mobileMenuOpen ? <X /> : <Menu />}
      </button>

      {/* Sidebar Navigation */}
      <aside className={`
        fixed inset-y-0 left-0 z-40 w-64 bg-slate-900 text-slate-100 transform transition-transform duration-300 ease-in-out flex flex-col
        ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
        md:relative md:translate-x-0 md:shadow-xl
      `}>
        <div className="p-6 border-b border-slate-800">
          <h1 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
            <MonitorPlay className="text-blue-400" /> EduMedia
          </h1>
          <p className="text-xs text-slate-400 mt-1">Protótipo Educacional</p>
        </div>
        
        <nav className="p-4 space-y-2 flex-1">
          {SECTIONS.map((section) => {
            const Icon = section.icon;
            const isActive = activeSection === section.id;
            
            return (
              <button
                key={section.id}
                onClick={() => {
                  setActiveSection(section.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 text-sm font-medium
                  ${isActive 
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-900/20' 
                    : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                  }
                `}
              >
                <Icon size={20} />
                {section.title}
              </button>
            );
          })}
        </nav>

        {/* Sidebar Footer Controls */}
        <div className="px-4 pb-4 space-y-2">
          {/* Mute/Unmute Button */}
          <button
            onClick={toggleAudio}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all text-sm font-medium border
              ${!isMuted 
                ? 'bg-green-600/20 text-green-400 border-green-900/50 hover:bg-green-600/30' 
                : 'bg-slate-800 text-slate-400 border-slate-700 hover:bg-slate-700 hover:text-white'
              }
            `}
            title={isMuted ? "Ativar Música de Fundo" : "Silenciar Música"}
          >
             {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
             {isMuted ? 'Música Off' : 'Música On'}
          </button>

          {/* Dark Mode Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-all text-sm font-medium border border-slate-700"
          >
            {darkMode ? <Sun size={20} className="text-yellow-400" /> : <Moon size={20} className="text-slate-400" />}
            {darkMode ? 'Modo Claro' : 'Modo Escuro'}
          </button>
        </div>

        <div className="p-6 border-t border-slate-800">
          <div className="text-xs text-slate-500 text-center space-y-1">
            <p>Felipe Galvão</p>
            <p>José Carlos</p>
            <p>Yuri Gabriel</p>
            <p>Marcio</p>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto h-full p-4 md:p-8 lg:p-12 relative scroll-smooth">
        <div className="max-w-5xl mx-auto pb-20">
          {renderContent()}
        </div>
      </main>
    </div>
  );
}