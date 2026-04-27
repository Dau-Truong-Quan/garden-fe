export type PlantCategory = 'flowering' | 'foliage' | 'edible' | 'herb' | 'tree' | 'climber' | 'succulent';
export type Light = 'full-sun' | 'partial-shade' | 'shade';
export type Water = 'low' | 'moderate' | 'high';
export type Difficulty = 'easy' | 'moderate' | 'challenging';

export interface Plant {
  id: string;
  commonName: string;
  commonNameVi?: string;
  latinName: string;
  category: PlantCategory;
  family: string;
  light: Light;
  water: Water;
  difficulty: Difficulty;
  bloomSeason?: string[];
  height: string;
  heightVi?: string;
  notes: string;
  notesVi?: string;
  story: string;
  storyVi?: string;
  plantedOn: string;
  color: string;
  illustration: string;
  tags: string[];
}

export interface JournalEntry {
  id: string;
  date: string;
  season: 'spring' | 'summer' | 'autumn' | 'winter';
  title: string;
  titleVi?: string;
  excerpt: string;
  excerptVi?: string;
  body: string;
  bodyVi?: string;
  weather?: string;
  weatherVi?: string;
  mood?: string;
  readMinutes: number;
}

export interface GalleryImage {
  id: string;
  caption: string;
  captionVi?: string;
  season: string;
  year: number;
  ratio: 'portrait' | 'landscape' | 'square';
  palette: [string, string];
  illustration: string;
}

export type ShopCategory = 'fruit' | 'vegetable' | 'herb' | 'preserve' | 'cut-flower' | 'seedling';
export type ShopAvailability = 'available' | 'limited' | 'sold-out';

export interface ShopItem {
  id: string;
  postedOn: string;
  title: string;
  titleVi?: string;
  category: ShopCategory;
  availability: ShopAvailability;
  unit: string;
  unitVi?: string;
  price: number;
  currency: string;
  description: string;
  descriptionVi?: string;
  illustration: string;
  color: string;
  tags: string[];
}

export type ServiceCategory = 'cooking' | 'delivery' | 'workshop' | 'consulting';

export interface Service {
  id: string;
  title: string;
  titleVi?: string;
  category: ServiceCategory;
  tagline: string;
  taglineVi?: string;
  description: string;
  descriptionVi?: string;
  priceFrom: number;
  currency: string;
  duration: string;
  durationVi?: string;
  serves?: string;
  servesVi?: string;
  illustration: string;
  color: string;
  highlights: string[];
  highlightsVi?: string[];
}

export interface Comment {
  id: string;
  targetId: string;
  author: string;
  body: string;
  postedAt: string;
}
