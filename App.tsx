
import React, { useState, useCallback, useEffect } from 'react';
import type { AspectRatio, VideoModel, Theme } from './types';
import { ASPECT_RATIOS, VIDEO_MODELS } from './constants';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { AspectRatioSelector } from './components/AspectRatioSelector';
import { DemographicsInput } from './components/DemographicsInput';
import { GenerateButton } from './components/GenerateButton';
import { GeneratedImageDisplay } from './components/GeneratedImageDisplay';
import { transformImage, generateVideoFromImage, generateThemeFromCompanyName } from './services/geminiService';
import { blobToBase64 } from './utils/blob';
import { TaglineInput } from './components/TaglineInput';
import { GeneratedVideoDisplay } from './components/GeneratedVideoDisplay';
import { VideoModelSelector } from './components/VideoModelSelector';
import { ThemeEditor } from './components/ThemeEditor';

const initialTheme: Theme = {
  'brand-primary': '#009A44',
  'brand-secondary': '#0065A4',
  'brand-light': '#33b06a',
  'brand-dark': '#007a36',
  'base-100': '#f3f4f6',
  'base-200': '#ffffff',
  'base-300': '#d1d5db',
  'text-primary': '#1f2937',
  'text-secondary': '#6b7280',
};

const App: React.FC = () => {
  const [referenceImageFile, setReferenceImageFile] = useState<File | null>(null);
  const [demographics, setDemographics] = useState<string>('');
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('Auto');
  
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const [tagline, setTagline] = useState<string>('');
  const [videoModel, setVideoModel] = useState<VideoModel>('veo-3.1-fast-generate-preview');
  const [generatedVideo, setGeneratedVideo] = useState<string | null>(null);
  const [isVideoLoading, setIsVideoLoading] = useState<boolean>(false);
  const [videoError, setVideoError] = useState<string | null>(null);

  const [isThemeEditorOpen, setIsThemeEditorOpen] = useState(false);
  const [logoUrl, setLogoUrl] = useState('https://upload.wikimedia.org/wikipedia/commons/f/f7/Logo_Bayer.svg');
  const [companyName, setCompanyName] = useState('Bayer');

  const applyTheme = (theme: Theme) => {
    const root = document.documentElement;
    for (const [key, value] of Object.entries(theme)) {
      root.style.setProperty(`--color-${key}`, value);
    }
  };

  useEffect(() => {
    applyTheme(initialTheme);
  }, []);

  const handleThemeSave = async (newCompanyName: string, newLogoUrl: string) => {
    setCompanyName(newCompanyName);
    setLogoUrl(newLogoUrl);
    
    const newTheme = await generateThemeFromCompanyName(newCompanyName);
    applyTheme(newTheme);
    setIsThemeEditorOpen(false);
  };

  const handleGenerate = useCallback(async () => {
    if (!referenceImageFile || !demographics) {
      setError('Please upload an image and provide demographic information.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedImage(null);
    setGeneratedVideo(null);
    setVideoError(null);
    setTagline('');

    try {
      const base64Image = await blobToBase64(referenceImageFile);
      const mimeType = referenceImageFile.type;
      
      const result = await transformImage(base64Image, mimeType, demographics, aspectRatio);
      setGeneratedImage(result);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [referenceImageFile, demographics, aspectRatio]);

  const handleGenerateVideo = useCallback(async () => {
    if (!generatedImage || !tagline) {
        setVideoError('An image must be generated and a tagline provided.');
        return;
    }

    setIsVideoLoading(true);
    setVideoError(null);
    setGeneratedVideo(null);

    try {
        const videoDataUrl = await generateVideoFromImage(generatedImage, tagline, videoModel);
        setGeneratedVideo(videoDataUrl);
    } catch (err) {
        console.error(err);
        setVideoError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
        setIsVideoLoading(false);
    }
  }, [generatedImage, tagline, videoModel]);

  return (
    <>
      <div className="min-h-screen bg-base-100 flex flex-col items-center p-4 sm:p-6 lg:p-8 font-sans">
        <Header logoUrl={logoUrl} onLogoClick={() => setIsThemeEditorOpen(true)} />
        <main className="w-full max-w-7xl mx-auto mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="flex flex-col gap-6 p-6 bg-base-200 rounded-2xl shadow-lg border border-base-300">
            <h2 className="text-2xl font-bold text-text-primary mb-2">1. Your Canvas</h2>
            <ImageUploader onImageUpload={setReferenceImageFile} />
            
            <h2 className="text-2xl font-bold text-text-primary mt-4 mb-2">2. The Vision</h2>
            <div>
              <label className="block text-lg font-medium text-text-secondary mb-3">Target Demographic</label>
              <DemographicsInput value={demographics} onChange={setDemographics} />
            </div>
            <div>
              <label className="block text-lg font-medium text-text-secondary mb-3">Aspect Ratio</label>
              <AspectRatioSelector
                options={ASPECT_RATIOS}
                selected={aspectRatio}
                onSelect={setAspectRatio}
              />
            </div>
            <div className="mt-auto pt-6">
              <GenerateButton
                onClick={handleGenerate}
                isLoading={isLoading}
                disabled={!referenceImageFile || !demographics}
              >
                Transform Image
              </GenerateButton>
            </div>
          </div>
          
          <div className="flex flex-col gap-6 p-6 bg-base-200 rounded-2xl shadow-lg border border-base-300">
            <h2 className="text-2xl font-bold text-text-primary mb-2">3. The Result</h2>
            <GeneratedImageDisplay
              isLoading={isLoading}
              error={error}
              generatedImage={generatedImage}
            />
            {generatedImage && !isLoading && (
              <div className="mt-6 border-t border-base-300 pt-6 animate-fade-in">
                  <h2 className="text-2xl font-bold text-text-primary mb-4">4. Bring it to Life</h2>
                  <div className='flex flex-col gap-4'>
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                          <div>
                            <label className="block text-lg font-medium text-text-secondary">Tagline</label>
                            <p className="text-sm text-text-secondary/80">Describe the action for the video.</p>
                          </div>
                          <VideoModelSelector 
                              options={VIDEO_MODELS}
                              selected={videoModel}
                              onSelect={setVideoModel}
                          />
                      </div>
                      <TaglineInput value={tagline} onChange={setTagline} />
                      <GenerateButton
                          onClick={handleGenerateVideo}
                          isLoading={isVideoLoading}
                          disabled={!tagline || isVideoLoading}
                      >
                          Animate with VEO
                      </GenerateButton>
                      <GeneratedVideoDisplay 
                          isLoading={isVideoLoading}
                          error={videoError}
                          generatedVideo={generatedVideo}
                      />
                  </div>
              </div>
            )}
          </div>
        </main>
      </div>
      {isThemeEditorOpen && (
        <ThemeEditor
          currentLogoUrl={logoUrl}
          currentCompanyName={companyName}
          onClose={() => setIsThemeEditorOpen(false)}
          onSave={handleThemeSave}
        />
      )}
    </>
  );
};

export default App;