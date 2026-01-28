import { useSearchParams, useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import FilterPanel from "@/components/FilterPanel";
import BusCard, { Bus } from "@/components/BusCard";
import LoginModal from "@/components/LoginModal";
import { useState } from "react";

// Mock data for buses
const mockBuses: Bus[] = [
  {
    id: "1",
    operator: "VRL Travels",
    type: "AC Sleeper (2+1)",
    departure: "21:30",
    arrival: "06:00",
    duration: "8h 30m",
    seatsAvailable: 23,
    rating: 4.5,
    reviews: 2341,
    price: 850,
    amenities: ["wifi", "ac", "charging"],
  },
  {
    id: "2",
    operator: "Orange Travels",
    type: "Multi-Axle AC Sleeper",
    departure: "22:00",
    arrival: "05:30",
    duration: "7h 30m",
    seatsAvailable: 8,
    rating: 4.2,
    reviews: 1856,
    price: 950,
    amenities: ["ac", "charging"],
  },
  {
    id: "3",
    operator: "SRS Travels",
    type: "AC Seater (2+2)",
    departure: "20:00",
    arrival: "04:30",
    duration: "8h 30m",
    seatsAvailable: 32,
    rating: 4.0,
    reviews: 987,
    price: 650,
    amenities: ["ac"],
  },
  {
    id: "4",
    operator: "Neeta Travels",
    type: "Volvo Multi-Axle Sleeper",
    departure: "23:00",
    arrival: "07:00",
    duration: "8h 00m",
    seatsAvailable: 5,
    rating: 4.7,
    reviews: 3421,
    price: 1200,
    amenities: ["wifi", "ac", "charging"],
  },
  {
    id: "5",
    operator: "Kallada Travels",
    type: "Non-AC Sleeper (2+1)",
    departure: "19:30",
    arrival: "04:00",
    duration: "8h 30m",
    seatsAvailable: 18,
    rating: 3.8,
    reviews: 654,
    price: 450,
    amenities: ["charging"],
  },
];

const BusList = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  const from = searchParams.get("from") || "Mumbai";
  const to = searchParams.get("to") || "Pune";
  const date = searchParams.get("date") || new Date().toISOString().split('T')[0];

  const formattedDate = new Date(date).toLocaleDateString('en-US', {
    weekday: 'long',
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });

  return (
    <div className="min-h-screen bg-background">
      <Navbar onLoginClick={() => setIsLoginOpen(true)} />
      
      {/* Route Header */}
      <div className="hero-gradient py-6">
        <div className="container mx-auto px-4">
          <button 
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-primary-foreground/80 hover:text-primary-foreground mb-4 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Search
          </button>
          <div className="flex flex-col md:flex-row md:items-center gap-4">
            <div className="flex items-center gap-3 text-primary-foreground">
              <span className="font-heading text-2xl font-bold">{from}</span>
              <ArrowRight className="w-5 h-5" />
              <span className="font-heading text-2xl font-bold">{to}</span>
            </div>
            <div className="text-primary-foreground/80">
              {formattedDate}
            </div>
          </div>
          <p className="text-primary-foreground/70 mt-2">
            {mockBuses.length} buses found
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-6">
          {/* Filters - Desktop */}
          <aside className="hidden lg:block">
            <div className="sticky top-20">
              <FilterPanel />
            </div>
          </aside>

          {/* Bus List */}
          <main className="space-y-4">
            {/* Sort Options */}
            <div className="flex items-center justify-between bg-card rounded-xl p-4 shadow-card">
              <span className="text-sm text-muted-foreground">Sort by:</span>
              <div className="flex gap-2">
                {['Departure', 'Duration', 'Price', 'Rating'].map((option) => (
                  <button
                    key={option}
                    className="px-3 py-1.5 text-sm rounded-lg bg-secondary text-secondary-foreground hover:bg-bus-red-light hover:text-primary transition-colors"
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            {/* Bus Cards */}
            <div className="space-y-4">
              {mockBuses.map((bus, index) => (
                <div key={bus.id} className="animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                  <BusCard bus={bus} />
                </div>
              ))}
            </div>
          </main>
        </div>
      </div>

      <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
    </div>
  );
};

export default BusList;
