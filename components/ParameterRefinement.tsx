
import React from 'react';
import { ParameterSettings } from '../types';
import { CogIcon } from './Icons';

interface ParameterRefinementProps {
  settings: ParameterSettings;
  onSettingsChange: (newSettings: ParameterSettings) => void;
}

const ParameterRefinement: React.FC<ParameterRefinementProps> = ({ settings, onSettingsChange }) => {
  const handleToneChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onSettingsChange({ ...settings, tone: e.target.value });
  };

  const handleStyleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onSettingsChange({ ...settings, question_style: e.target.value });
  };

  return (
    <div className="p-6 bg-white rounded-xl shadow-md border border-gray-200">
      <div className="flex items-center gap-3 mb-4">
        <CogIcon className="w-6 h-6 text-eco-brown/80" />
        <h2 className="text-lg font-semibold text-eco-brown">AI Conversation Style</h2>
      </div>
      <div className="space-y-4">
        <div>
          <label htmlFor="tone" className="block text-sm font-medium text-eco-brown/90 mb-1">
            Tone
          </label>
          <select
            id="tone"
            value={settings.tone}
            onChange={handleToneChange}
            className="w-full p-2 text-sm bg-gray-50 border border-gray-300 rounded-md focus:ring-eco-green focus:border-eco-green"
          >
            <option>Friendly and encouraging</option>
            <option>Direct and to the point</option>
            <option>Formal and professional</option>
            <option>Inquisitive and detailed</option>
          </select>
        </div>
        <div>
          <label htmlFor="question_style" className="block text-sm font-medium text-eco-brown/90 mb-1">
            Question Style
          </label>
          <select
            id="question_style"
            value={settings.question_style}
            onChange={handleStyleChange}
            className="w-full p-2 text-sm bg-gray-50 border border-gray-300 rounded-md focus:ring-eco-green focus:border-eco-green"
          >
            <option>Open-ended</option>
            <option>Multiple choice style</option>
            <option>Direct data request</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default ParameterRefinement;
