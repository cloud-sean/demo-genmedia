
import React from 'react';
import { SpinnerIcon } from './icons/SpinnerIcon';

interface GeneratedImageDisplayProps {
  isLoading: boolean;
  error: string | null;
  generatedImage: string | null;
}

export const GeneratedImageDisplay: React.FC<GeneratedImageDisplayProps> = ({ isLoading, error, generatedImage }) => {
  return (
    <div className="w-full h-full flex items-center justify-center bg-base-100 rounded-lg min-h-[400px] animate-fade-in">
      {isLoading && (
        <div className="text-center text-text-secondary">
          <SpinnerIcon className="w-12 h-12 mx-auto animate-spin" />
          <p className="mt-4 text-lg font-semibold">Gemini is creating...</p>
          <p className="text-sm mt-1">This may take a moment.</p>
        </div>
      )}
      {error && (
        <div className="text-center text-red-400 p-4 border border-red-400/50 bg-red-400/10 rounded-lg">
          <h3 className="font-bold text-lg">Generation Failed</h3>
          <p className="text-sm mt-1">{error}</p>
        </div>
      )}
      {!isLoading && !error && generatedImage && (
        <img
          src={`data:image/png;base64,${generatedImage}`}
          alt="Generated transformation"
          className="object-contain max-w-full max-h-full rounded-lg shadow-2xl animate-fade-in"
        />
      )}
      {!isLoading && !error && !generatedImage && (
        <div className="text-center text-text-secondary/70 p-8">
          <p className="text-lg">Your transformed image will appear here.</p>
        </div>
      )}
    </div>
  );
};
