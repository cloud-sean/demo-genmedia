
import React from 'react';
import { SpinnerIcon } from './icons/SpinnerIcon';

interface GeneratedVideoDisplayProps {
  isLoading: boolean;
  error: string | null;
  generatedVideo: string | null;
}

const loadingMessages = [
    "Contacting the video generation servers...",
    "Warming up the animation engine...",
    "Rendering the first few frames...",
    "This can take a few minutes, please wait...",
    "Applying cinematic touches...",
    "Finalizing the video stream..."
];

export const GeneratedVideoDisplay: React.FC<GeneratedVideoDisplayProps> = ({ isLoading, error, generatedVideo }) => {
    const [loadingMessage, setLoadingMessage] = React.useState(loadingMessages[0]);

    React.useEffect(() => {
        if (isLoading) {
            setLoadingMessage(loadingMessages[0]); // Reset on new load
            const interval = setInterval(() => {
                setLoadingMessage(prev => {
                    const currentIndex = loadingMessages.indexOf(prev);
                    const nextIndex = (currentIndex + 1) % loadingMessages.length;
                    return loadingMessages[nextIndex];
                });
            }, 5000);
            return () => clearInterval(interval);
        }
    }, [isLoading]);

  return (
    <div className="w-full min-h-[250px] flex items-center justify-center bg-base-100 rounded-lg mt-4">
      {isLoading && (
        <div className="text-center text-text-secondary p-4">
          <SpinnerIcon className="w-12 h-12 mx-auto" />
          <p className="mt-4 text-lg font-semibold">VEO is animating your image...</p>
          <p className="text-sm mt-2 animate-fade-in">{loadingMessage}</p>
        </div>
      )}
      {error && (
        <div className="text-center text-red-400 p-4 border border-red-400/50 bg-red-400/10 rounded-lg">
          <h3 className="font-bold text-lg">Video Generation Failed</h3>
          <p className="text-sm mt-1">{error}</p>
        </div>
      )}
      {!isLoading && !error && generatedVideo && (
        <video
          src={generatedVideo}
          controls
          autoPlay
          loop
          muted
          playsInline
          className="object-contain max-w-full max-h-full rounded-lg shadow-2xl animate-fade-in"
        />
      )}
    </div>
  );
};
