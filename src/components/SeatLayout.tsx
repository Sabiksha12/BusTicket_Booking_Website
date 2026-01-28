import { useState } from "react";

interface Seat {
  id: string;
  status: 'available' | 'booked' | 'female';
  price: number;
}

interface SeatLayoutProps {
  selectedSeats: string[];
  onSeatSelect: (seatId: string) => void;
}

const SeatLayout = ({ selectedSeats, onSeatSelect }: SeatLayoutProps) => {
  // Generate mock seat layout for a bus
  const generateSeats = (): Seat[][] => {
    const rows: Seat[][] = [];
    const statuses: ('available' | 'booked' | 'female')[] = ['available', 'booked', 'female'];
    
    for (let i = 0; i < 10; i++) {
      const row: Seat[] = [];
      for (let j = 0; j < 4; j++) {
        const seatId = `${String.fromCharCode(65 + i)}${j + 1}`;
        const randomStatus = Math.random() > 0.7 
          ? 'booked' 
          : Math.random() > 0.8 
            ? 'female' 
            : 'available';
        row.push({
          id: seatId,
          status: randomStatus,
          price: 750 + Math.floor(Math.random() * 500),
        });
      }
      rows.push(row);
    }
    return rows;
  };

  const [seats] = useState(generateSeats());

  const handleSeatClick = (seat: Seat) => {
    if (seat.status === 'booked') return;
    onSeatSelect(seat.id);
  };

  const getSeatClass = (seat: Seat) => {
    if (selectedSeats.includes(seat.id)) return 'seat seat-selected';
    switch (seat.status) {
      case 'available': return 'seat seat-available';
      case 'booked': return 'seat seat-booked';
      case 'female': return 'seat seat-female';
      default: return 'seat seat-available';
    }
  };

  return (
    <div className="bg-card rounded-xl p-6 shadow-card">
      <h3 className="font-heading font-semibold text-lg mb-4 text-foreground">Select Seats</h3>
      
      {/* Legend */}
      <div className="flex flex-wrap gap-4 mb-6 pb-4 border-b border-border">
        <LegendItem className="seat-available" label="Available" />
        <LegendItem className="seat-booked" label="Booked" />
        <LegendItem className="seat-selected" label="Selected" />
        <LegendItem className="seat-female" label="Female" />
      </div>

      {/* Bus Layout */}
      <div className="relative">
        {/* Driver */}
        <div className="flex items-center justify-end mb-4 pb-4 border-b border-border">
          <div className="flex items-center gap-2 text-muted-foreground">
            <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center">
              🚌
            </div>
            <span className="text-sm">Driver</span>
          </div>
        </div>

        {/* Seat Grid */}
        <div className="space-y-2">
          {seats.map((row, rowIndex) => (
            <div key={rowIndex} className="flex items-center justify-center gap-2">
              {/* Left seats */}
              <div className="flex gap-2">
                {row.slice(0, 2).map((seat) => (
                  <button
                    key={seat.id}
                    onClick={() => handleSeatClick(seat)}
                    className={getSeatClass(seat)}
                    disabled={seat.status === 'booked'}
                  >
                    {seat.id}
                  </button>
                ))}
              </div>
              
              {/* Aisle */}
              <div className="w-8" />
              
              {/* Right seats */}
              <div className="flex gap-2">
                {row.slice(2).map((seat) => (
                  <button
                    key={seat.id}
                    onClick={() => handleSeatClick(seat)}
                    className={getSeatClass(seat)}
                    disabled={seat.status === 'booked'}
                  >
                    {seat.id}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const LegendItem = ({ className, label }: { className: string; label: string }) => (
  <div className="flex items-center gap-2">
    <div className={`w-6 h-6 rounded-md ${className}`} />
    <span className="text-sm text-muted-foreground">{label}</span>
  </div>
);

export default SeatLayout;
