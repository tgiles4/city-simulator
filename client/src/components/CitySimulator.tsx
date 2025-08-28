import { useEffect, useRef } from "react";
import GameCanvas from "./GameCanvas";
import Dashboard from "./UI/Dashboard";
import Toolbar from "./UI/Toolbar";
import BuildingPanel from "./UI/BuildingPanel";
import { useGameEngine } from "../hooks/useGameEngine";
import { useCityStore } from "../lib/stores/useCityStore";

export default function CitySimulator() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { gameEngine, isInitialized } = useGameEngine(canvasRef);
  const { selectedTool, selectedBuilding, showBuildingPanel } = useCityStore();

  useEffect(() => {
    if (!gameEngine || !isInitialized) return;

    // Start the game loop
    const gameLoop = () => {
      gameEngine.update();
      gameEngine.render();
      requestAnimationFrame(gameLoop);
    };

    requestAnimationFrame(gameLoop);
  }, [gameEngine, isInitialized]);

  return (
    <div className="relative w-full h-full flex">
      {/* Main Game Canvas */}
      <div className="flex-1 relative">
        <GameCanvas ref={canvasRef} />
        
        {/* Overlay UI */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Top UI */}
          <div className="absolute top-4 left-4 right-4 flex justify-between items-start pointer-events-auto">
            <Dashboard />
            <Toolbar />
          </div>
          
          {/* Building Panel */}
          {showBuildingPanel && (
            <div className="absolute right-4 top-20 pointer-events-auto">
              <BuildingPanel />
            </div>
          )}
          
          {/* Selected Tool Indicator */}
          {selectedTool && selectedTool !== 'select' && (
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 pointer-events-auto">
              <div className="bg-black bg-opacity-75 text-white px-4 py-2 rounded-lg">
                <div className="text-center">
                  <div className="font-bold">{selectedTool.replace('_', ' ').toUpperCase()}</div>
                  {selectedBuilding && (
                    <div className="text-sm text-gray-300 mt-1">
                      Selected: {selectedBuilding.replace('_', ' ')}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
