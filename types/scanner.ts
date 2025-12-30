export type FilterType = "original" | "bw" | "grayscale" | "enhance" | "warm" | "cool";

export interface ScanPage {
  id: string;
  imageUri: string;
  filter: FilterType;
  brightness: number;
  rotation: number;
}

export interface ScannedDocument {
  id: string;
  name: string;
  pages: ScanPage[];
  createdAt: number;
  updatedAt: number;
  tags?: string[];
}

export interface ScannerSettings {
  defaultFilter: FilterType;
  autoEnhance: boolean;
  imageQuality: number;
  cloudSyncEnabled: boolean;
}

export interface DocumentBounds {
  topLeft: { x: number; y: number };
  topRight: { x: number; y: number };
  bottomLeft: { x: number; y: number };
  bottomRight: { x: number; y: number };
}
