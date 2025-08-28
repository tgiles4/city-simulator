import { CellType, CityCell } from "./types";

export class CityGrid {
  public readonly width: number;
  public readonly height: number;
  public readonly cellSize: number = 60;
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
      const buildingSize = cell.size || 1;
      const scale = buildingSize === 2 ? 1.8 : 0.6;
      
      switch (cell.buildingType) {
        case 'house_1x1':
          this.drawHouse3D(ctx, centerX, centerY, size * scale, 1);
          break;
        case 'house_2x2':
          this.drawHouse3D(ctx, centerX, centerY, size * scale, 2);
          break;
        case 'apartment_1x1':
          this.drawApartment3D(ctx, centerX, centerY, size * scale, 1);
          break;
        case 'apartment_2x2':
          this.drawApartment3D(ctx, centerX, centerY, size * scale, 2);
          break;
        case 'shop_1x1':
          this.drawShop3D(ctx, centerX, centerY, size * scale, 1);
          break;
        case 'shop_2x2':
          this.drawShop3D(ctx, centerX, centerY, size * scale, 2);
          break;
        case 'shop':
          // Draw a shop with awning
          this.drawShop(ctx, centerX, centerY, size * 0.6);
          break;
        case 'mall':
          this.drawMall3D(ctx, centerX, centerY, size * scale, 2);
          break;
        case 'factory_1x1':
          this.drawFactory3D(ctx, centerX, centerY, size * scale, 1);
          break;
        case 'factory_2x2':
          this.drawFactory3D(ctx, centerX, centerY, size * scale, 2);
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
          this.drawRoadWithConnections(ctx, cell, centerX, centerY, size * 0.8, pixelX / this.cellSize, pixelY / this.cellSize);
          break;
      }
    }
  }

  // Helper methods for drawing specific building types in 3D style
  private drawHouse3D(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, buildingSize: number): void {
    const w = size * (buildingSize === 2 ? 1.2 : 0.8);
    const h = size * (buildingSize === 2 ? 0.9 : 0.6);
    const depth = 4;
    
    // Draw shadow/depth first (bottom-right offset)
    ctx.fillStyle = '#2a2a2a';
    ctx.fillRect(x - w/2 + depth, y - h/4 + depth, w, h/2);
    
    // Main house body
    ctx.fillStyle = buildingSize === 2 ? '#8B4513' : '#CD853F'; // Different colors for sizes
    ctx.fillRect(x - w/2, y - h/4, w, h/2);
    
    // House body highlight
    ctx.fillStyle = buildingSize === 2 ? '#A0522D' : '#DEB887';
    ctx.fillRect(x - w/2, y - h/4, w/6, h/2); // Left highlight
    
    // Roof shadow
    ctx.fillStyle = '#1a1a1a';
    ctx.beginPath();
    ctx.moveTo(x - w/2 + depth, y - h/4 + depth);
    ctx.lineTo(x + depth, y - h/2 + depth);
    ctx.lineTo(x + w/2 + depth, y - h/4 + depth);
    ctx.fill();
    
    // Main roof
    ctx.fillStyle = buildingSize === 2 ? '#654321' : '#8B4513';
    ctx.beginPath();
    ctx.moveTo(x - w/2, y - h/4);
    ctx.lineTo(x, y - h/2);
    ctx.lineTo(x + w/2, y - h/4);
    ctx.fill();
    
    // Roof highlight
    ctx.fillStyle = buildingSize === 2 ? '#8B4513' : '#A0522D';
    ctx.beginPath();
    ctx.moveTo(x - w/2, y - h/4);
    ctx.lineTo(x, y - h/2);
    ctx.lineTo(x - w/4, y - h/3);
    ctx.fill();
    
    // Door and windows
    ctx.fillStyle = '#4a4a4a';
    ctx.fillRect(x - w/8, y - h/8, w/4, h/3); // Door
    
    if (buildingSize === 2) {
      // More windows for larger house
      ctx.fillRect(x - w/3, y - h/6, w/6, h/6); // Left window
      ctx.fillRect(x + w/6, y - h/6, w/6, h/6); // Right window
    } else {
      ctx.fillRect(x + w/4, y - h/6, w/8, h/8); // Single window
    }
  }

  private drawApartment3D(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, buildingSize: number): void {
    const w = size * (buildingSize === 2 ? 1.1 : 0.6);
    const h = size * (buildingSize === 2 ? 1.2 : 0.9);
    const depth = 6;
    
    // Building shadow
    ctx.fillStyle = '#2a2a2a';
    ctx.fillRect(x - w/2 + depth, y - h/2 + depth, w, h);
    
    // Main building
    ctx.fillStyle = buildingSize === 2 ? '#708090' : '#778899';
    ctx.fillRect(x - w/2, y - h/2, w, h);
    
    // Building highlights
    ctx.fillStyle = buildingSize === 2 ? '#9370DB' : '#B0C4DE';
    ctx.fillRect(x - w/2, y - h/2, w/8, h); // Left edge highlight
    ctx.fillRect(x - w/2, y - h/2, w, h/12); // Top edge highlight
    
    // Windows pattern
    ctx.fillStyle = '#FFD700';
    const windowRows = buildingSize === 2 ? 4 : 3;
    const windowCols = buildingSize === 2 ? 3 : 2;
    
    for (let row = 0; row < windowRows; row++) {
      for (let col = 0; col < windowCols; col++) {
        const windowX = x - w/3 + (col * w/(windowCols + 0.5));
        const windowY = y - h/3 + (row * h/(windowRows + 1));
        ctx.fillRect(windowX, windowY, w/12, h/15);
      }
    }
    
    // Dark window frames
    ctx.fillStyle = '#2F4F4F';
    for (let row = 0; row < windowRows; row++) {
      for (let col = 0; col < windowCols; col++) {
        const windowX = x - w/3 + (col * w/(windowCols + 0.5));
        const windowY = y - h/3 + (row * h/(windowRows + 1));
        ctx.strokeRect(windowX, windowY, w/12, h/15);
      }
    }
  }

  private drawShop3D(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, buildingSize: number): void {
    const w = size * (buildingSize === 2 ? 1.1 : 0.7);
    const h = size * (buildingSize === 2 ? 0.8 : 0.6);
    const depth = 4;
    
    // Building shadow
    ctx.fillStyle = '#2a2a2a';
    ctx.fillRect(x - w/2 + depth, y - h/4 + depth, w, h/2);
    
    // Main building
    ctx.fillStyle = buildingSize === 2 ? '#DDA0DD' : '#F0E68C';
    ctx.fillRect(x - w/2, y - h/4, w, h/2);
    
    // Building highlight
    ctx.fillStyle = buildingSize === 2 ? '#EE82EE' : '#FFFFE0';
    ctx.fillRect(x - w/2, y - h/4, w/6, h/2);
    
    // Awning shadow
    ctx.fillStyle = '#8B0000';
    ctx.fillRect(x - w/2 - 1 + depth, y - h/2 + depth, w + 2, h/4);
    
    // Awning
    ctx.fillStyle = '#DC143C';
    ctx.fillRect(x - w/2 - 1, y - h/2, w + 2, h/4);
    
    // Awning highlight
    ctx.fillStyle = '#FF6347';
    ctx.fillRect(x - w/2 - 1, y - h/2, (w + 2)/6, h/4);
    
    // Store window
    ctx.fillStyle = '#87CEEB';
    ctx.fillRect(x - w/3, y - h/8, w*0.6, h/4);
    
    // Window frame
    ctx.strokeStyle = '#4682B4';
    ctx.lineWidth = 2;
    ctx.strokeRect(x - w/3, y - h/8, w*0.6, h/4);
  }

  private drawMall3D(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, buildingSize: number): void {
    const w = size * 1.3;
    const h = size * 0.9;
    const depth = 8;
    
    // Building shadow
    ctx.fillStyle = '#1a1a1a';
    ctx.fillRect(x - w/2 + depth, y - h/2 + depth, w, h);
    
    // Main building
    ctx.fillStyle = '#4682B4';
    ctx.fillRect(x - w/2, y - h/2, w, h);
    
    // Building highlights
    ctx.fillStyle = '#6495ED';
    ctx.fillRect(x - w/2, y - h/2, w/8, h);
    ctx.fillRect(x - w/2, y - h/2, w, h/10);
    
    // Central entrance area
    ctx.fillStyle = '#00CED1';
    ctx.fillRect(x - w/4, y - h/4, w/2, h/2);
    
    // Entrance highlight
    ctx.fillStyle = '#48D1CC';
    ctx.fillRect(x - w/4, y - h/4, w/12, h/2);
    
    // Glass entrance doors
    ctx.fillStyle = '#E0FFFF';
    ctx.fillRect(x - w/8, y - h/6, w/4, h/3);
    
    // Door frames
    ctx.strokeStyle = '#2F4F4F';
    ctx.lineWidth = 2;
    ctx.strokeRect(x - w/8, y - h/6, w/4, h/3);
    
    // Mall sign area
    ctx.fillStyle = '#FFD700';
    ctx.fillRect(x - w/3, y - h/2 - h/8, w*0.66, h/6);
  }

  private drawFactory3D(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, buildingSize: number): void {
    const w = size * (buildingSize === 2 ? 1.2 : 0.8);
    const h = size * (buildingSize === 2 ? 0.8 : 0.6);
    const depth = 6;
    
    // Building shadow
    ctx.fillStyle = '#2a2a2a';
    ctx.fillRect(x - w/2 + depth, y - h/4 + depth, w, h/2);
    
    // Main building
    ctx.fillStyle = buildingSize === 2 ? '#696969' : '#808080';
    ctx.fillRect(x - w/2, y - h/4, w, h/2);
    
    // Building highlights
    ctx.fillStyle = buildingSize === 2 ? '#778899' : '#A9A9A9';
    ctx.fillRect(x - w/2, y - h/4, w/8, h/2);
    ctx.fillRect(x - w/2, y - h/4, w, h/12);
    
    // Smokestack shadow
    ctx.fillStyle = '#1a1a1a';
    const stackCount = buildingSize === 2 ? 2 : 1;
    for (let i = 0; i < stackCount; i++) {
      const stackX = x + (i - stackCount/2 + 0.5) * w/3 + depth;
      ctx.fillRect(stackX, y - h/2 + depth, w/8, h/2);
    }
    
    // Smokestacks
    ctx.fillStyle = '#2F4F4F';
    for (let i = 0; i < stackCount; i++) {
      const stackX = x + (i - stackCount/2 + 0.5) * w/3;
      ctx.fillRect(stackX, y - h/2, w/8, h/2);
      
      // Stack highlight
      ctx.fillStyle = '#708090';
      ctx.fillRect(stackX, y - h/2, w/24, h/2);
      ctx.fillStyle = '#2F4F4F';
    }
    
    // Industrial vents/details
    ctx.fillStyle = '#4682B4';
    ctx.fillRect(x - w/4, y - h/8, w/6, h/8);
    
    if (buildingSize === 2) {
      ctx.fillRect(x + w/8, y - h/8, w/6, h/8);
    }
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

  private drawRoadWithConnections(ctx: CanvasRenderingContext2D, cell: CityCell, x: number, y: number, size: number, gridX: number, gridY: number): void {
    // Check neighboring cells for road connections
    const connections = {
      north: this.getCell(gridX, gridY - 1)?.type === 'road',
      south: this.getCell(gridX, gridY + 1)?.type === 'road',
      east: this.getCell(gridX + 1, gridY)?.type === 'road',
      west: this.getCell(gridX - 1, gridY)?.type === 'road'
    };
    
    ctx.fillStyle = '#666666';
    const roadWidth = size * 0.8;
    const roadHeight = size * 0.8;
    
    // Draw base road tile
    ctx.fillRect(x - roadWidth/2, y - roadHeight/2, roadWidth, roadHeight);
    
    // Draw center lines based on connections
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.setLineDash([3, 3]);
    
    const connectionCount = Object.values(connections).filter(Boolean).length;
    
    if (connectionCount === 0) {
      // Single road tile - draw both lines
      this.drawRoadLines(ctx, x, y, roadWidth, roadHeight, true, true);
    } else if (connectionCount === 1) {
      // Dead end - draw line toward connection
      if (connections.north || connections.south) {
        this.drawRoadLines(ctx, x, y, roadWidth, roadHeight, true, false);
      } else {
        this.drawRoadLines(ctx, x, y, roadWidth, roadHeight, false, true);
      }
    } else if (connectionCount === 2) {
      // Straight road or corner
      if ((connections.north && connections.south) || (connections.east && connections.west)) {
        // Straight road
        if (connections.north && connections.south) {
          this.drawRoadLines(ctx, x, y, roadWidth, roadHeight, true, false);
        } else {
          this.drawRoadLines(ctx, x, y, roadWidth, roadHeight, false, true);
        }
      } else {
        // Corner - draw both lines
        this.drawRoadLines(ctx, x, y, roadWidth, roadHeight, true, true);
      }
    } else {
      // T-junction or crossroads - draw both lines
      this.drawRoadLines(ctx, x, y, roadWidth, roadHeight, true, true);
    }
    
    ctx.setLineDash([]); // Reset line dash
  }
  
  private drawRoadLines(ctx: CanvasRenderingContext2D, x: number, y: number, roadWidth: number, roadHeight: number, vertical: boolean, horizontal: boolean): void {
    if (vertical) {
      // Vertical center line
      ctx.beginPath();
      ctx.moveTo(x, y - roadHeight/2);
      ctx.lineTo(x, y + roadHeight/2);
      ctx.stroke();
    }
    
    if (horizontal) {
      // Horizontal center line
      ctx.beginPath();
      ctx.moveTo(x - roadWidth/2, y);
      ctx.lineTo(x + roadWidth/2, y);
      ctx.stroke();
    }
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
        if (cell.isMainCell !== false) { // Only draw on main cells or single cells
          this.drawBuildingGraphic(ctx, cell, pixelX, pixelY);
        }
        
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
