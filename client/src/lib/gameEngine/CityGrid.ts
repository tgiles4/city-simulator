import { CellType, CityCell } from "./types";

export class CityGrid {
  public readonly width: number;
  public readonly height: number;
  public readonly cellSize: number = 20;
  private grid: (CityCell | null)[][];

  constructor(width: number, height: number) {
    this.width = width;
    this.height = height;
    this.grid = Array(height).fill(null).map(() => 
      Array(width).fill(null).map(() => ({ type: 'empty', level: 0 }))
    );
  }

  getCell(x: number, y: number): CityCell | null {
    if (x < 0 || x >= this.width || y < 0 || y >= this.height) {
      return null;
    }
    return this.grid[y][x];
  }

  setCell(x: number, y: number, cell: CityCell): void {
    if (x < 0 || x >= this.width || y < 0 || y >= this.height) {
      return;
    }
    this.grid[y][x] = cell;
  }

  getCellsOfType(type: CellType): { x: number; y: number; cell: CityCell }[] {
    const cells: { x: number; y: number; cell: CityCell }[] = [];
    
    for (let y = 0; y < this.height; y++) {
      for (let x = 0; x < this.width; x++) {
        const cell = this.grid[y][x];
        if (cell && cell.type === type) {
          cells.push({ x, y, cell });
        }
      }
    }
    
    return cells;
  }

  getCellsInRadius(centerX: number, centerY: number, radius: number): { x: number; y: number; cell: CityCell }[] {
    const cells: { x: number; y: number; cell: CityCell }[] = [];
    
    for (let y = Math.max(0, centerY - radius); y < Math.min(this.height, centerY + radius + 1); y++) {
      for (let x = Math.max(0, centerX - radius); x < Math.min(this.width, centerX + radius + 1); x++) {
        const distance = Math.sqrt((x - centerX) ** 2 + (y - centerY) ** 2);
        if (distance <= radius) {
          const cell = this.grid[y][x];
          if (cell) {
            cells.push({ x, y, cell });
          }
        }
      }
    }
    
    return cells;
  }

  getAllCells(): { x: number; y: number; cell: CityCell }[] {
    const cells: { x: number; y: number; cell: CityCell }[] = [];
    
    for (let y = 0; y < this.height; y++) {
      for (let x = 0; x < this.width; x++) {
        const cell = this.grid[y][x];
        if (cell) {
          cells.push({ x, y, cell });
        }
      }
    }
    
    return cells;
  }

  private drawBuildingGraphic(ctx: CanvasRenderingContext2D, cell: CityCell, x: number, y: number): void {
    const centerX = x + this.cellSize / 2;
    const centerY = y + this.cellSize / 2;
    const size = Math.max(2, this.cellSize - 2);
    
    ctx.fillStyle = 'white';
    ctx.strokeStyle = 'black';
    ctx.lineWidth = 1;
    
    if (cell.buildingType) {
      switch (cell.buildingType) {
        case 'house':
          // Draw a small house shape
          this.drawHouse(ctx, centerX, centerY, size * 0.6);
          break;
        case 'apartment':
          // Draw a tall rectangle
          this.drawApartment(ctx, centerX, centerY, size * 0.7);
          break;
        case 'shop':
          // Draw a shop with awning
          this.drawShop(ctx, centerX, centerY, size * 0.6);
          break;
        case 'mall':
          // Draw a large building
          this.drawMall(ctx, centerX, centerY, size * 0.8);
          break;
        case 'factory':
          // Draw factory with smokestack
          this.drawFactory(ctx, centerX, centerY, size * 0.7);
          break;
        case 'power_plant':
          // Draw power plant symbol
          this.drawPowerPlant(ctx, centerX, centerY, size * 0.8);
          break;
        case 'water_tower':
          // Draw water tower
          this.drawWaterTower(ctx, centerX, centerY, size * 0.7);
          break;
        case 'police_station':
          // Draw shield symbol
          this.drawPoliceStation(ctx, centerX, centerY, size * 0.6);
          break;
        case 'fire_station':
          // Draw fire truck symbol
          this.drawFireStation(ctx, centerX, centerY, size * 0.6);
          break;
        case 'hospital':
          // Draw cross symbol
          this.drawHospital(ctx, centerX, centerY, size * 0.6);
          break;
        case 'school':
          // Draw book symbol
          this.drawSchool(ctx, centerX, centerY, size * 0.6);
          break;
        case 'small_park':
        case 'large_park':
        case 'playground':
          // Draw tree symbols
          this.drawPark(ctx, centerX, centerY, size * 0.6);
          break;
        case 'cinema':
          // Draw film reel
          this.drawCinema(ctx, centerX, centerY, size * 0.6);
          break;
        case 'stadium':
          // Draw stadium outline
          this.drawStadium(ctx, centerX, centerY, size * 0.8);
          break;
        case 'casino':
          // Draw dice symbol
          this.drawCasino(ctx, centerX, centerY, size * 0.6);
          break;
      }
    } else {
      // Draw simple symbols for zone types
      ctx.font = `${Math.max(6, this.cellSize / 2)}px Arial`;
      ctx.textAlign = 'center';
      ctx.fillStyle = 'white';
      switch (cell.type) {
        case 'residential':
          ctx.fillText('🏠', centerX, centerY + 2);
          break;
        case 'commercial':
          ctx.fillText('🏪', centerX, centerY + 2);
          break;
        case 'industrial':
          ctx.fillText('🏭', centerX, centerY + 2);
          break;
        case 'road':
          this.drawRoad(ctx, centerX, centerY, size * 0.8);
          break;
      }
    }
  }

