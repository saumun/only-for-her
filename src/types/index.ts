// src/types/index.ts
export type Stage =
  | "welcome"
  | "forest"
  | "doors"
  | "book"
  | "spin"
  | "secret";

export type ButterflySpecies =
  | "monarch"
  | "blueMorpho"
  | "swallowtail"
  | "pinkRose"
  | "goldenBird"
  | "violet";

export interface ButterflyItem {
  id: string;
  species: ButterflySpecies;
  x: number;
  y: number;
  scale: number;
  duration: number;
  delay: number;
  tilt: number;
}

export interface StorybookPage {
  id: string;
  title: string;
  lines: string[];
  ornament?: string;
  signature?: string;
}

export interface StorybookChapter {
  id: string;
  number: string;
  title: string;
  pages: StorybookPage[];
}

export interface GiftOption {
  id: string;
  label: string;
  icon: string;
  chance: number;
  color: string;
  description: string;
}