export interface OcrRecord {
  id: string;
  imageUri: string;
  text: string;
  timestamp: number;
  language?: string;
}

export interface OcrSettings {
  autoSave: boolean;
  language: string;
  imageQuality: number;
}
