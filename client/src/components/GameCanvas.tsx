import { forwardRef, useEffect, useRef } from "react";
import { useCityStore } from "../lib/stores/useCityStore";

interface GameCanvasProps {
  className?: string;
}

const GameCanvas = forwardRef<HTMLCanvasElement, GameCanvasProps>(
  ({ className = "" }, ref) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const { selectedTool } = useCityStore();

    useEffect(() => {
      if (canvasRef.current && ref) {
        if (typeof ref === 'function') {
          ref(canvasRef.current);
        } else {
          ref.current = canvasRef.current;
        }
      }
    }, [ref]);

    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      // Update cursor based on selected tool
      const getCursor = (tool: string | null) => {
        switch (tool) {
          case 'residential_zone':
          case 'commercial_zone':
          case 'industrial_zone':
            return 'crosshair';
          case 'building':
            return 'pointer';
          case 'demolish':
            return 'not-allowed';
          default:
            return 'default';
        }
      };

      canvas.style.cursor = getCursor(selectedTool);
    }, [selectedTool]);

    return (
      <canvas
        ref={canvasRef}
        className={`w-full h-full block ${className}`}
        style={{ 
          imageRendering: 'pixelated',
          touchAction: 'none'
        }}
      />
    );
  }
);

GameCanvas.displayName = "GameCanvas";

export default GameCanvas;
