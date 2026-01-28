import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, MapPin, Star, Wifi, Snowflake, Plug } from "lucide-react";
import Navbar from "@/components/Navbar";
import StepIndicator from "@/components/StepIndicator";
import SeatLayout from "@/components/SeatLayout";
import LoginModal from "@/components/LoginModal";
import { Button } from "@/components/ui/button";

const steps = [
  { id: 1, label: "Select Seats" },
  { id: 2, label: "Passenger Info" },
  { id: 3, label: "Confirm" },
];

const busDetails = {
  operator: "VRL Travels",
  type: "AC Sleeper (2+1)",
  rating: 4.5,
  reviews: 2341,
  route: "Mumbai → Pune",
  departure: "21:30",
  arrival: "06:00",
  duration: "8h 30m",
  amenities: ["wifi", "ac", "charging"],
  boardingPoints: ["Dadar", "Thane", "Vashi"],
  droppingPoints: ["Pune Station", "Hinjewadi", "Wakad"],
};

const SeatSelection = () => {
  const { busId } = useParams();
  const navigate = useNavigate();
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  const [boardingPoint, setBoardingPoint] = useState("");
  const [droppingPoint, setDroppingPoint] = useState("");

  const pricePerSeat = 850;
  const totalPrice = selectedSeats.length * pricePerSeat;

  const handleSeatSelect = (seatId: string) => {
    setSelectedSeats(prev => 
      prev.includes(seatId) 
        ? prev.filter(id => id !== seatId)
        : [...prev, seatId]
    );
  };

  const handleContinue = () => {
    if (selectedSeats.length > 0) {
      navigate('/booking-confirmation', {
        state: {
          busDetails,
          selectedSeats,
          boardingPoint,
          droppingPoint,
          totalPrice,
        }
      });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar onLoginClick={() => setIsLoginOpen(true)} />
      
      {/* Header */}
      <div className="bg-secondary py-4 border-b border-border">
        <div className="container mx-auto px-4">
          <button 
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-4 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Bus List
          </button>
          <StepIndicator steps={steps} currentStep={1} />
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-6">
          {/* Left - Seat Layout */}
          <div className="space-y-6">
            <SeatLayout 
              selectedSeats={selectedSeats}
              onSeatSelect={handleSeatSelect}
            />

            {/* Boarding & Dropping Points */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-card rounded-xl p-4 shadow-card">
                <h4 className="font-medium text-foreground mb-3 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-primary" />
                  Boarding Point
                </h4>
                <div className="space-y-2">
                  {busDetails.boardingPoints.map((point) => (
                    <label key={point} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="boarding"
                        value={point}
                        checked={boardingPoint === point}
                        onChange={(e) => setBoardingPoint(e.target.value)}
                        className="w-4 h-4 text-primary border-border focus:ring-primary"
                      />
                      <span className="text-sm text-muted-foreground">{point}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="bg-card rounded-xl p-4 shadow-card">
                <h4 className="font-medium text-foreground mb-3 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-seat-available" />
                  Dropping Point
                </h4>
                <div className="space-y-2">
                  {busDetails.droppingPoints.map((point) => (
                    <label key={point} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="dropping"
                        value={point}
                        checked={droppingPoint === point}
                        onChange={(e) => setDroppingPoint(e.target.value)}
                        className="w-4 h-4 text-primary border-border focus:ring-primary"
                      />
                      <span className="text-sm text-muted-foreground">{point}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right - Bus Details & Summary */}
          <div className="space-y-4">
            {/* Bus Details */}
            <div className="bg-card rounded-xl p-6 shadow-card">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-heading font-semibold text-lg text-foreground">{busDetails.operator}</h3>
                  <p className="text-sm text-muted-foreground">{busDetails.type}</p>
                </div>
                <div className="flex items-center gap-1 bg-seat-available/10 text-seat-available px-2 py-1 rounded-lg">
                  <Star className="w-4 h-4 fill-current" />
                  <span className="font-semibold text-sm">{busDetails.rating}</span>
                </div>
              </div>

              <div className="flex items-center gap-4 py-4 border-y border-border">
                <div className="text-center">
                  <div className="font-heading text-xl font-bold text-foreground">{busDetails.departure}</div>
                  <div className="text-xs text-muted-foreground">Departure</div>
                </div>
                <div className="flex-1 text-center text-muted-foreground text-sm">
                  {busDetails.duration}
                </div>
                <div className="text-center">
                  <div className="font-heading text-xl font-bold text-foreground">{busDetails.arrival}</div>
                  <div className="text-xs text-muted-foreground">Arrival</div>
                </div>
              </div>

              {/* Amenities */}
              <div className="flex items-center gap-4 mt-4">
                {busDetails.amenities.includes('wifi') && (
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <Wifi className="w-4 h-4" />
                    <span className="text-xs">WiFi</span>
                  </div>
                )}
                {busDetails.amenities.includes('ac') && (
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <Snowflake className="w-4 h-4" />
                    <span className="text-xs">AC</span>
                  </div>
                )}
                {busDetails.amenities.includes('charging') && (
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <Plug className="w-4 h-4" />
                    <span className="text-xs">Charging</span>
                  </div>
                )}
              </div>
            </div>

            {/* Booking Summary */}
            <div className="bg-card rounded-xl p-6 shadow-card sticky top-20">
              <h3 className="font-heading font-semibold text-lg mb-4 text-foreground">Booking Summary</h3>
              
              {selectedSeats.length > 0 ? (
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Selected Seats</span>
                    <span className="font-medium text-foreground">{selectedSeats.join(', ')}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Price per seat</span>
                    <span className="text-foreground">₹{pricePerSeat}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Number of seats</span>
                    <span className="text-foreground">{selectedSeats.length}</span>
                  </div>
                  <div className="border-t border-border pt-3 flex justify-between">
                    <span className="font-semibold text-foreground">Total Amount</span>
                    <span className="font-heading text-xl font-bold text-primary">₹{totalPrice}</span>
                  </div>

                  <Button 
                    onClick={handleContinue}
                    className="w-full h-12 bg-primary hover:bg-bus-red-dark text-primary-foreground font-semibold shadow-button rounded-xl mt-4"
                  >
                    Continue to Book
                  </Button>
                </div>
              ) : (
                <p className="text-center text-muted-foreground py-4">
                  Select seats to see the fare
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
    </div>
  );
};

export default SeatSelection;
