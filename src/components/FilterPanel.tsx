import { useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";

interface FilterPanelProps {
  onFilterChange?: (filters: Filters) => void;
}

interface Filters {
  busTypes: string[];
  priceRange: number[];
  departureTime: string[];
}

const FilterPanel = ({ onFilterChange }: FilterPanelProps) => {
  const [busTypes, setBusTypes] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState([200, 2000]);
  const [departureTime, setDepartureTime] = useState<string[]>([]);

  const handleBusTypeChange = (type: string, checked: boolean) => {
    const updated = checked 
      ? [...busTypes, type] 
      : busTypes.filter(t => t !== type);
    setBusTypes(updated);
  };

  const handleDepartureChange = (time: string, checked: boolean) => {
    const updated = checked 
      ? [...departureTime, time] 
      : departureTime.filter(t => t !== time);
    setDepartureTime(updated);
  };

  return (
    <div className="filter-card space-y-6">
      <h3 className="font-heading font-semibold text-lg text-foreground">Filters</h3>

      {/* Bus Type */}
      <div className="space-y-3">
        <h4 className="font-medium text-sm text-foreground">Bus Type</h4>
        <div className="space-y-2">
          {['AC Sleeper', 'AC Seater', 'Non-AC Sleeper', 'Non-AC Seater'].map((type) => (
            <label key={type} className="flex items-center gap-2 cursor-pointer group">
              <Checkbox 
                checked={busTypes.includes(type)}
                onCheckedChange={(checked) => handleBusTypeChange(type, checked as boolean)}
                className="border-border data-[state=checked]:bg-primary data-[state=checked]:border-primary"
              />
              <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                {type}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div className="space-y-3">
        <h4 className="font-medium text-sm text-foreground">Price Range</h4>
        <div className="px-2">
          <Slider
            value={priceRange}
            onValueChange={setPriceRange}
            min={200}
            max={3000}
            step={100}
            className="w-full"
          />
          <div className="flex justify-between mt-2 text-sm text-muted-foreground">
            <span>₹{priceRange[0]}</span>
            <span>₹{priceRange[1]}</span>
          </div>
        </div>
      </div>

      {/* Departure Time */}
      <div className="space-y-3">
        <h4 className="font-medium text-sm text-foreground">Departure Time</h4>
        <div className="space-y-2">
          {[
            { label: 'Morning', time: '6AM - 12PM' },
            { label: 'Afternoon', time: '12PM - 6PM' },
            { label: 'Evening', time: '6PM - 12AM' },
            { label: 'Night', time: '12AM - 6AM' },
          ].map(({ label, time }) => (
            <label key={label} className="flex items-center gap-2 cursor-pointer group">
              <Checkbox 
                checked={departureTime.includes(label)}
                onCheckedChange={(checked) => handleDepartureChange(label, checked as boolean)}
                className="border-border data-[state=checked]:bg-primary data-[state=checked]:border-primary"
              />
              <div className="flex flex-col">
                <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                  {label}
                </span>
                <span className="text-xs text-muted-foreground">{time}</span>
              </div>
            </label>
          ))}
        </div>
      </div>

      {/* Reset Button */}
      <button 
        onClick={() => {
          setBusTypes([]);
          setPriceRange([200, 2000]);
          setDepartureTime([]);
        }}
        className="text-sm text-primary hover:underline"
      >
        Reset All Filters
      </button>
    </div>
  );
};

export default FilterPanel;
