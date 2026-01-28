import { Star, Clock, Wifi, Snowflake, Plug } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

export interface Bus {
  id: string;
  operator: string;
  type: string;
  departure: string;
  arrival: string;
  duration: string;
  seatsAvailable: number;
  rating: number;
  reviews: number;
  price: number;
  amenities: string[];
}

interface BusCardProps {
  bus: Bus;
}

const BusCard = ({ bus }: BusCardProps) => {
  const navigate = useNavigate();

  const handleViewSeats = () => {
    navigate(`/select-seats/${bus.id}`);
  };

  const getAmenityIcon = (amenity: string) => {
    switch (amenity) {
      case 'wifi': return <Wifi className="w-4 h-4" />;
      case 'ac': return <Snowflake className="w-4 h-4" />;
      case 'charging': return <Plug className="w-4 h-4" />;
      default: return null;
    }
  };

  return (
    <div className="bus-card">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Bus Info */}
        <div className="flex-1">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="font-heading font-semibold text-lg text-foreground">{bus.operator}</h3>
              <p className="text-sm text-muted-foreground">{bus.type}</p>
            </div>
            <div className="flex items-center gap-1 bg-seat-available/10 text-seat-available px-2 py-1 rounded-lg">
              <Star className="w-4 h-4 fill-current" />
              <span className="font-semibold text-sm">{bus.rating}</span>
              <span className="text-xs text-muted-foreground">({bus.reviews})</span>
            </div>
          </div>

          {/* Time & Duration */}
          <div className="flex items-center gap-4 mt-4">
            <div className="text-center">
              <div className="font-heading text-xl font-bold text-foreground">{bus.departure}</div>
              <div className="text-xs text-muted-foreground">Departure</div>
            </div>
            <div className="flex-1 flex items-center gap-2">
              <div className="h-px flex-1 bg-border" />
              <div className="flex items-center gap-1 text-muted-foreground text-sm">
                <Clock className="w-4 h-4" />
                {bus.duration}
              </div>
              <div className="h-px flex-1 bg-border" />
            </div>
            <div className="text-center">
              <div className="font-heading text-xl font-bold text-foreground">{bus.arrival}</div>
              <div className="text-xs text-muted-foreground">Arrival</div>
            </div>
          </div>

          {/* Amenities */}
          <div className="flex items-center gap-3 mt-3">
            {bus.amenities.map((amenity) => (
              <div key={amenity} className="flex items-center gap-1 text-muted-foreground">
                {getAmenityIcon(amenity)}
                <span className="text-xs capitalize">{amenity}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Price & Action */}
        <div className="flex md:flex-col items-center md:items-end gap-4 border-t md:border-t-0 md:border-l border-border pt-4 md:pt-0 md:pl-6">
          <div className="text-right">
            <div className="text-sm text-muted-foreground">Starting from</div>
            <div className="font-heading text-2xl font-bold text-primary">₹{bus.price}</div>
          </div>
          <div className="flex flex-col items-end gap-2">
            <span className={`text-sm font-medium ${bus.seatsAvailable < 10 ? 'text-destructive' : 'text-seat-available'}`}>
              {bus.seatsAvailable} seats left
            </span>
            <Button 
              onClick={handleViewSeats}
              className="bg-primary hover:bg-bus-red-dark text-primary-foreground shadow-button"
            >
              View Seats
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BusCard;
