import React from 'react';

const suggestions = [
  'Predict customer churn',
  'Forecast sales',
  'Score leads',
];

interface SuggestionChipsProps {
  onSendMessage: (text: string) => void;
}

const SuggestionChips: React.FC<SuggestionChipsProps> = ({ onSendMessage }) => {
  
  const handleSendSuggestion = (text: string) => {
    const fullPrompts: { [key: string]: string } = {
        'Predict customer churn': 'Churn Prediction: Predict which customers are likely to cancel a service.',
        'Forecast sales': 'Forecast future sales based on historical data.',
        'Score leads': 'Identify which leads are most likely to convert.',
    };
    onSendMessage(fullPrompts[text] || text);
  }

  return (
    <div className="px-4 pb-2 animate-fade-in">
      <div className="flex flex-wrap gap-2">
        {suggestions.map((suggestion, index) => (
          <button
            key={index}
            onClick={() => handleSendSuggestion(suggestion)}
            className="px-4 py-2 bg-slate-800 border border-slate-700 text-sm text-slate-300 rounded-full hover:bg-slate-700 hover:border-emerald-500 hover:text-white transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            {suggestion}
          </button>
        ))}
      </div>
    </div>
  );
};

export default SuggestionChips;