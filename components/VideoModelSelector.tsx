
import React from 'react';
import type { VideoModel } from '../types';

interface VideoModelSelectorProps {
  options: VideoModel[];
  selected: VideoModel;
  onSelect: (value: VideoModel) => void;
}

export const VideoModelSelector: React.FC<VideoModelSelectorProps> = ({ options, selected, onSelect }) => {
  const getDisplayName = (model: VideoModel) => {
    return model.includes('fast') ? 'Fast' : 'High Quality';
  };
  
  return (
    <div className="flex items-center gap-2 sm:gap-4">
      <div className="flex rounded-lg border border-base-300 p-1 bg-base-100">
        {options.map((option) => (
          <button
            key={option}
            onClick={() => onSelect(option)}
            className={`px-3 py-1 text-sm font-semibold rounded-md transition-colors duration-200 focus:outline-none 
              ${selected === option 
                ? 'bg-brand-secondary text-white shadow' 
                : 'bg-transparent text-text-secondary hover:bg-base-200'}`}
          >
            {getDisplayName(option)}
          </button>
        ))}
      </div>
    </div>
  );
};
