import React from 'react';
import { AnswersState } from '../types';
import { CORRECT_ANSWERS } from '../constants';
import { Check, X } from 'lucide-react';

interface MultipleChoiceProps {
  answers: AnswersState;
  isSubmitted: boolean;
  onAnswerChange: (id: string, value: string) => void;
}

const MultipleChoice: React.FC<MultipleChoiceProps> = ({ answers, isSubmitted, onAnswerChange }) => {
  const questions = [
    {
      id: "8",
      text: "What happened to organic farming in India?",
      options: [
        { label: "A", text: "Yields increased" },
        { label: "B", text: "Farmers were reluctant to accept it" },
        { label: "C", text: "Farmers could apply it successfully by following instructions" }
      ]
    },
    {
      id: "9",
      text: "Conclusion in international organic farming review focuses on",
      options: [
        { label: "A", text: "whether people are interested in organic farming" },
        { label: "B", text: "comparing different methods of organic farming in different countries" },
        { label: "C", text: "whether organic farming is beneficial to wildlife" }
      ]
    },
    {
      id: "10",
      text: "According to speaker, what is the main advantages of organic farming?",
      options: [
        { label: "A", text: "it depends on consumers" },
        { label: "B", text: "it can produce food of more nutritional value" },
        { label: "C", text: "it can protect the environment" }
      ]
    }
  ];

  const getStatus = (qId: string) => {
    if (!isSubmitted) return 'neutral';
    const userVal = answers[qId];
    const correctVal = CORRECT_ANSWERS[qId];
    return userVal === correctVal ? 'correct' : 'incorrect';
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
      <div className="mb-6 border-b pb-4">
        <h3 className="text-xl font-bold text-gray-800">Questions 8-10</h3>
        <p className="text-gray-600 italic">Choose the correct letter, <span className="font-bold">A, B or C</span>.</p>
      </div>

      <div className="space-y-8">
        {questions.map((q) => {
          const status = getStatus(q.id);
          return (
            <div key={q.id} className={`p-4 rounded-lg transition-colors ${isSubmitted && status === 'correct' ? 'bg-green-50 border border-green-100' : isSubmitted && status === 'incorrect' ? 'bg-red-50 border border-red-100' : ''}`}>
              <div className="flex items-start justify-between mb-3">
                <h4 className="font-semibold text-lg text-gray-800 flex gap-2">
                  <span className="text-indigo-600">{q.id}.</span> {q.text}
                </h4>
                {isSubmitted && status === 'correct' && <Check className="text-green-600 w-6 h-6 flex-shrink-0" />}
                {isSubmitted && status === 'incorrect' && <X className="text-red-600 w-6 h-6 flex-shrink-0" />}
              </div>

              <div className="space-y-3 pl-6">
                {q.options.map((opt) => (
                  <label 
                    key={opt.label} 
                    className={`flex items-start gap-3 cursor-pointer p-2 rounded-md hover:bg-gray-100 transition-colors ${answers[q.id] === opt.label ? 'bg-indigo-50 ring-1 ring-indigo-200' : ''} ${isSubmitted ? 'pointer-events-none' : ''}`}
                  >
                    <input
                      type="radio"
                      name={`question-${q.id}`}
                      value={opt.label}
                      checked={answers[q.id] === opt.label}
                      onChange={() => onAnswerChange(q.id, opt.label)}
                      disabled={isSubmitted}
                      className="mt-1 w-4 h-4 text-indigo-600 border-gray-300 focus:ring-indigo-500"
                    />
                    <span className="text-gray-700">
                      <span className="font-bold mr-2">{opt.label}</span>
                      {opt.text}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MultipleChoice;
