import React from 'react';
import { MediaType } from '../types';
import { Image, Music, Video, FileQuestion, PlayCircle } from 'lucide-react';

interface MediaPlaceholderProps {
  type: MediaType;
  label: string;
  instructions: string;
  commentId: string;
}

export const MediaPlaceholder: React.FC<MediaPlaceholderProps> = ({ type, label, instructions, commentId }) => {
  
  const getIcon = () => {
    switch (type) {
      case MediaType.IMAGE: return <Image size={48} className="text-gray-400 dark:text-gray-500 mb-2" />;
      case MediaType.AUDIO: return <Music size={48} className="text-gray-400 dark:text-gray-500 mb-2" />;
      case MediaType.VIDEO: return <Video size={48} className="text-gray-400 dark:text-gray-500 mb-2" />;
      case MediaType.GENERIC: return <PlayCircle size={48} className="text-gray-400 dark:text-gray-500 mb-2" />;
      default: return <FileQuestion size={48} className="text-gray-400 dark:text-gray-500 mb-2" />;
    }
  };

  return (
    <div className="my-8">
      <h3 className="text-lg font-semibold text-slate-700 dark:text-slate-200 mb-2 flex items-center gap-2 transition-colors">
        {getIcon()} {label}
      </h3>
      
      {/* 
        AQUI ESTÁ A ÁREA RESERVADA. 
        O usuário deve substituir o conteúdo dentro deste <div> pelo seu arquivo real.
        Fizemos uma simulação visual (placeholder) abaixo.
      */}
      <div className="w-full bg-slate-100 dark:bg-slate-900/50 border-4 border-dashed border-slate-300 dark:border-slate-700 rounded-lg p-8 flex flex-col items-center justify-center text-center transition-all hover:bg-slate-50 dark:hover:bg-slate-800 hover:border-slate-400 dark:hover:border-slate-600 group">
        
        <div className="max-w-md">
          <p className="font-bold text-slate-500 dark:text-slate-400 mb-1 transition-colors">ESPAÇO RESERVADO: {label}</p>
          <p className="text-sm text-slate-400 dark:text-slate-500 mb-4 transition-colors">{instructions}</p>
          
          <div className="bg-white dark:bg-slate-950 p-4 rounded border border-slate-200 dark:border-slate-800 shadow-sm text-left text-xs font-mono text-blue-600 dark:text-blue-400 overflow-x-auto transition-colors">
             {/* Conditional rendering based on media type to show example code snippet */}
             {type === MediaType.IMAGE && (
               <code>
                 &lt;!-- AQUI: SUBSTITUA PELA SUA IMAGEM --&gt;<br/>
                 &lt;img src="./caminho/para/sua/{commentId}.jpg" alt="{label}" /&gt;
               </code>
             )}
             {type === MediaType.AUDIO && (
               <code>
                 &lt;!-- AQUI: SUBSTITUA PELO SEU ÁUDIO --&gt;<br/>
                 &lt;audio controls&gt;<br/>
                 &nbsp;&nbsp;&lt;source src="./caminho/para/seu/{commentId}.mp3" type="audio/mpeg" /&gt;<br/>
                 &lt;/audio&gt;
               </code>
             )}
             {type === MediaType.VIDEO && (
               <code>
                 &lt;!-- AQUI: SUBSTITUA PELO SEU VÍDEO --&gt;<br/>
                 &lt;video controls width="100%"&gt;<br/>
                 &nbsp;&nbsp;&lt;source src="./caminho/para/seu/{commentId}.mp4" type="video/mp4" /&gt;<br/>
                 &lt;/video&gt;
               </code>
             )}
             {type === MediaType.GENERIC && (
               <code>
                 &lt;!-- AQUI: INSIRA SUA ANIMAÇÃO (GIF/CANVAS/VÍDEO) --&gt;<br/>
                 &lt;img src="./caminho/para/{commentId}.gif" /&gt;
               </code>
             )}
          </div>
        </div>
      </div>
    </div>
  );
};