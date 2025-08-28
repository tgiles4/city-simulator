import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { useCityStore } from "../../lib/stores/useCityStore";
import { Button } from "../ui/button";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { useAudio } from "../../lib/stores/useAudio";

interface MetricsChartProps {
  data: number[];
  label: string;
  color: string;
  max?: number;
}

function MetricsChart({ data, label, color, max }: MetricsChartProps) {
  const maxValue = max || Math.max(...data, 1);
  
  return (
    <div className="space-y-2">
      <div className="text-sm font-medium">{label}</div>
      <div className="flex items-end space-x-1 h-16">
        {data.slice(-20).map((value, index) => {
          const height = (value / maxValue) * 100;
          return (
            <div
              key={index}
              className="flex-1 min-w-0"
              style={{
                backgroundColor: color,
                height: `${Math.max(height, 2)}%`,
                opacity: 0.7 + (index / data.length) * 0.3
              }}
            />
          );
        })}
      </div>
      <div className="text-xs text-gray-400">Current: {data[data.length - 1] || 0}</div>
    </div>
  );
}

export default function Dashboard() {
  const { 
    population, 
    happiness, 
    budget, 
    taxIncome,
    populationHistory,
    happinessHistory,
    isPaused,
    togglePause
  } = useCityStore();
  
  const { isMuted, toggleMute } = useAudio();
  const [showDetails, setShowDetails] = useState(false);

  return (
    <Card className="bg-black bg-opacity-80 text-white border-gray-700 min-w-80">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">City Dashboard</CardTitle>
          <div className="flex space-x-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleMute}
              className="text-white hover:bg-gray-700"
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={togglePause}
              className="text-white hover:bg-gray-700"
            >
              {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Key Metrics */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <div className="text-sm text-gray-400">Population</div>
            <div className="text-2xl font-bold text-green-400">{population.toLocaleString()}</div>
          </div>
          <div className="space-y-1">
            <div className="text-sm text-gray-400">Happiness</div>
            <div className="text-2xl font-bold text-blue-400">{happiness.toFixed(1)}%</div>
          </div>
          <div className="space-y-1">
            <div className="text-sm text-gray-400">Budget</div>
            <div className="text-2xl font-bold text-yellow-400">${budget.toLocaleString()}</div>
          </div>
          <div className="space-y-1">
            <div className="text-sm text-gray-400">Tax Income</div>
            <div className="text-lg font-bold text-green-300">+${taxIncome.toLocaleString()}/mo</div>
          </div>
        </div>

        {/* Toggle for detailed view */}
        <Button
          variant="outline"
          size="sm"
          onClick={() => setShowDetails(!showDetails)}
          className="w-full bg-transparent border-gray-600 text-white hover:bg-gray-700"
        >
          {showDetails ? 'Hide Charts' : 'Show Charts'}
        </Button>

        {/* Charts */}
        {showDetails && (
          <div className="space-y-4 pt-2">
            <MetricsChart
              data={populationHistory}
              label="Population Growth"
              color="#22c55e"
            />
            <MetricsChart
              data={happinessHistory}
              label="Happiness Trend"
              color="#3b82f6"
              max={100}
            />
          </div>
        )}
      </CardContent>
    </Card>
  );
}
