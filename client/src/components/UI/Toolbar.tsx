import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import { useCityStore } from "../../lib/stores/useCityStore";
import { 
  MousePointer, 
  Home, 
  Store, 
  Factory, 
  Hammer, 
  Trash2,
  Zap,
  Trees,
  Music,
  Route
} from "lucide-react";

const tools = [
  { id: 'select', label: 'Select', icon: MousePointer },
  { id: 'residential_zone', label: 'Residential', icon: Home },
  { id: 'commercial_zone', label: 'Commercial', icon: Store },
  { id: 'industrial_zone', label: 'Industrial', icon: Factory },
  { id: 'building', label: 'Buildings', icon: Hammer },
  { id: 'utilities', label: 'Utilities', icon: Zap },
  { id: 'parks', label: 'Parks', icon: Trees },
  { id: 'entertainment', label: 'Entertainment', icon: Music },
  { id: 'roads', label: 'Roads', icon: Route },
  { id: 'demolish', label: 'Demolish', icon: Trash2 },
];

export default function Toolbar() {
  const { selectedTool, setSelectedTool, toggleBuildingPanel } = useCityStore();

  const handleToolSelect = (toolId: string) => {
    setSelectedTool(toolId);
    
    // Show building panel for building tool
    if (toolId === 'building' || toolId === 'utilities' || toolId === 'parks' || toolId === 'entertainment') {
      toggleBuildingPanel(true);
    } else {
      toggleBuildingPanel(false);
    }
  };

  return (
    <Card className="bg-black bg-opacity-80 text-white border-gray-700">
      <CardContent className="p-2">
        <div className="flex flex-wrap gap-1">
          {tools.map((tool) => {
            const Icon = tool.icon;
            return (
              <Button
                key={tool.id}
                variant={selectedTool === tool.id ? "default" : "ghost"}
                size="sm"
                onClick={() => handleToolSelect(tool.id)}
                className={`flex flex-col items-center gap-1 h-16 w-16 p-2 ${
                  selectedTool === tool.id 
                    ? "bg-blue-600 hover:bg-blue-700" 
                    : "text-white hover:bg-gray-700"
                }`}
                title={tool.label}
              >
                <Icon className="w-4 h-4" />
                <span className="text-xs leading-none">{tool.label}</span>
              </Button>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
