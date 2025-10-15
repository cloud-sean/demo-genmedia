
import React from 'react';

interface TaglineInputProps {
  value: string;
  onChange: (value: string) => void;
}

export const TaglineInput: React.FC<TaglineInputProps> = ({ value, onChange }) => {
  return (
    <textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="e.g., A new day, a new discovery."
      rows={2}
      className="w-full p-3 bg-base-100 border-2 border-base-300 rounded-lg text-text-primary placeholder-text-secondary/50 focus:ring-2 focus:ring-brand-primary focus:border-brand-primary transition-colors"
    />
  );
};
