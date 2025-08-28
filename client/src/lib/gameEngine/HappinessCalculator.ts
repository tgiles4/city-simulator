import { CityGrid } from "./CityGrid";
import { PopulationData } from "./types";

export class HappinessCalculator {
  calculate(cityGrid: CityGrid, populationData: PopulationData): number {
    if (populationData.total === 0) return 50; // Base happiness when no population

    let totalHappiness = 0;
    let happinessFactors = 0;

    const residentialCells = cityGrid.getCellsOfType('residential');
    
    for (const residentialCell of residentialCells) {
      const happiness = this.calculateCellHappiness(
        cityGrid, 
        residentialCell.x, 
        residentialCell.y
      );
      
      const cellPopulation = this.getCellPopulation(residentialCell.cell);
      totalHappiness += happiness * cellPopulation;
      happinessFactors += cellPopulation;
    }

    if (happinessFactors === 0) return 50;
    
    const averageHappiness = totalHappiness / happinessFactors;
    return Math.max(0, Math.min(100, averageHappiness));
  }

  private calculateCellHappiness(cityGrid: CityGrid, x: number, y: number): number {
    let happiness = 50; // Base happiness

    // Check for nearby amenities within different radii
    const nearbyRadius = 5;
    const mediumRadius = 10;
    const farRadius = 15;

    const nearbyServices = this.countServicesInRadius(cityGrid, x, y, nearbyRadius);
    const mediumServices = this.countServicesInRadius(cityGrid, x, y, mediumRadius);
    const farServices = this.countServicesInRadius(cityGrid, x, y, farRadius);

    // Parks and entertainment boost happiness significantly
    happiness += nearbyServices.parks * 15;
    happiness += nearbyServices.entertainment * 12;
    happiness += mediumServices.parks * 8;
    happiness += mediumServices.entertainment * 6;

    // Essential services provide moderate happiness
    happiness += nearbyServices.utilities * 10;
    happiness += mediumServices.utilities * 5;
    happiness += farServices.utilities * 2;

    // Commercial areas provide convenience
    happiness += nearbyServices.commercial * 5;
    happiness += mediumServices.commercial * 3;

    // Industrial areas reduce happiness due to pollution
    happiness -= nearbyServices.industrial * 8;
    happiness -= mediumServices.industrial * 4;
    happiness -= farServices.industrial * 2;

    // Overcrowding reduces happiness
    const nearbyResidential = nearbyServices.residential;
    if (nearbyResidential > 5) {
      happiness -= (nearbyResidential - 5) * 3;
    }

    // Bonus for balanced neighborhoods
    const totalNearbyServices = nearbyServices.commercial + nearbyServices.utilities + nearbyServices.parks;
    if (totalNearbyServices >= 3) {
      happiness += 10; // Well-serviced neighborhood bonus
    }

    return Math.max(10, Math.min(100, happiness));
  }

  private countServicesInRadius(
    cityGrid: CityGrid, 
    centerX: number, 
    centerY: number, 
    radius: number
  ): {
    residential: number;
    commercial: number;
    industrial: number;
    utilities: number;
    parks: number;
    entertainment: number;
  } {
    const counts = {
      residential: 0,
      commercial: 0,
      industrial: 0,
      utilities: 0,
      parks: 0,
      entertainment: 0
    };

    const cellsInRadius = cityGrid.getCellsInRadius(centerX, centerY, radius);
    
    for (const { cell } of cellsInRadius) {
      if (cell.type === 'residential') counts.residential++;
      else if (cell.type === 'commercial') counts.commercial++;
      else if (cell.type === 'industrial') counts.industrial++;
      else if (cell.type === 'utility') counts.utilities++;
      else if (cell.type === 'park') counts.parks++;
      else if (cell.type === 'entertainment') counts.entertainment++;
    }

    return counts;
  }

  private getCellPopulation(cell: any): number {
    if (cell.type !== 'residential') return 0;
    
    const basePopulation = 50;
    return Math.floor(basePopulation * cell.level * 1.5);
  }

  // Get happiness factors for a specific area (for UI feedback)
  getHappinessFactors(cityGrid: CityGrid, x: number, y: number): {
    factor: string;
    impact: number;
    description: string;
  }[] {
    const factors: { factor: string; impact: number; description: string; }[] = [];
    
    const nearbyServices = this.countServicesInRadius(cityGrid, x, y, 5);
    
    // Positive factors
    if (nearbyServices.parks > 0) {
      factors.push({
        factor: 'Parks',
        impact: nearbyServices.parks * 15,
        description: `${nearbyServices.parks} nearby parks increase happiness`
      });
    }
    
    if (nearbyServices.entertainment > 0) {
      factors.push({
        factor: 'Entertainment',
        impact: nearbyServices.entertainment * 12,
        description: `${nearbyServices.entertainment} entertainment venues nearby`
      });
    }
    
    if (nearbyServices.utilities > 0) {
      factors.push({
        factor: 'Services',
        impact: nearbyServices.utilities * 10,
        description: `${nearbyServices.utilities} essential services nearby`
      });
    }
    
    // Negative factors
    if (nearbyServices.industrial > 0) {
      factors.push({
        factor: 'Pollution',
        impact: -nearbyServices.industrial * 8,
        description: `${nearbyServices.industrial} industrial buildings cause pollution`
      });
    }
    
    if (nearbyServices.residential > 5) {
      factors.push({
        factor: 'Overcrowding',
        impact: -(nearbyServices.residential - 5) * 3,
        description: 'Area is overcrowded with residential buildings'
      });
    }

    return factors;
  }
}
