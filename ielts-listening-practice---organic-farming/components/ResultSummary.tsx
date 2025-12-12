import React from 'react';
import { ScoreData } from '../types';
import { RotateCcw, Trophy, Award, Calculator } from 'lucide-react';

interface ResultSummaryProps {
  scoreData: ScoreData;
  onRetry: () => void;
}

const ResultSummary: React.FC<ResultSummaryProps> = ({ scoreData, onRetry }) => {
  const { correctCount, totalQuestions, rawScoreOutOf40, bandScore } = scoreData;

  const percentage = Math.round((correctCount / totalQuestions) * 100);
  
  // Color coding based on band score
  const getBandColor = (band: number) => {
    if (band >= 8) return 'text-emerald-600 bg-emerald-50 border-emerald-200';
    if (band >= 6) return 'text-indigo-600 bg-indigo-50 border-indigo-200';
    if (band >= 4) return 'text-amber-600 bg-amber-50 border-amber-200';
    return 'text-red-600 bg-red-50 border-red-200';
  };

  const bandColorClass = getBandColor(bandScore);

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden mb-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white p-6 text-center">
        <h2 className="text-3xl font-bold mb-2">Test Results</h2>
        <p className="opacity-80">Here is your performance summary</p>
      </div>

      <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Correct Answers */}
        <div className="flex flex-col items-center justify-center p-6 bg-slate-50 rounded-xl border border-slate-100">
          <Trophy className="w-8 h-8 text-yellow-500 mb-2" />
          <span className="text-gray-500 font-medium text-sm uppercase tracking-wider">Correct Answers</span>
          <span className="text-4xl font-bold text-slate-800 mt-2">{correctCount} <span className="text-lg text-gray-400">/ {totalQuestions}</span></span>
          <span className="text-xs text-gray-500 mt-1">{percentage}% Accuracy</span>
        </div>

        {/* Calculated Raw Score */}
        <div className="flex flex-col items-center justify-center p-6 bg-slate-50 rounded-xl border border-slate-100">
          <Calculator className="w-8 h-8 text-blue-500 mb-2" />
          <span className="text-gray-500 font-medium text-sm uppercase tracking-wider">Raw Score (Result)</span>
          <span className="text-4xl font-bold text-slate-800 mt-2">{Math.round(rawScoreOutOf40)} <span className="text-lg text-gray-400">/ 40</span></span>
          <span className="text-xs text-gray-500 mt-1">Formula: 40 * ({correctCount}/{totalQuestions})</span>
        </div>

        {/* Band Score */}
        <div className={`flex flex-col items-center justify-center p-6 rounded-xl border ${bandColorClass}`}>
          <Award className="w-8 h-8 mb-2" />
          <span className="font-medium text-sm uppercase tracking-wider opacity-80">IELTS Band</span>
          <span className="text-5xl font-bold mt-2">{bandScore}</span>
          <span className="text-xs opacity-70 mt-1">Estimated Level</span>
        </div>
      </div>

      <div className="bg-gray-50 p-6 flex justify-center border-t border-gray-100">
        <button
          onClick={onRetry}
          className="flex items-center gap-2 bg-slate-800 text-white px-6 py-3 rounded-lg hover:bg-slate-700 transition-all transform hover:scale-105 shadow-md font-medium"
        >
          <RotateCcw className="w-5 h-5" />
          Try Again
        </button>
      </div>
    </div>
  );
};

export default ResultSummary;
