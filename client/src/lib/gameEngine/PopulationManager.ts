import { CityGrid } from "./CityGrid";
import { PopulationData } from "./types";

export class PopulationManager {
  private populationData: PopulationData = {
    total: 0,
    residential: 0,
    commercial: 0,
    industrial: 0,
    growthRate: 0
  };

  update(cityGrid: CityGrid): PopulationData {
    // Calculate population based on residential buildings
    const residentialCells = cityGrid.getCellsOfType('residential');
    let newPopulation = 0;

    for (const { cell } of residentialCells) {
      // Each residential cell supports population based on its level
      const basePopulation = 50; // Base population per cell
      const levelMultiplier = cell.level * 1.5;
      newPopulation += Math.floor(basePopulation * levelMultiplier);
    }

    // Calculate growth rate
    const previousTotal = this.populationData.total;
    const growthRate = previousTotal > 0 ? 
      ((newPopulation - previousTotal) / previousTotal) * 100 : 0;

    // Update population data
    this.populationData = {
      total: newPopulation,
      residential: residentialCells.length,
      commercial: cityGrid.getCellsOfType('commercial').length,
      industrial: cityGrid.getCellsOfType('industrial').length,
      growthRate: Math.round(growthRate * 100) / 100
    };

    return this.populationData;
  }

  getPopulationData(): PopulationData {
    return this.populationData;
  }

  // Calculate housing capacity and current demand
  calculateHousingStats(cityGrid: CityGrid): {
    capacity: number;
    demand: number;
    utilization: number;
  } {
    const residentialCells = cityGrid.getCellsOfType('residential');
    let capacity = 0;

    for (const { cell } of residentialCells) {
      const baseCapacity = 50;
      capacity += Math.floor(baseCapacity * cell.level * 1.5);
    }

    const demand = this.calculateHousingDemand(cityGrid);
    const utilization = capacity > 0 ? (this.populationData.total / capacity) * 100 : 0;

    return { capacity, demand, utilization };
  }

  private calculateHousingDemand(cityGrid: CityGrid): number {
    // Housing demand is influenced by job opportunities
    const commercialCells = cityGrid.getCellsOfType('commercial');
    const industrialCells = cityGrid.getCellsOfType('industrial');
    
    let jobCapacity = 0;
    
    for (const { cell } of commercialCells) {
      jobCapacity += Math.floor(30 * cell.level * 1.2);
    }
    
    for (const { cell } of industrialCells) {
      jobCapacity += Math.floor(40 * cell.level * 1.1);
    }

    // Each job roughly translates to 2 people needing housing
    return Math.floor(jobCapacity * 2);
  }
}
