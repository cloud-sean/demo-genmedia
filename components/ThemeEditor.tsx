import React, { useState } from 'react';
import { SpinnerIcon } from './icons/SpinnerIcon';

interface ThemeEditorProps {
  currentLogoUrl: string;
  currentCompanyName: string;
  onClose: () => void;
  onSave: (companyName: string, logoUrl: string) => Promise<void>;
}

export const ThemeEditor: React.FC<ThemeEditorProps> = ({
  currentLogoUrl,
  currentCompanyName,
  onClose,
  onSave,
}) => {
  const [logoUrl, setLogoUrl] = useState(currentLogoUrl);
  const [companyName, setCompanyName] = useState(currentCompanyName);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSave = async () => {
    if (!companyName || !logoUrl) {
      setError("Both fields are required.");
      return;
    }
    setIsLoading(true);
    setError(null);
    try {
      await onSave(companyName, logoUrl);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to apply theme.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 animate-fade-in" onClick={onClose}>
      <div className="relative bg-base-200 w-full max-w-md rounded-2xl shadow-2xl p-6 sm:p-8" onClick={(e) => e.stopPropagation()}>
        <h2 className="text-2xl font-bold text-text-primary mb-6">Customize Branding</h2>
        
        {error && (
            <div className="bg-red-500/10 text-red-500 text-sm p-3 rounded-lg mb-4">{error}</div>
        )}

        <div className="space-y-6">
          <div>
            <label htmlFor="company-name" className="block text-sm font-medium text-text-secondary mb-2">Company Name</label>
            <input
              id="company-name"
              type="text"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              placeholder="e.g., Acme Corporation"
              className="w-full p-3 bg-base-100 border-2 border-base-300 rounded-lg text-text-primary placeholder-text-secondary/50 focus:ring-2 focus:ring-brand-primary focus:border-brand-primary transition-colors"
            />
          </div>
          <div>
            <label htmlFor="logo-url" className="block text-sm font-medium text-text-secondary mb-2">Logo SVG URL</label>
            <input
              id="logo-url"
              type="url"
              value={logoUrl}
              onChange={(e) => setLogoUrl(e.target.value)}
              placeholder="https://.../logo.svg"
              className="w-full p-3 bg-base-100 border-2 border-base-300 rounded-lg text-text-primary placeholder-text-secondary/50 focus:ring-2 focus:ring-brand-primary focus:border-brand-primary transition-colors"
            />
          </div>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row-reverse gap-3">
          <button
            onClick={handleSave}
            disabled={isLoading}
            className="w-full sm:w-auto flex items-center justify-center px-6 py-3 text-base font-bold text-white bg-gradient-to-r from-brand-primary to-brand-secondary rounded-lg shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          >
            {isLoading ? (
              <>
                <SpinnerIcon className="w-5 h-5 mr-2" />
                Applying...
              </>
            ) : (
              'Save & Apply Theme'
            )}
          </button>
          <button
            onClick={onClose}
            disabled={isLoading}
            className="w-full sm:w-auto px-6 py-3 text-base font-bold text-text-secondary bg-base-300/50 hover:bg-base-300 rounded-lg transition-colors disabled:opacity-50"
          >
            Cancel
          </button>
        </div>

      </div>
    </div>
  );
};