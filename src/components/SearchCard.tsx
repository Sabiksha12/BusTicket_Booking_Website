import { useState } from "react";
import { MapPin, Calendar, ArrowLeftRight, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const SearchCard = () => {
  const navigate = useNavigate();
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [date, setDate] = useState("");

  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  const formatDate = (d: Date) => d.toISOString().split('T')[0];
  const displayDate = (d: Date) => d.toLocaleDateString('en-US', { weekday: 'short', day: 'numeric', month: 'short' });

  const handleSwap = () => {
    setFrom(to);
    setTo(from);
  };

  const handleSearch = () => {
    if (from && to) {
      navigate(`/buses?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}&date=${date || formatDate(today)}`);
    }
  };

  return (
    <div className="search-card w-full max-w-4xl mx-auto animate-fade-in">
      <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr_1fr_auto] gap-4 items-end">
        {/* From */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-muted-foreground">From</label>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-primary" />
            <input
              type="text"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              placeholder="Enter pickup city"
              className="w-full pl-11 pr-4 py-3 rounded-xl border border-border bg-secondary/50 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-foreground placeholder:text-muted-foreground"
            />
          </div>
        </div>

        {/* Swap Button */}
        <button 
          onClick={handleSwap}
          className="w-10 h-10 rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground flex items-center justify-center transition-colors self-end mb-1"
        >
          <ArrowLeftRight className="w-4 h-4" />
        </button>

        {/* To */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-muted-foreground">To</label>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-primary" />
            <input
              type="text"
              value={to}
              onChange={(e) => setTo(e.target.value)}
              placeholder="Enter drop city"
              className="w-full pl-11 pr-4 py-3 rounded-xl border border-border bg-secondary/50 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-foreground placeholder:text-muted-foreground"
            />
          </div>
        </div>

        {/* Date */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-muted-foreground">Journey Date</label>
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-primary" />
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              min={formatDate(today)}
              className="w-full pl-11 pr-4 py-3 rounded-xl border border-border bg-secondary/50 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-foreground"
            />
          </div>
        </div>

        {/* Search Button */}
        <Button 
          onClick={handleSearch}
          className="h-12 px-8 bg-primary hover:bg-bus-red-dark text-primary-foreground font-semibold shadow-button rounded-xl"
        >
          <Search className="w-5 h-5 mr-2" />
          Search Buses
        </Button>
      </div>

      {/* Quick Date Selection */}
      <div className="flex gap-3 mt-4 pt-4 border-t border-border/50">
        <button 
          onClick={() => setDate(formatDate(today))}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            date === formatDate(today) 
              ? "bg-primary text-primary-foreground" 
              : "bg-secondary text-secondary-foreground hover:bg-bus-red-light hover:text-primary"
          }`}
        >
          Today, {displayDate(today)}
        </button>
        <button 
          onClick={() => setDate(formatDate(tomorrow))}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            date === formatDate(tomorrow) 
              ? "bg-primary text-primary-foreground" 
              : "bg-secondary text-secondary-foreground hover:bg-bus-red-light hover:text-primary"
          }`}
        >
          Tomorrow, {displayDate(tomorrow)}
        </button>
      </div>
    </div>
  );
};

export default SearchCard;
