import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import CitySimulator from "./components/CitySimulator";
import "@fontsource/inter";
import "./index.css";

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="w-full h-screen bg-gray-900 overflow-hidden">
        <CitySimulator />
      </div>
    </QueryClientProvider>
  );
}

export default App;
