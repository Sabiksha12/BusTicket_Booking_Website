import { useLocation, useNavigate } from "react-router-dom";
import { CheckCircle, Calendar, MapPin, Clock, Bus, Download, Home } from "lucide-react";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import LoginModal from "@/components/LoginModal";

const BookingConfirmation = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  // Get booking details from navigation state or use defaults
  const {
    busDetails = {
      operator: "VRL Travels",
      type: "AC Sleeper (2+1)",
      route: "Mumbai → Pune",
      departure: "21:30",
      arrival: "06:00",
    },
    selectedSeats = ["A1", "A2"],
    boardingPoint = "Dadar",
    droppingPoint = "Pune Station",
    totalPrice = 1700,
  } = location.state || {};

  const bookingId = `BG${Date.now().toString().slice(-8)}`;
  const journeyDate = new Date();
  journeyDate.setDate(journeyDate.getDate() + 1);

  return (
    <div className="min-h-screen bg-background">
      <Navbar onLoginClick={() => setIsLoginOpen(true)} />

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto">
          {/* Success Banner */}
          <div className="text-center mb-8 animate-fade-in">
            <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-seat-available/10 flex items-center justify-center">
              <CheckCircle className="w-12 h-12 text-seat-available" />
            </div>
            <h1 className="font-heading text-3xl font-bold text-foreground mb-2">
              Booking Confirmed!
            </h1>
            <p className="text-muted-foreground">
              Your seat has been booked successfully. Have a safe journey!
            </p>
          </div>

          {/* Booking Details Card */}
          <div className="bg-card rounded-2xl shadow-elevated overflow-hidden animate-fade-in" style={{ animationDelay: '0.1s' }}>
            {/* Header */}
            <div className="hero-gradient p-6 text-primary-foreground">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-primary-foreground/70 text-sm">Booking ID</p>
                  <p className="font-heading text-xl font-bold">{bookingId}</p>
                </div>
                <div className="px-3 py-1.5 bg-primary-foreground/20 rounded-full text-sm font-medium">
                  Booked (Demo)
                </div>
              </div>
            </div>

            {/* Journey Details */}
            <div className="p-6 space-y-6">
              {/* Bus Info */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-bus-red-light flex items-center justify-center">
                  <Bus className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-heading font-semibold text-lg text-foreground">
                    {busDetails.operator}
                  </h3>
                  <p className="text-sm text-muted-foreground">{busDetails.type}</p>
                </div>
              </div>

              {/* Route */}
              <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-4 py-4 border-y border-border">
                <div>
                  <div className="flex items-center gap-2 text-muted-foreground mb-1">
                    <MapPin className="w-4 h-4 text-primary" />
                    <span className="text-sm">Boarding</span>
                  </div>
                  <p className="font-semibold text-foreground">{boardingPoint}</p>
                  <p className="text-2xl font-heading font-bold text-foreground">{busDetails.departure}</p>
                </div>
                <div className="flex flex-col items-center">
                  <div className="w-8 h-px bg-border" />
                  <Clock className="w-4 h-4 text-muted-foreground my-2" />
                  <div className="w-8 h-px bg-border" />
                </div>
                <div className="text-right">
                  <div className="flex items-center justify-end gap-2 text-muted-foreground mb-1">
                    <span className="text-sm">Dropping</span>
                    <MapPin className="w-4 h-4 text-seat-available" />
                  </div>
                  <p className="font-semibold text-foreground">{droppingPoint}</p>
                  <p className="text-2xl font-heading font-bold text-foreground">{busDetails.arrival}</p>
                </div>
              </div>

              {/* Journey Date */}
              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-primary" />
                <div>
                  <p className="text-sm text-muted-foreground">Journey Date</p>
                  <p className="font-semibold text-foreground">
                    {journeyDate.toLocaleDateString('en-US', {
                      weekday: 'long',
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric'
                    })}
                  </p>
                </div>
              </div>

              {/* Seats */}
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded bg-primary/10 flex items-center justify-center">
                  <span className="text-xs font-bold text-primary">{selectedSeats.length}</span>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Seat Numbers</p>
                  <p className="font-semibold text-foreground">{selectedSeats.join(', ')}</p>
                </div>
              </div>

              {/* Total */}
              <div className="bg-secondary/50 rounded-xl p-4 flex items-center justify-between">
                <span className="text-muted-foreground">Total Amount</span>
                <span className="font-heading text-2xl font-bold text-primary">₹{totalPrice}</span>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4 mt-8 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <Button 
              variant="outline"
              className="flex-1 h-12 rounded-xl"
            >
              <Download className="w-4 h-4 mr-2" />
              Download Ticket
            </Button>
            <Button 
              onClick={() => navigate('/')}
              className="flex-1 h-12 bg-primary hover:bg-bus-red-dark text-primary-foreground font-semibold shadow-button rounded-xl"
            >
              <Home className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </div>

          {/* Note */}
          <p className="text-center text-sm text-muted-foreground mt-6">
            This is a demo booking. No actual payment was processed.
          </p>
        </div>
      </div>

      <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
    </div>
  );
};

export default BookingConfirmation;
