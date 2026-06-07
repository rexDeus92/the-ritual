/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface CoffeeBlend {
  id: string;
  name: string;
  tagline: string;
  price: number;
  description: string;
  origin: string;
  elevation: string;
  roastLevel: 'Light' | 'Medium' | 'Dark';
  roastPercentage: number; // For interactive roastery visualizer
  notes: string[];
  acidity: string;
  body: string;
  strength: number; // 1-5
  imageUrl: string;
}

export interface PopularPick {
  id: string;
  name: string;
  price: number;
  description: string;
  imageUrl: string;
}

export interface CartItem {
  id: string; // unique cart item id (e.g., blendId + grind + size)
  itemId: string; // original blendId or pickId
  name: string;
  pricePerUnit: number;
  quantity: number;
  grindSize: string;
  bagSize: string; // 250g, 500g, 1kg or N/A
  type: 'blend' | 'popular';
  imageUrl: string;
}

export interface BrewingStep {
  title: string;
  duration: number; // duration in seconds, 0 if just informational
  instruction: string;
}

export interface BrewingGuide {
  id: string;
  name: string;
  duration: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Master';
  ratio: string; // e.g., '1:16'
  grind: string; // e.g., 'Medium-Coarse'
  temp: string; // e.g., '93°C'
  description: string;
  steps: BrewingStep[];
}

export interface CafeLocation {
  id: string;
  name: string;
  address: string;
  hours: string;
  phone: string;
  signatureDrink: string;
  vibe: string;
}
