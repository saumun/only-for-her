// src/config/garden.config.ts
import type { GardenFlower, GardenButterfly, Firefly } from "../types";

export const gardenFlowers: GardenFlower[] = [
  { id: "f1", x: 10, y: 82, size: 34, hue: "pink", delay: 0 },
  { id: "f2", x: 22, y: 88, size: 28, hue: "lavender", delay: 0.4 },
  { id: "f3", x: 34, y: 80, size: 32, hue: "rose", delay: 0.9 },
  { id: "f4", x: 50, y: 90, size: 38, hue: "cream", delay: 0.2 },
  { id: "f5", x: 64, y: 82, size: 30, hue: "pink", delay: 1.1 },
  { id: "f6", x: 76, y: 88, size: 34, hue: "lavender", delay: 0.6 },
  { id: "f7", x: 88, y: 80, size: 28, hue: "rose", delay: 1.4 },
  {
    id: "f8",
    x: 42,
    y: 90,
    size: 30,
    hue: "pink",
    delay: 0.7,
    message: "You found a hidden bloom! ✿",
  },
];

export const gardenButterflies: GardenButterfly[] = [
  { id: "b1", startX: 18, startY: 38, duration: 14, delay: 0, hue: "pink" },
  { id: "b2", startX: 72, startY: 32, duration: 18, delay: 2, hue: "lavender" },
  {
    id: "b3",
    startX: 48,
    startY: 46,
    duration: 16,
    delay: 4,
    hue: "gold",
    message: "A little butterfly says hi ♡",
  },
];

export const gardenFireflies: Firefly[] = Array.from({ length: 16 }).map(
  (_, i) => ({
    id: `ff-${i}`,
    x: 6 + Math.random() * 88,
    y: 20 + Math.random() * 55,
    duration: 5 + Math.random() * 5,
    delay: Math.random() * 4,
  })
);