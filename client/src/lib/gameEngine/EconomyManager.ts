import { CityGrid } from "./CityGrid";
import { EconomyData } from "./types";

export class EconomyManager {
  private economyData: EconomyData = {
    income: 0,
    expenses: 0,
    netIncome: 0,
    taxRate: 0.05 // 5% tax rate
  };

  update(cityGrid: CityGrid, population: number): EconomyData {
    // Calculate income from taxes and commercial activity
    const income = this.calculateIncome(cityGrid, population);
    
    // Calculate expenses for city maintenance
    const expenses = this.calculateExpenses(cityGrid);
    
    this.economyData = {
      income,
      expenses,
      netIncome: income - expenses,
      taxRate: this.economyData.taxRate
    };

    return this.economyData;
  }

  private calculateIncome(cityGrid: CityGrid, population: number): number {
    let totalIncome = 0;

    // Tax income from population
    const taxIncome = Math.floor(population * 100 * this.economyData.taxRate);
    totalIncome += taxIncome;

    // Commercial income
    const commercialCells = cityGrid.getCellsOfType('commercial');
    for (const { cell } of commercialCells) {
      const baseIncome = 500;
      totalIncome += Math.floor(baseIncome * cell.level * 0.8);
    }

    // Industrial income
    const industrialCells = cityGrid.getCellsOfType('industrial');
    for (const { cell } of industrialCells) {
      const baseIncome = 800;
      totalIncome += Math.floor(baseIncome * cell.level * 0.6);
    }

    return Math.max(0, totalIncome);
  }

  private calculateExpenses(cityGrid: CityGrid): number {
    let totalExpenses = 0;

    // Maintenance costs for different building types
    const maintenanceCosts = {
      residential: 50,
      commercial: 100,
      industrial: 200,
      utility: 300,
      park: 75,
      entertainment: 150
    };

    const allCells = cityGrid.getAllCells();
    for (const { cell } of allCells) {
      if (cell.type !== 'empty') {
        const baseCost = maintenanceCosts[cell.type as keyof typeof maintenanceCosts] || 50;
        totalExpenses += Math.floor(baseCost * cell.level * 0.5);
      }
    }

    return Math.max(0, totalExpenses);
  }

  getEconomyData(): EconomyData {
    return this.economyData;
  }

  adjustTaxRate(newRate: number): void {
    this.economyData.taxRate = Math.max(0, Math.min(0.2, newRate)); // Cap between 0% and 20%
  }

  calculateBuildingValue(cityGrid: CityGrid): number {
    let totalValue = 0;
    
    const buildingValues = {
      residential: 5000,
      commercial: 10000,
      industrial: 15000,
      utility: 25000,
      park: 8000,
      entertainment: 20000
    };

    const allCells = cityGrid.getAllCells();
    for (const { cell } of allCells) {
      if (cell.type !== 'empty') {
        const baseValue = buildingValues[cell.type as keyof typeof buildingValues] || 1000;
        totalValue += Math.floor(baseValue * cell.level);
      }
    }

    return totalValue;
  }
}
