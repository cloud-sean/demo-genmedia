import React from 'react';
import { EditIcon } from './icons/EditIcon';

interface HeaderProps {
  logoUrl: string;
  onLogoClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ logoUrl, onLogoClick }) => (
  <header className="w-full max-w-7xl mx-auto flex items-center gap-6">
    <button onClick={onLogoClick} className="relative group focus:outline-none focus:ring-2 focus:ring-brand-primary rounded-full p-1">
      <img 
        src={logoUrl} 
        alt="Company Logo" 
        className="h-12 sm:h-16 w-auto transition-transform group-hover:scale-105"
        onError={(e) => { e.currentTarget.src = 'https://upload.wikimedia.org/wikipedia/commons/f/f7/Logo_Bayer.svg'; }} // Fallback
      />
      <div className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
        <EditIcon />
      </div>
    </button>
    <div>
      <h1 className="text-3xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-secondary">
        Gemini Image Transformer
      </h1>
      <p className="mt-2 text-md text-text-secondary">
        Bring your creative vision to life. Transform any image for your target audience.
      </p>
    </div>
  </header>
);