  // Helper methods for drawing specific building types
  private drawHouse(ctx: CanvasRenderingContext2D, x: number, y: number, size: number): void {
    const w = size * 0.8;
    const h = size * 0.6;
    // House base
    ctx.fillRect(x - w/2, y - h/4, w, h/2);
    // Roof triangle
    ctx.beginPath();
    ctx.moveTo(x - w/2, y - h/4);
    ctx.lineTo(x, y - h/2);
    ctx.lineTo(x + w/2, y - h/4);
    ctx.fill();
  }

  private drawApartment(ctx: CanvasRenderingContext2D, x: number, y: number, size: number): void {
    const w = size * 0.6;
    const h = size * 0.9;
    ctx.fillRect(x - w/2, y - h/2, w, h);
    // Windows
    ctx.fillStyle = 'black';
    for (let i = 0; i < 2; i++) {
      ctx.fillRect(x - w/4 + i*w/2, y - h/4, w/8, h/8);
    }
  }

  private drawShop(ctx: CanvasRenderingContext2D, x: number, y: number, size: number): void {
    const w = size * 0.7;
    const h = size * 0.6;
    ctx.fillRect(x - w/2, y - h/4, w, h/2);
    // Awning
    ctx.fillStyle = 'red';
    ctx.fillRect(x - w/2 - 1, y - h/2, w + 2, h/4);
  }

  private drawMall(ctx: CanvasRenderingContext2D, x: number, y: number, size: number): void {
    const w = size * 0.9;
    const h = size * 0.7;
    ctx.fillRect(x - w/2, y - h/2, w, h);
    ctx.fillStyle = 'blue';
    ctx.fillRect(x - w/4, y - h/4, w/2, h/4);
  }

  private drawFactory(ctx: CanvasRenderingContext2D, x: number, y: number, size: number): void {
    const w = size * 0.8;
    const h = size * 0.6;
    ctx.fillRect(x - w/2, y - h/4, w, h/2);
    // Smokestack
    ctx.fillRect(x + w/4, y - h/2, w/8, h/2);
  }

  private drawPowerPlant(ctx: CanvasRenderingContext2D, x: number, y: number, size: number): void {
    ctx.font = `${Math.max(6, size/2)}px Arial`;
    ctx.textAlign = 'center';
    ctx.fillText('⚡', x, y + 2);
  }

  private drawWaterTower(ctx: CanvasRenderingContext2D, x: number, y: number, size: number): void {
    // Water tank
    ctx.beginPath();
    ctx.arc(x, y - size/4, size/3, 0, Math.PI * 2);
    ctx.fill();
    // Support legs
    ctx.fillRect(x - 1, y - size/4, 2, size/2);
  }

  private drawPoliceStation(ctx: CanvasRenderingContext2D, x: number, y: number, size: number): void {
    ctx.font = `${Math.max(6, size/2)}px Arial`;
    ctx.textAlign = 'center';
    ctx.fillText('🛡️', x, y + 2);
  }

  private drawFireStation(ctx: CanvasRenderingContext2D, x: number, y: number, size: number): void {
    ctx.font = `${Math.max(6, size/2)}px Arial`;
    ctx.textAlign = 'center';
    ctx.fillText('🚒', x, y + 2);
  }

  private drawHospital(ctx: CanvasRenderingContext2D, x: number, y: number, size: number): void {
    // Red cross
    ctx.fillStyle = 'red';
    const crossSize = size * 0.3;
    ctx.fillRect(x - crossSize/2, y - crossSize/4, crossSize, crossSize/2);
    ctx.fillRect(x - crossSize/4, y - crossSize/2, crossSize/2, crossSize);
  }

  private drawSchool(ctx: CanvasRenderingContext2D, x: number, y: number, size: number): void {
    ctx.font = `${Math.max(6, size/2)}px Arial`;
    ctx.textAlign = 'center';
    ctx.fillText('📚', x, y + 2);
  }

  private drawPark(ctx: CanvasRenderingContext2D, x: number, y: number, size: number): void {
    ctx.fillStyle = 'green';
    ctx.beginPath();
    ctx.arc(x, y, size/3, 0, Math.PI * 2);
    ctx.fill();
  }

  private drawCinema(ctx: CanvasRenderingContext2D, x: number, y: number, size: number): void {
    ctx.font = `${Math.max(6, size/2)}px Arial`;
    ctx.textAlign = 'center';
    ctx.fillText('🎬', x, y + 2);
  }

