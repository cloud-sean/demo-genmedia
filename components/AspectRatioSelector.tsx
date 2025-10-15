import React from 'react';
import type { AspectRatio } from '../types';

interface AspectRatioSelectorProps {
  options: AspectRatio[];
  selected: AspectRatio;
  onSelect: (value: AspectRatio) => void;
}

export const AspectRatioSelector: React.FC<AspectRatioSelectorProps> = ({ options, selected, onSelect }) => {
  return (
    <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
      {options.map((option) => (
        <button
          key={option}
          onClick={() => onSelect(option)}
          className={`px-3 py-2 text-sm font-semibold rounded-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-base-200 focus:ring-brand-primary
            ${selected === option ? 'bg-brand-primary text-white shadow-md' : 'bg-base-200 border border-base-300 text-text-secondary hover:bg-base-100 hover:border-brand-primary hover:text-text-primary'}`}
        >
          {option}
        </button>
      ))}
    </div>
  );
};