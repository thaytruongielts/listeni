import React from 'react';
import { AnswersState } from '../types';
import { CORRECT_ANSWERS } from '../constants';
import StatusIcon from './StatusIcon';

interface NoteCompletionProps {
  answers: AnswersState;
  isSubmitted: boolean;
  onAnswerChange: (id: string, value: string) => void;
}

const NoteCompletion: React.FC<NoteCompletionProps> = ({ answers, isSubmitted, onAnswerChange }) => {
  
  const checkCorrect = (id: string) => {
    if (!isSubmitted) return undefined;
    const userVal = (answers[id] || '').trim().toLowerCase();
    const correctVal = CORRECT_ANSWERS[id].toLowerCase();
    return userVal === correctVal;
  };

  const renderInput = (id: string) => {
    const isCorrect = checkCorrect(id);
    const borderColor = !isSubmitted 
      ? 'border-gray-300 focus:border-indigo-500' 
      : isCorrect 
        ? 'border-green-500 bg-green-50 text-green-700' 
        : 'border-red-500 bg-red-50 text-red-700';

    return (
      <span className="inline-flex items-center mx-1 align-middle">
        <span className="font-bold text-xs text-gray-500 mr-1 absolute -mt-8 ml-1">{id}</span>
        <input
          type="text"
          value={answers[id] || ''}
          onChange={(e) => onAnswerChange(id, e.target.value)}
          disabled={isSubmitted}
          className={`w-32 sm:w-40 border-b-2 ${borderColor} bg-transparent outline-none px-1 py-0.5 text-center transition-colors font-medium`}
          placeholder="..."
          autoComplete="off"
        />
        <StatusIcon visible={isSubmitted} isCorrect={isCorrect} />
      </span>
    );
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 mb-6">
      <div className="mb-4 border-b pb-4">
        <h3 className="text-xl font-bold text-gray-800">Questions 1-7</h3>
        <p className="text-gray-600 italic">Complete the notes below. Write <span className="font-bold">ONE WORD AND/OR A NUMBER</span> for each answer.</p>
      </div>

      <div className="bg-amber-50 p-6 rounded-lg border border-amber-100 font-serif leading-loose text-lg text-gray-800">
        <h4 className="text-2xl font-bold text-center text-amber-900 mb-6 uppercase tracking-wide">Organic Farming</h4>
        
        <div className="mb-4">
          <h5 className="font-bold text-amber-800 underline mb-2">Advantages</h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              Organic farming is {renderInput("1")}
            </li>
            <li>
              It can boost the {renderInput("2")} of organic food products
            </li>
            <li>
              It can save necessary {renderInput("3")} for producing pesticides and fertilisers
            </li>
          </ul>
        </div>

        <div className="mt-6">
          <h5 className="font-bold text-amber-800 underline mb-2">Comparison with traditional Farming</h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              {renderInput("4")} Which double in number may attack organic vegetables.
            </li>
            <li>
              Production of organic vegetables such as tomatoes and {renderInput("5")} is 40% lower.
            </li>
            <li>
              Winter weed production is {renderInput("6")} lower than it used to be.
            </li>
            <li>
              Production of organic products for animals including organic {renderInput("7")} keeps the same.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default NoteCompletion;
