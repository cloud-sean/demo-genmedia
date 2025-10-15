
import React from 'react';
import { SpinnerIcon } from './icons/SpinnerIcon';

interface GenerateButtonProps {
  onClick: () => void;
  isLoading: boolean;
  disabled: boolean;
  children: React.ReactNode;
}

export const GenerateButton: React.FC<GenerateButtonProps> = ({ onClick, isLoading, disabled, children }) => {
  return (
    <button
      onClick={onClick}
      disabled={isLoading || disabled}
      className="w-full flex items-center justify-center px-6 py-4 text-lg font-bold text-white bg-gradient-to-r from-brand-primary to-brand-secondary rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-lg"
    >
      {isLoading ? (
        <>
          <SpinnerIcon />
          Generating...
        </>
      ) : (
        children
      )}
    </button>
  );
};
