export interface Question {
  id: number;
  text: string;
  options: string[];
  correct: number; // Index of the correct option (0-3)
}

export enum MediaType {
  IMAGE = 'image',
  AUDIO = 'audio',
  VIDEO = 'video',
  GENERIC = 'generic'
}

export interface Section {
  id: string;
  title: string;
  icon: string;
}