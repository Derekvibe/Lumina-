import { MapPin, Globe } from 'lucide-react';
import { cn } from '../../utils/cn';

interface LocationFilterProps {
  locations: string[];
  selectedLocation: string | null;
  onSelect: (location: string | null) => void;
}

export const LocationFilter = ({ locations, selectedLocation, onSelect }: LocationFilterProps) => {
  return (
    <div className="flex flex-wrap gap-3 justify-center md:justify-start">
      <button
        onClick={() => onSelect(null)}
        className={cn(
          "inline-flex items-center text-sm font-medium transition-all duration-300 px-4 py-2 rounded-full border shadow-sm",
          selectedLocation === null
            ? "border-slate-900 bg-slate-900 text-white"
            : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900"
        )}
      >
        <Globe className="h-4 w-4 mr-2" />
        All
      </button>
      {locations.map((location) => (
        <button
          key={location}
          onClick={() => onSelect(location)}
          className={cn(
            "inline-flex items-center text-sm font-medium transition-all duration-300 px-4 py-2 rounded-full border shadow-sm",
            selectedLocation === location
              ? "border-slate-900 bg-slate-900 text-white"
              : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900"
          )}
        >
          <MapPin className="h-4 w-4 mr-2" />
          {location}
        </button>
      ))}
    </div>
  );
};
