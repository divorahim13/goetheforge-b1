'use client';

import { useState, useEffect } from 'react';
import { Theme } from '@/data/types';
import { cn } from '@/lib/utils';
import { CheckCircleIcon, XCircleIcon, RefreshIcon } from '../ui/icons';

interface QuizModeProps {
  theme: Theme;
}

interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: string;
  type: 'vorteil-nachteil' | 'match-translation' | 'connector-fill';
}

export function QuizMode({ theme }: QuizModeProps) {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  useEffect(() => {
    generateQuiz();
  }, [theme]);

  const generateQuiz = () => {
    const list: Question[] = [];
    
    // 1. Generate classification questions for theme arguments
    theme.arguments.forEach((arg, index) => {
      list.push({
        id: index,
        question: `Ist das ein Vorteil (pro) oder Nachteil (contra) für "${theme.titleDe}"?\n\n"${arg.de}"`,
        options: ['Vorteil (Pro)', 'Nachteil (Contra)'],
        correctAnswer: arg.type === 'pro' ? 'Vorteil (Pro)' : 'Nachteil (Contra)',
        type: 'vorteil-nachteil',
      });
    });

    // 2. Generate translation matching questions
    theme.arguments.slice(0, 3).forEach((arg, index) => {
      if (arg.id) {
        const decoyAnswers = theme.arguments
          .filter((_, i) => i !== index)
          .map((a) => a.id)
          .filter(Boolean)
          .slice(0, 2);

        list.push({
          id: 100 + index,
          question: `Was ist die indonesische Übersetzung von:\n\n"${arg.de}"`,
          options: [arg.id, ...decoyAnswers].sort(() => Math.random() - 0.5),
          correctAnswer: arg.id,
          type: 'match-translation',
        });
      }
    });

    setQuestions(list.sort(() => Math.random() - 0.5).slice(0, 5));
    setCurrentIdx(0);
    setSelectedAnswer(null);
    setIsAnswered(false);
    setScore(0);
    setQuizFinished(false);
  };

  const handleAnswerSelect = (opt: string) => {
    if (isAnswered) return;
    setSelectedAnswer(opt);
  };

  const handleSubmit = () => {
    if (!selectedAnswer) return;
    setIsAnswered(true);
    if (selectedAnswer === questions[currentIdx].correctAnswer) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx((i) => i + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
    } else {
      setQuizFinished(true);
    }
  };

  if (questions.length === 0) {
    return (
      <div className="p-6 bg-surface border border-border rounded-xl text-center">
        <p className="text-muted">Keine Quizfragen für dieses Thema verfügbar.</p>
      </div>
    );
  }

  const currentQuestion = questions[currentIdx];

  return (
    <div className="p-6 bg-surface border border-border rounded-2xl shadow-sm max-w-xl mx-auto w-full">
      {!quizFinished ? (
        <div className="flex flex-col h-full justify-between">
          <div>
            <div className="flex justify-between items-center text-xs text-muted mb-4 border-b border-border/10 pb-3">
              <span className="font-semibold text-primary">Frage {currentIdx + 1} von {questions.length}</span>
              <span>Score: {score}</span>
            </div>

            <h4 className="text-base md:text-lg font-medium text-foreground whitespace-pre-line leading-relaxed mb-6">
              {currentQuestion.question}
            </h4>

            <div className="space-y-2.5">
              {currentQuestion.options.map((opt) => {
                const isSelected = selectedAnswer === opt;
                const isCorrect = opt === currentQuestion.correctAnswer;

                let btnStyle = 'border-border bg-surface hover:border-primary/40';
                if (isSelected && !isAnswered) btnStyle = 'border-primary bg-primary/5 text-primary';
                if (isAnswered) {
                  if (isCorrect) btnStyle = 'border-success bg-success/10 text-success font-semibold';
                  else if (isSelected) btnStyle = 'border-error bg-error/10 text-error';
                  else btnStyle = 'border-border opacity-50';
                }

                return (
                  <button
                    key={opt}
                    onClick={() => handleAnswerSelect(opt)}
                    disabled={isAnswered}
                    className={cn(
                      'w-full text-left p-4 rounded-xl border text-sm md:text-base leading-relaxed transition-all flex justify-between items-center',
                      btnStyle
                    )}
                  >
                    <span>{opt}</span>
                    {isAnswered && isCorrect && <CheckCircleIcon className="h-5 w-5 text-success" />}
                    {isAnswered && isSelected && !isCorrect && <XCircleIcon className="h-5 w-5 text-error" />}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 border-t border-border/10 pt-4 flex justify-end space-x-3">
            {!isAnswered ? (
              <button
                onClick={handleSubmit}
                disabled={!selectedAnswer}
                className="px-5 py-2.5 bg-primary hover:bg-primary-hover text-white text-sm font-semibold rounded-xl transition-all disabled:opacity-50"
              >
                Antworten
              </button>
            ) : (
              <button
                onClick={handleNext}
                className="px-5 py-2.5 bg-primary hover:bg-primary-hover text-white text-sm font-semibold rounded-xl transition-all"
              >
                {currentIdx < questions.length - 1 ? 'Nächste Frage' : 'Ergebnisse sehen'}
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="text-center py-6 flex flex-col items-center">
          <div className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-4 border border-primary/20">
            <CheckCircleIcon className="h-10 w-10" />
          </div>
          <h3 className="text-lg md:text-xl font-bold text-foreground mb-1">
            Quiz beendet!
          </h3>
          <p className="text-muted text-sm md:text-base mb-6">
            Du hast {score} von {questions.length} Fragen richtig beantwortet.
          </p>
          <button
            onClick={generateQuiz}
            className="flex items-center space-x-2 px-5 py-2.5 bg-primary hover:bg-primary-hover text-white text-sm font-semibold rounded-xl transition-all shadow-sm"
          >
            <RefreshIcon className="h-4 w-4" />
            <span>Erneut spielen</span>
          </button>
        </div>
      )}
    </div>
  );
}
