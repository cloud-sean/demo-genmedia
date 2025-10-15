export type AspectRatio = "Auto" | "1:1" | "16:9" | "9:16" | "4:3" | "3:4";
export type VideoModel = 'veo-3.1-fast-generate-preview' | 'veo-3.1-generate-preview';

export interface Theme {
  'brand-primary': string;
  'brand-secondary': string;
  'brand-light': string;
  'brand-dark': string;
  'base-100': string;
  'base-200': string;
  'base-300': string;
  'text-primary': string;
  'text-secondary': string;
}