  private drawStadium(ctx: CanvasRenderingContext2D, x: number, y: number, size: number): void {
    ctx.strokeStyle = 'white';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(x, y, size/2, size/3, 0, 0, Math.PI * 2);
    ctx.stroke();
  }

  private drawCasino(ctx: CanvasRenderingContext2D, x: number, y: number, size: number): void {
    ctx.font = `${Math.max(6, size/2)}px Arial`;
    ctx.textAlign = 'center';
    ctx.fillText('🎲', x, y + 2);
  }

  private drawRoad(ctx: CanvasRenderingContext2D, x: number, y: number, size: number): void {
    // Draw road as gray rectangle with dashed line in center
    ctx.fillStyle = '#666666';
    const roadWidth = size * 0.8;
    const roadHeight = size * 0.8;
    ctx.fillRect(x - roadWidth/2, y - roadHeight/2, roadWidth, roadHeight);
    
    // Draw center line
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1;
    ctx.setLineDash([2, 2]);
    ctx.beginPath();
    ctx.moveTo(x, y - roadHeight/2);
    ctx.lineTo(x, y + roadHeight/2);
    ctx.stroke();
    ctx.setLineDash([]); // Reset line dash
  }

  private getCellColor(cell: CityCell): string {
    const colors = {
      empty: '#1a1a1a',
      residential: '#4ade80',
      commercial: '#60a5fa',
      industrial: '#f59e0b',
      utility: '#8b5cf6',
      park: '#22c55e',
      entertainment: '#ec4899',
      road: '#404040'
    };

    const baseColor = colors[cell.type as keyof typeof colors] || colors.empty;
    
    // Adjust opacity based on level
    if (cell.type === 'empty') {
      return baseColor;
    }
    
    const opacity = Math.min(1, 0.4 + (cell.level * 0.2));
    return baseColor + Math.floor(opacity * 255).toString(16).padStart(2, '0');
  }

  render(ctx: CanvasRenderingContext2D, canvasWidth: number, canvasHeight: number): void {
    // Calculate grid position to center it
    const gridPixelWidth = this.width * this.cellSize;
    const gridPixelHeight = this.height * this.cellSize;
    const offsetX = Math.max(0, (canvasWidth - gridPixelWidth) / 2);
    const offsetY = Math.max(0, (canvasHeight - gridPixelHeight) / 2);

    // Render grid cells
    for (let y = 0; y < this.height; y++) {
      for (let x = 0; x < this.width; x++) {
        const cell = this.grid[y][x];
        if (!cell) continue;

        const pixelX = offsetX + x * this.cellSize;
        const pixelY = offsetY + y * this.cellSize;

        // Fill cell
        ctx.fillStyle = this.getCellColor(cell);
        ctx.fillRect(pixelX, pixelY, this.cellSize, this.cellSize);

        // Draw border for non-empty cells
        if (cell.type !== 'empty') {
          ctx.strokeStyle = '#333';
          ctx.lineWidth = 0.5;
          ctx.strokeRect(pixelX, pixelY, this.cellSize, this.cellSize);
        }

        // Draw building graphics based on type and buildingType
        this.drawBuildingGraphic(ctx, cell, pixelX, pixelY);
        
        // Draw level indicator
        if (cell.level > 1) {
          ctx.fillStyle = 'white';
          ctx.font = `${Math.max(6, this.cellSize / 3)}px Arial`;
          ctx.textAlign = 'center';
          ctx.fillText(
            cell.level.toString(),
            pixelX + this.cellSize / 2,
            pixelY + this.cellSize - 2
          );
        }
      }
    }

    // Draw grid lines
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 1;
    
    // Vertical lines
    for (let x = 0; x <= this.width; x++) {
      const pixelX = offsetX + x * this.cellSize;
      ctx.beginPath();
      ctx.moveTo(pixelX, offsetY);
      ctx.lineTo(pixelX, offsetY + gridPixelHeight);
      ctx.stroke();
    }
    
    // Horizontal lines
    for (let y = 0; y <= this.height; y++) {
      const pixelY = offsetY + y * this.cellSize;
      ctx.beginPath();
      ctx.moveTo(offsetX, pixelY);
      ctx.lineTo(offsetX + gridPixelWidth, pixelY);
      ctx.stroke();
    }
  }

  renderMinimap(ctx: CanvasRenderingContext2D, x: number, y: number, size: number): void {
    const cellSize = size / Math.max(this.width, this.height);
    
    for (let gy = 0; gy < this.height; gy++) {
      for (let gx = 0; gx < this.width; gx++) {
        const cell = this.grid[gy][gx];
        if (!cell || cell.type === 'empty') continue;

        const pixelX = x + gx * cellSize;
        const pixelY = y + gy * cellSize;

        ctx.fillStyle = this.getCellColor(cell);
        ctx.fillRect(pixelX, pixelY, cellSize, cellSize);
      }
    }
  }
}
