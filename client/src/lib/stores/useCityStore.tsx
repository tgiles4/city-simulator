import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";
import { useAudio } from "./useAudio";

interface CityState {
  // Game state
  population: number;
  happiness: number;
  budget: number;
  taxIncome: number;
  isPaused: boolean;
  
  // Historical data for charts
  populationHistory: number[];
  happinessHistory: number[];
  
  // UI state
  selectedTool: string | null;
  selectedBuilding: string | null;
  showBuildingPanel: boolean;
  
  // Actions
  setPopulation: (population: number) => void;
  setHappiness: (happiness: number) => void;
  setBudget: (budget: number) => void;
  setTaxIncome: (income: number) => void;
  togglePause: () => void;
  
  addPopulationHistory: (population: number) => void;
  addHappinessHistory: (happiness: number) => void;
  
  setSelectedTool: (tool: string | null) => void;
  setSelectedBuilding: (building: string | null) => void;
  toggleBuildingPanel: (show: boolean) => void;
  
  // Audio actions
  playHit: () => void;
  playSuccess: () => void;
  
  // Reset game
  resetGame: () => void;
}

export const useCityStore = create<CityState>()(
  subscribeWithSelector((set, get) => ({
    // Initial game state
    population: 0,
    happiness: 50,
    budget: 100000,
    taxIncome: 0,
    isPaused: false,
    
    // Historical data
    populationHistory: [0],
    happinessHistory: [50],
    
    // UI state
    selectedTool: 'select',
    selectedBuilding: null,
    showBuildingPanel: false,
    
    // Actions
    setPopulation: (population) => set({ population }),
    setHappiness: (happiness) => set({ happiness }),
    setBudget: (budget) => set({ budget }),
    setTaxIncome: (taxIncome) => set({ taxIncome }),
    togglePause: () => set((state) => ({ isPaused: !state.isPaused })),
    
    addPopulationHistory: (population) => {
      set((state) => ({
        populationHistory: [...state.populationHistory.slice(-49), population]
      }));
    },
    
    addHappinessHistory: (happiness) => {
      set((state) => ({
        happinessHistory: [...state.happinessHistory.slice(-49), happiness]
      }));
    },
    
    setSelectedTool: (tool) => set({ selectedTool: tool }),
    setSelectedBuilding: (building) => set({ selectedBuilding: building }),
    toggleBuildingPanel: (show) => set({ showBuildingPanel: show }),
    
    playHit: () => {
      const { playHit } = useAudio.getState();
      playHit();
    },
    
    playSuccess: () => {
      const { playSuccess } = useAudio.getState();
      playSuccess();
    },
    
    resetGame: () => {
      set({
        population: 0,
        happiness: 50,
        budget: 100000,
        taxIncome: 0,
        isPaused: false,
        populationHistory: [0],
        happinessHistory: [50],
        selectedTool: 'select',
        selectedBuilding: null,
        showBuildingPanel: false,
      });
    },
  }))
);
