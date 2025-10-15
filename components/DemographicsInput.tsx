
import React from 'react';

interface DemographicsInputProps {
  value: string;
  onChange: (value: string) => void;
}

export const DemographicsInput: React.FC<DemographicsInputProps> = ({ value, onChange }) => {
  return (
    <textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="e.g., teenagers interested in retro video games, young professionals living in a minimalist style, families who love outdoor adventures..."
      rows={4}
      className="w-full p-3 bg-base-100 border-2 border-base-300 rounded-lg text-text-primary placeholder-text-secondary/50 focus:ring-2 focus:ring-brand-primary focus:border-brand-primary transition-colors"
    />
  );
};
