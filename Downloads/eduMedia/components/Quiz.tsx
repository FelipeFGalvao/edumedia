import React, { useState, useEffect } from 'react';
import { questionBank } from '../data';
import { Question } from '../types';
import { CheckCircle, XCircle, RefreshCw, Trophy } from 'lucide-react';

export const Quiz: React.FC = () => {
  const [currentQuestions, setCurrentQuestions] = useState<Question[]>([]);
  const [userAnswers, setUserAnswers] = useState<number[]>([]); // Array of selected indices
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  // Initialize Quiz: Select 5 random questions
  const initQuiz = () => {
    const shuffled = [...questionBank].sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, 5);
    setCurrentQuestions(selected);
    setUserAnswers(new Array(5).fill(-1)); // -1 means no answer selected
    setSubmitted(false);
    setScore(0);
  };

  useEffect(() => {
    initQuiz();
  }, []);

  const handleOptionSelect = (questionIndex: number, optionIndex: number) => {
    if (submitted) return;
    const newAnswers = [...userAnswers];
    newAnswers[questionIndex] = optionIndex;
    setUserAnswers(newAnswers);
  };

  const handleSubmit = () => {
    // Check if all answered
    if (userAnswers.includes(-1)) {
      alert("Por favor, responda todas as perguntas antes de finalizar.");
      return;
    }

    let correctCount = 0;
    currentQuestions.forEach((q, idx) => {
      if (q.correct === userAnswers[idx]) {
        correctCount++;
      }
    });
    
    setScore(correctCount);
    setSubmitted(true);
  };

  if (currentQuestions.length === 0) return <div>Carregando quiz...</div>;

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 max-w-3xl mx-auto transition-all">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white flex items-center justify-center gap-2 transition-colors">
          <Trophy className="text-yellow-500" /> Quiz Final
        </h2>
        <p className="text-slate-500 dark:text-slate-400">Teste seus conhecimentos. 5 Perguntas sorteadas aleatoriamente.</p>
      </div>

      <div className="space-y-8">
        {currentQuestions.map((q, qIdx) => (
          <div key={q.id} className="border-b border-slate-100 dark:border-slate-700 pb-6 last:border-0 transition-colors">
            <h3 className="font-semibold text-lg text-slate-800 dark:text-slate-200 mb-4 transition-colors">
              {qIdx + 1}. {q.text}
            </h3>
            <div className="space-y-2">
              {q.options.map((opt, oIdx) => {
                let optionClass = "w-full text-left p-3 rounded-lg border transition-all flex justify-between items-center ";
                
                if (submitted) {
                  if (oIdx === q.correct) {
                    optionClass += "bg-green-50 dark:bg-green-900/30 border-green-500 text-green-700 dark:text-green-300 font-medium";
                  } else if (userAnswers[qIdx] === oIdx && oIdx !== q.correct) {
                    optionClass += "bg-red-50 dark:bg-red-900/30 border-red-500 text-red-700 dark:text-red-300";
                  } else {
                    optionClass += "bg-slate-50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-700 text-slate-400 dark:text-slate-500 opacity-60";
                  }
                } else {
                  if (userAnswers[qIdx] === oIdx) {
                    optionClass += "bg-blue-50 dark:bg-blue-900/30 border-blue-500 text-blue-700 dark:text-blue-300";
                  } else {
                    optionClass += "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 hover:border-slate-300 dark:hover:border-slate-600";
                  }
                }

                return (
                  <button
                    key={oIdx}
                    onClick={() => handleOptionSelect(qIdx, oIdx)}
                    className={optionClass}
                    disabled={submitted}
                  >
                    <span>{opt}</span>
                    {submitted && oIdx === q.correct && <CheckCircle size={20} className="text-green-600 dark:text-green-400" />}
                    {submitted && userAnswers[qIdx] === oIdx && oIdx !== q.correct && <XCircle size={20} className="text-red-600 dark:text-red-400" />}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-700">
        {!submitted ? (
          <button
            onClick={handleSubmit}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-colors shadow-lg shadow-blue-200 dark:shadow-none"
          >
            Finalizar Quiz
          </button>
        ) : (
          <div className="text-center animate-fade-in">
            <div className="mb-4">
              <span className="text-4xl font-bold text-slate-800 dark:text-white transition-colors">{score} / 5</span>
              <p className="text-lg text-slate-600 dark:text-slate-300">
                Você acertou <strong className={score >= 3 ? "text-green-600 dark:text-green-400" : "text-orange-500 dark:text-orange-400"}>{Math.round((score / 5) * 100)}%</strong>
              </p>
            </div>
            <button
              onClick={initQuiz}
              className="inline-flex items-center gap-2 bg-slate-800 dark:bg-slate-700 hover:bg-slate-900 dark:hover:bg-slate-600 text-white font-medium py-2 px-6 rounded-full transition-colors"
            >
              <RefreshCw size={18} /> Tentar Novamente
            </button>
          </div>
        )}
      </div>
    </div>
  );
};