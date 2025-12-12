import React, { useState } from 'react';
import AudioPlayer from './components/AudioPlayer';
import NoteCompletion from './components/NoteCompletion';
import MultipleChoice from './components/MultipleChoice';
import ResultSummary from './components/ResultSummary';
import { AnswersState, ScoreData } from './types';
import { CORRECT_ANSWERS, TOTAL_QUESTIONS, getBandScore } from './constants';
import { CheckCircle2, BookOpen } from 'lucide-react';

const App: React.FC = () => {
  const [answers, setAnswers] = useState<AnswersState>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [scoreData, setScoreData] = useState<ScoreData | null>(null);

  const handleAnswerChange = (id: string, value: string) => {
    if (isSubmitted) return;
    setAnswers((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  const handleSubmit = () => {
    let correctCount = 0;

    Object.keys(CORRECT_ANSWERS).forEach((key) => {
      const userAnswer = (answers[key] || '').trim().toLowerCase();
      const correctAnswer = CORRECT_ANSWERS[key].toLowerCase();
      if (userAnswer === correctAnswer) {
        correctCount++;
      }
    });

    const rawScore = (correctCount / TOTAL_QUESTIONS) * 40;
    const band = getBandScore(rawScore);

    setScoreData({
      correctCount,
      totalQuestions: TOTAL_QUESTIONS,
      rawScoreOutOf40: rawScore,
      bandScore: band
    });

    setIsSubmitted(true);
    
    // Scroll to top to see results
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRetry = () => {
    setAnswers({});
    setIsSubmitted(false);
    setScoreData(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-100 py-8 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <header className="mb-8 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900 flex items-center gap-3 justify-center sm:justify-start">
              <BookOpen className="w-8 h-8 text-indigo-600" />
              IELTS Listening Practice
            </h1>
            <p className="mt-2 text-slate-600">Organic Farming • Section 3/4 Style Task</p>
          </div>
          {!isSubmitted && (
             <div className="mt-4 sm:mt-0 bg-white px-4 py-2 rounded-full shadow-sm text-sm font-medium text-slate-500 border border-slate-200">
               {Object.keys(answers).length} / {TOTAL_QUESTIONS} Answered
             </div>
          )}
        </header>

        {/* Results Section */}
        {isSubmitted && scoreData && (
          <ResultSummary scoreData={scoreData} onRetry={handleRetry} />
        )}

        {/* Audio Player - Sticky on Desktop if needed, but standard flow here */}
        <AudioPlayer />

        {/* Questions Section */}
        <div className="space-y-8">
          <NoteCompletion 
            answers={answers} 
            isSubmitted={isSubmitted} 
            onAnswerChange={handleAnswerChange} 
          />
          
          <MultipleChoice 
            answers={answers} 
            isSubmitted={isSubmitted} 
            onAnswerChange={handleAnswerChange} 
          />
        </div>

        {/* Submit Button */}
        {!isSubmitted && (
          <div className="mt-10 sticky bottom-6 z-10">
            <div className="absolute inset-0 bg-slate-100/80 blur-sm -m-6 rounded-t-xl" aria-hidden="true"></div>
            <button
              onClick={handleSubmit}
              className="relative w-full bg-indigo-600 text-white text-lg font-bold py-4 rounded-xl shadow-xl hover:bg-indigo-700 transition-all transform active:scale-[0.99] flex items-center justify-center gap-3 group"
            >
              Submit Answers
              <CheckCircle2 className="w-6 h-6 group-hover:scale-110 transition-transform" />
            </button>
          </div>
        )}

        <footer className="mt-12 text-center text-slate-400 text-sm pb-8">
          <p>Mock Test Data generated based on user request.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
