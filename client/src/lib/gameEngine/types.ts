export type CellType = 'empty' | 'residential' | 'commercial' | 'industrial' | 'utility' | 'park' | 'entertainment' | 'road';

export interface CityCell {
  type: CellType;
  level: number;
  buildingType?: string;
  population?: number;
  lastUpdated?: number;
  size?: number; // 1 for 1x1, 2 for 2x2
  isMainCell?: boolean; // true for the primary cell of multi-cell buildings
  linkedTo?: { x: number; y: number }; // for secondary cells, points to main cell
}

export interface PopulationData {
  total: number;
  residential: number;
  commercial: number;
  industrial: number;
  growthRate: number;
}

export interface EconomyData {
  income: number;
  expenses: number;
  netIncome: number;
  taxRate: number;
}

export interface HappinessData {
  overall: number;
  factors: {
    services: number;
    entertainment: number;
    environment: number;
    crowding: number;
  };
}

export interface GameStats {
  population: PopulationData;
  economy: EconomyData;
  happiness: number;
  timestamp: number;
}

// Building definitions
export interface BuildingDefinition {
  id: string;
  name: string;
  type: CellType;
  cost: number;
  maintenanceCost: number;
  populationCapacity?: number;
  jobCapacity?: number;
  happinessBonus?: number;
  description: string;
}

// Zone definitions
export interface ZoneDefinition {
  id: string;
  name: string;
  type: CellType;
  cost: number;
  color: string;
  description: string;
}
