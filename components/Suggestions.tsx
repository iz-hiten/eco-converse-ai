
import React from 'react';
import { LightbulbIcon } from './Icons';

interface SuggestionsProps {
  suggestions: string[];
}

const Suggestions: React.FC<SuggestionsProps> = ({ suggestions }) => {
  return (
    <div className="p-6 bg-white rounded-xl shadow-md border border-gray-200">
      <div className="flex items-center gap-3 mb-4">
        <LightbulbIcon className="w-6 h-6 text-yellow-500" />
        <h2 className="text-lg font-semibold text-eco-brown">Eco-Friendly Tips</h2>
      </div>
      {suggestions.length === 0 ? (
        <p className="text-sm text-gray-500 italic">As you answer questions, personalized suggestions will appear here.</p>
      ) : (
        <ul className="space-y-3">
          {suggestions.map((tip, index) => (
            <li key={index} className="flex items-start gap-3 p-3 bg-eco-green/5 rounded-lg">
              <span className="text-eco-green font-bold text-lg mt-[-2px]">›</span>
              <p className="text-sm text-eco-brown/90">{tip}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Suggestions;
