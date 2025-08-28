import { CellType, CityCell } from "./types";

export class CityGrid {
  public readonly width: number;
  public readonly height: number;
  public readonly cellSize: number = 8;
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

  private getCellColor(cell: CityCell): string {
    const colors = {
      empty: '#1a1a1a',
      residential: '#4ade80',
      commercial: '#60a5fa',
      industrial: '#f59e0b',
      utility: '#8b5cf6',
      park: '#22c55e',
      entertainment: '#ec4899'
    };

    const baseColor = colors[cell.type] || colors.empty;
    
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

        // Draw level indicator
        if (cell.level > 1) {
          ctx.fillStyle = 'white';
          ctx.font = `${this.cellSize / 2}px Arial`;
          ctx.textAlign = 'center';
          ctx.fillText(
            cell.level.toString(),
            pixelX + this.cellSize / 2,
            pixelY + this.cellSize / 2 + 2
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
