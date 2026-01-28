import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import LoginModal from "@/components/LoginModal";
import { Shield, Clock, CreditCard, Headphones } from "lucide-react";

const Index = () => {
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <Navbar onLoginClick={() => setIsLoginOpen(true)} />
      <HeroSection />
      
      {/* Features Section */}
      <section className="py-16 container mx-auto px-4">
        <h2 className="font-heading text-3xl font-bold text-center mb-12 text-foreground">
          Why Choose <span className="text-primary">BusGo</span>?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <FeatureCard 
            icon={<Shield className="w-8 h-8" />}
            title="Safe Travel"
            description="All buses are sanitized and follow safety protocols"
          />
          <FeatureCard 
            icon={<Clock className="w-8 h-8" />}
            title="Instant Booking"
            description="Book your tickets in less than 60 seconds"
          />
          <FeatureCard 
            icon={<CreditCard className="w-8 h-8" />}
            title="Best Prices"
            description="Guaranteed lowest prices on all routes"
          />
          <FeatureCard 
            icon={<Headphones className="w-8 h-8" />}
            title="24/7 Support"
            description="Round the clock customer assistance"
          />
        </div>
      </section>

      {/* Popular Routes */}
      <section className="py-16 bg-secondary/50">
        <div className="container mx-auto px-4">
          <h2 className="font-heading text-3xl font-bold text-center mb-12 text-foreground">
            Popular Routes
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <RouteCard from="Mumbai" to="Pune" price={350} />
            <RouteCard from="Delhi" to="Jaipur" price={450} />
            <RouteCard from="Bangalore" to="Chennai" price={750} />
            <RouteCard from="Hyderabad" to="Vijayawada" price={550} />
            <RouteCard from="Ahmedabad" to="Surat" price={280} />
            <RouteCard from="Kolkata" to="Bhubaneswar" price={650} />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-heading font-bold text-xl mb-4">BusGo</h3>
              <p className="text-background/70 text-sm">
                India's most trusted bus booking platform with 10,000+ routes and 2M+ happy travelers.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-background/70">
                <li><Link to="/about" className="hover:text-background transition-colors">About Us</Link></li>
                <li><Link to="/contact" className="hover:text-background transition-colors">Contact</Link></li>
                <li><Link to="/careers" className="hover:text-background transition-colors">Careers</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-background/70">
                <li><Link to="/help" className="hover:text-background transition-colors">Help Center</Link></li>
                <li><a href="#" className="hover:text-background transition-colors">Cancellation Policy</a></li>
                <li><a href="#" className="hover:text-background transition-colors">Terms & Conditions</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact Us</h4>
              <ul className="space-y-2 text-sm text-background/70">
                <li>support@busgo.com</li>
                <li>1800-XXX-XXXX (Toll Free)</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-background/20 mt-8 pt-8 text-center text-sm text-background/50">
            © 2024 BusGo. All rights reserved.
          </div>
        </div>
      </footer>

      <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
    </div>
  );
};

const FeatureCard = ({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) => (
  <div className="bg-card rounded-xl p-6 text-center shadow-card hover:shadow-elevated transition-shadow">
    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-bus-red-light flex items-center justify-center text-primary">
      {icon}
    </div>
    <h3 className="font-heading font-semibold text-lg mb-2 text-foreground">{title}</h3>
    <p className="text-sm text-muted-foreground">{description}</p>
  </div>
);

const RouteCard = ({ from, to, price }: { from: string; to: string; price: number }) => (
  <div className="bus-card flex items-center justify-between cursor-pointer hover:border-primary/50 transition-colors">
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-full bg-bus-red-light flex items-center justify-center text-primary font-bold">
        {from[0]}
      </div>
      <div>
        <div className="font-medium text-foreground">{from} → {to}</div>
        <div className="text-sm text-muted-foreground">Daily buses available</div>
      </div>
    </div>
    <div className="text-right">
      <div className="text-xs text-muted-foreground">Starting from</div>
      <div className="font-heading font-bold text-primary">₹{price}</div>
    </div>
  </div>
);

export default Index;
