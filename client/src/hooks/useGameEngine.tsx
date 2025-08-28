import { useEffect, useState, useRef, RefObject } from "react";
import { CityGrid } from "../lib/gameEngine/CityGrid";
import { PopulationManager } from "../lib/gameEngine/PopulationManager";
import { EconomyManager } from "../lib/gameEngine/EconomyManager";
import { HappinessCalculator } from "../lib/gameEngine/HappinessCalculator";
import { useCityStore } from "../lib/stores/useCityStore";
import { useAudio } from "../lib/stores/useAudio";

class GameEngine {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private cityGrid: CityGrid;
  private populationManager: PopulationManager;
  private economyManager: EconomyManager;
  private happinessCalculator: HappinessCalculator;
  private lastUpdate: number = 0;
  private updateInterval: number = 100; // Update every 100ms
  
  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d')!;
    
    // Initialize game systems
    this.cityGrid = new CityGrid(80, 60); // 80x60 grid
    this.populationManager = new PopulationManager();
    this.economyManager = new EconomyManager();
    this.happinessCalculator = new HappinessCalculator();
    
    this.setupCanvas();
    this.setupEventListeners();
  }

  private setupCanvas() {
    const resizeCanvas = () => {
      const rect = this.canvas.getBoundingClientRect();
      this.canvas.width = rect.width;
      this.canvas.height = rect.height;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
  }

  private setupEventListeners() {
    this.canvas.addEventListener('click', this.handleClick.bind(this));
    this.canvas.addEventListener('mousemove', this.handleMouseMove.bind(this));
  }

  private handleClick(event: MouseEvent) {
    const rect = this.canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    
    // Calculate grid position accounting for centering offset
    const gridPixelWidth = this.cityGrid.width * this.cityGrid.cellSize;
    const gridPixelHeight = this.cityGrid.height * this.cityGrid.cellSize;
    const offsetX = Math.max(0, (this.canvas.width - gridPixelWidth) / 2);
    const offsetY = Math.max(0, (this.canvas.height - gridPixelHeight) / 2);
    
    const gridX = Math.floor((x - offsetX) / this.cityGrid.cellSize);
    const gridY = Math.floor((y - offsetY) / this.cityGrid.cellSize);
    
    // Check if click is within grid bounds
    if (gridX < 0 || gridX >= this.cityGrid.width || gridY < 0 || gridY >= this.cityGrid.height) {
      return;
    }
    
    const store = useCityStore.getState();
    const { selectedTool, selectedBuilding, budget, setBudget, playHit, playSuccess } = store;
    
    if (!selectedTool) return;
    
    console.log(`Placing ${selectedTool} at grid position (${gridX}, ${gridY})`);

    try {
      if (selectedTool === 'demolish') {
        const cell = this.cityGrid.getCell(gridX, gridY);
        if (cell && cell.type !== 'empty') {
          this.cityGrid.setCell(gridX, gridY, { type: 'empty', level: 0 });
          playSuccess();
        }
      } else if (selectedTool.endsWith('_zone')) {
        const zoneType = selectedTool.replace('_zone', '') as 'residential' | 'commercial' | 'industrial';
        const cost = this.getZoneCost(zoneType);
        
        if (budget >= cost) {
          this.cityGrid.setCell(gridX, gridY, { type: zoneType, level: 1 });
          setBudget(budget - cost);
          playSuccess();
        } else {
          playHit();
        }
      } else if (['building', 'utilities', 'parks', 'entertainment'].includes(selectedTool) && selectedBuilding) {
        const buildingData = this.getBuildingData(selectedBuilding);
        if (buildingData && budget >= buildingData.cost) {
          const size = buildingData.size || 1;
          
          if (this.canPlaceBuilding(gridX, gridY, size)) {
            this.placeMultiCellBuilding(gridX, gridY, buildingData, selectedBuilding);
            setBudget(budget - buildingData.cost);
            playSuccess();
          } else {
            playHit(); // Cannot place building here
          }
        } else {
          playHit(); // Insufficient funds
        }
      } else if (selectedTool === 'roads') {
        const roadCost = 100;
        if (budget >= roadCost) {
          this.cityGrid.setCell(gridX, gridY, { type: 'road', level: 1 });
          setBudget(budget - roadCost);
          playSuccess();
        } else {
          playHit();
        }
      }
    } catch (error) {
      console.error('Error handling click:', error);
      playHit();
    }
  }

  private handleMouseMove(event: MouseEvent) {
    // Handle hover effects if needed
  }

  private getZoneCost(zoneType: string): number {
    const costs = { residential: 1000, commercial: 2000, industrial: 3000 };
    return costs[zoneType as keyof typeof costs] || 1000;
  }

  private getBuildingData(buildingId: string) {
    const buildings: Record<string, any> = {
      // Residential buildings
      house_1x1: { type: 'residential', level: 2, cost: 5000, size: 1, capacity: 100 },
      house_2x2: { type: 'residential', level: 2, cost: 12000, size: 2, capacity: 250 },
      apartment_1x1: { type: 'residential', level: 3, cost: 15000, size: 1, capacity: 200 },
      apartment_2x2: { type: 'residential', level: 3, cost: 35000, size: 2, capacity: 500 },
      
      // Commercial buildings
      shop_1x1: { type: 'commercial', level: 2, cost: 8000, size: 1, capacity: 150 },
      shop_2x2: { type: 'commercial', level: 2, cost: 20000, size: 2, capacity: 400 },
      mall: { type: 'commercial', level: 3, cost: 50000, size: 2, capacity: 1000 },
      
      // Industrial buildings
      factory_1x1: { type: 'industrial', level: 2, cost: 25000, size: 1, capacity: 300 },
      factory_2x2: { type: 'industrial', level: 2, cost: 60000, size: 2, capacity: 800 },
      
      // Utility buildings
      power_plant: { type: 'utility', level: 1, cost: 100000, size: 1 },
      water_tower: { type: 'utility', level: 1, cost: 30000, size: 1 },
      police_station: { type: 'utility', level: 1, cost: 40000, size: 1 },
      fire_station: { type: 'utility', level: 1, cost: 35000, size: 1 },
      hospital: { type: 'utility', level: 1, cost: 80000, size: 1 },
      school: { type: 'utility', level: 1, cost: 60000, size: 1 },
      
      // Parks
      small_park: { type: 'park', level: 1, cost: 10000, size: 1 },
      large_park: { type: 'park', level: 2, cost: 25000, size: 1 },
      playground: { type: 'park', level: 1, cost: 15000, size: 1 },
      
      // Entertainment
      cinema: { type: 'entertainment', level: 1, cost: 40000, size: 1 },
      stadium: { type: 'entertainment', level: 2, cost: 200000, size: 2 },
      casino: { type: 'entertainment', level: 2, cost: 150000, size: 2 },
    };
    
    return buildings[buildingId];
  }
  
  private canPlaceBuilding(gridX: number, gridY: number, size: number): boolean {
    // Check if building fits within grid bounds
    if (gridX + size > this.cityGrid.width || gridY + size > this.cityGrid.height) {
      return false;
    }
    
    // Check if all required cells are empty
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const cell = this.cityGrid.getCell(gridX + x, gridY + y);
        if (!cell || cell.type !== 'empty') {
          return false;
        }
      }
    }
    
    return true;
  }
  
  private placeMultiCellBuilding(gridX: number, gridY: number, buildingData: any, selectedBuilding: string): void {
    const size = buildingData.size || 1;
    
    // Place the main building cell
    this.cityGrid.setCell(gridX, gridY, {
      type: buildingData.type,
      level: buildingData.level,
      buildingType: selectedBuilding,
      size: size,
      isMainCell: true
    });
    
    // Place secondary cells for 2x2 buildings
    if (size === 2) {
      for (let y = 0; y < size; y++) {
        for (let x = 0; x < size; x++) {
          if (x === 0 && y === 0) continue; // Skip main cell
          
          this.cityGrid.setCell(gridX + x, gridY + y, {
            type: buildingData.type,
            level: buildingData.level,
            buildingType: selectedBuilding,
            size: size,
            isMainCell: false,
            linkedTo: { x: gridX, y: gridY }
          });
        }
      }
    }
  }

  update() {
    const now = Date.now();
    const store = useCityStore.getState();
    
    if (store.isPaused) return;
    
    if (now - this.lastUpdate < this.updateInterval) return;
    
    // Update population
    const populationData = this.populationManager.update(this.cityGrid);
    store.setPopulation(populationData.total);
    store.addPopulationHistory(populationData.total);
    
    // Update economy
    const economyData = this.economyManager.update(this.cityGrid, populationData.total);
    store.setBudget(store.budget + economyData.income - economyData.expenses);
    store.setTaxIncome(economyData.income);
    
    // Update happiness
    const happiness = this.happinessCalculator.calculate(this.cityGrid, populationData);
    store.setHappiness(happiness);
    store.addHappinessHistory(happiness);
    
    this.lastUpdate = now;
  }

  render() {
    if (!this.ctx) return;
    
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    
    // Render grid
    this.cityGrid.render(this.ctx, this.canvas.width, this.canvas.height);
    
    // Render any additional UI elements
    this.renderMinimap();
  }

  private renderMinimap() {
    const minimapSize = 150;
    const x = this.canvas.width - minimapSize - 10;
    const y = 10;
    
    this.ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
    this.ctx.fillRect(x, y, minimapSize, minimapSize);
    
    this.ctx.strokeStyle = 'white';
    this.ctx.strokeRect(x, y, minimapSize, minimapSize);
    
    // Render minimap grid
    this.cityGrid.renderMinimap(this.ctx, x, y, minimapSize);
  }
}

export function useGameEngine(canvasRef: RefObject<HTMLCanvasElement>) {
  const [gameEngine, setGameEngine] = useState<GameEngine | null>(null);
  const [isInitialized, setIsInitialized] = useState(false);
  const audioRef = useRef<{ hit: HTMLAudioElement; success: HTMLAudioElement } | null>(null);

  useEffect(() => {
    // Initialize audio
    if (!audioRef.current) {
      audioRef.current = {
        hit: new Audio('/sounds/hit.mp3'),
        success: new Audio('/sounds/success.mp3')
      };
      
      const { setHitSound, setSuccessSound } = useAudio.getState();
      setHitSound(audioRef.current.hit);
      setSuccessSound(audioRef.current.success);
    }
  }, []);

  useEffect(() => {
    if (!canvasRef.current) return;

    const engine = new GameEngine(canvasRef.current);
    setGameEngine(engine);
    setIsInitialized(true);

    return () => {
      setGameEngine(null);
      setIsInitialized(false);
    };
  }, [canvasRef]);

  return { gameEngine, isInitialized };
}
