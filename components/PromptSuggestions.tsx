import React from 'react';
import { LightbulbIcon } from './IconComponents';

interface PromptSuggestionsProps {
  suggestions: string[];
  isLoading: boolean;
  onSelectSuggestion: (suggestion: string) => void;
}

const SuggestionSkeleton: React.FC = () => (
    <div className="space-y-2">
        {[...Array(3)].map((_, i) => (
             <div key={i} className="h-8 bg-slate-700 rounded-full animate-pulse"></div>
        ))}
    </div>
);

export const PromptSuggestions: React.FC<PromptSuggestionsProps> = ({
  suggestions,
  isLoading,
  onSelectSuggestion,
}) => {
  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
      <h3 className="text-lg font-semibold text-slate-200 mb-4 flex items-center">
        <LightbulbIcon className="w-5 h-5 mr-2 text-yellow-300" />
        Need inspiration?
      </h3>
      {isLoading ? (
        <SuggestionSkeleton />
      ) : (
        <div className="flex flex-wrap gap-2">
          {suggestions.map((suggestion, index) => (
            <button
              key={index}
              onClick={() => onSelectSuggestion(suggestion)}
              className="px-3 py-1.5 text-sm bg-slate-700 text-slate-300 rounded-full hover:bg-indigo-600 hover:text-white transition-colors duration-200"
            >
              {suggestion}
            </button>
          ))}
        </div>
      )}
       {!isLoading && suggestions.length === 0 && (
          <p className="text-sm text-slate-500">No suggestions available at the moment.</p>
      )}
    </div>
  );
};
