import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { useCityStore } from "../../lib/stores/useCityStore";
import { X } from "lucide-react";

const buildingTypes = {
  building: [
    { id: 'house_1x1', name: 'Small House', cost: 5000, size: 1, capacity: 100, description: '1x1 basic residential building' },
    { id: 'house_2x2', name: 'Large House', cost: 12000, size: 2, capacity: 250, description: '2x2 family residential building' },
    { id: 'apartment_1x1', name: 'Small Apartment', cost: 15000, size: 1, capacity: 200, description: '1x1 high-density housing' },
    { id: 'apartment_2x2', name: 'Large Apartment', cost: 35000, size: 2, capacity: 500, description: '2x2 apartment complex' },
    { id: 'shop_1x1', name: 'Small Shop', cost: 8000, size: 1, capacity: 150, description: '1x1 small commercial building' },
    { id: 'shop_2x2', name: 'Large Shop', cost: 20000, size: 2, capacity: 400, description: '2x2 commercial building' },
    { id: 'mall', name: 'Mall', cost: 50000, size: 2, capacity: 1000, description: '2x2 large shopping center' },
    { id: 'factory_1x1', name: 'Small Factory', cost: 25000, size: 1, capacity: 300, description: '1x1 industrial building' },
    { id: 'factory_2x2', name: 'Large Factory', cost: 60000, size: 2, capacity: 800, description: '2x2 industrial complex' },
  ],
  utilities: [
    { id: 'power_plant', name: 'Power Plant', cost: 100000, description: 'Provides electricity' },
    { id: 'water_tower', name: 'Water Tower', cost: 30000, description: 'Provides water supply' },
    { id: 'police_station', name: 'Police Station', cost: 40000, description: 'Reduces crime' },
    { id: 'fire_station', name: 'Fire Station', cost: 35000, description: 'Fire protection' },
    { id: 'hospital', name: 'Hospital', cost: 80000, description: 'Healthcare services' },
    { id: 'school', name: 'School', cost: 60000, description: 'Education services' },
  ],
  parks: [
    { id: 'small_park', name: 'Small Park', cost: 10000, description: 'Increases happiness' },
    { id: 'large_park', name: 'Large Park', cost: 25000, description: 'Major happiness boost' },
    { id: 'playground', name: 'Playground', cost: 15000, description: 'Family entertainment' },
  ],
  entertainment: [
    { id: 'cinema', name: 'Cinema', cost: 40000, description: 'Entertainment venue' },
    { id: 'stadium', name: 'Stadium', cost: 200000, description: 'Sports and events' },
    { id: 'casino', name: 'Casino', cost: 150000, description: 'Adult entertainment' },
  ],
};

export default function BuildingPanel() {
  const { selectedTool, selectedBuilding, setSelectedBuilding, budget, toggleBuildingPanel } = useCityStore();

  const buildings = buildingTypes[selectedTool as keyof typeof buildingTypes] || [];

  return (
    <Card className="bg-black bg-opacity-90 text-white border-gray-700 w-80 max-h-96 overflow-y-auto">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg capitalize">
            {selectedTool?.replace('_', ' ')} Selection
          </CardTitle>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => toggleBuildingPanel(false)}
            className="text-white hover:bg-gray-700"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-2">
        {buildings.map((building) => {
          const canAfford = budget >= building.cost;
          return (
            <div
              key={building.id}
              className={`p-3 border border-gray-600 rounded-lg cursor-pointer transition-colors ${
                selectedBuilding === building.id
                  ? 'bg-blue-600 border-blue-500'
                  : canAfford
                  ? 'hover:bg-gray-700'
                  : 'opacity-50 cursor-not-allowed'
              }`}
              onClick={() => {
                if (canAfford) {
                  setSelectedBuilding(building.id);
                  toggleBuildingPanel(false); // Auto-close the panel
                }
              }}
            >
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <h3 className="font-medium">{building.name}</h3>
                  <p className="text-sm text-gray-400 mt-1">{building.description}</p>
                  {building.capacity && (
                    <p className="text-xs text-blue-300 mt-1">Capacity: {building.capacity} people</p>
                  )}
                  <p className="text-xs text-green-300">Size: {building.size || 1}x{building.size || 1}</p>
                </div>
                <div className="text-right">
                  <div className={`font-bold ${canAfford ? 'text-green-400' : 'text-red-400'}`}>
                    ${building.cost.toLocaleString()}
                  </div>
                  {!canAfford && (
                    <div className="text-xs text-red-400">
                      Insufficient funds
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
