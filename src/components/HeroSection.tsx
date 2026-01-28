import SearchCard from "./SearchCard";

const HeroSection = () => {
  return (
    <section className="relative min-h-[500px] hero-gradient overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-64 h-64 rounded-full bg-primary-foreground blur-3xl" />
        <div className="absolute bottom-10 right-20 w-80 h-80 rounded-full bg-primary-foreground blur-3xl" />
      </div>

      {/* Content */}
      <div className="relative container mx-auto px-4 py-16">
        <div className="text-center text-primary-foreground mb-10">
          <h1 className="font-heading text-4xl md:text-5xl font-bold mb-4 animate-fade-in">
            Book Bus Tickets Online
          </h1>
          <p className="text-lg md:text-xl text-primary-foreground/80 max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: '0.1s' }}>
            Find the best deals on bus tickets across 10,000+ routes. Safe, reliable, and hassle-free travel.
          </p>
        </div>

        {/* Search Card */}
        <SearchCard />

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 max-w-3xl mx-auto">
          <StatItem value="10K+" label="Routes" />
          <StatItem value="2M+" label="Happy Travelers" />
          <StatItem value="500+" label="Bus Operators" />
          <StatItem value="24/7" label="Customer Support" />
        </div>
      </div>

      {/* Wave Shape */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="hsl(var(--background))"/>
        </svg>
      </div>
    </section>
  );
};

const StatItem = ({ value, label }: { value: string; label: string }) => (
  <div className="text-center text-primary-foreground animate-fade-in" style={{ animationDelay: '0.2s' }}>
    <div className="font-heading text-2xl md:text-3xl font-bold">{value}</div>
    <div className="text-sm text-primary-foreground/70">{label}</div>
  </div>
);

export default HeroSection;
