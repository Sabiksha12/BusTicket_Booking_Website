import { Bus, Gift, HelpCircle, User, Info, Phone, Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

interface NavbarProps {
  onLoginClick: () => void;
}

const Navbar = ({ onLoginClick }: NavbarProps) => {
  return (
    <nav className="sticky top-0 z-50 glass-effect border-b border-border/50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 hero-gradient rounded-xl flex items-center justify-center">
              <Bus className="w-6 h-6 text-primary-foreground" />
            </div>
            <span className="font-heading font-bold text-xl text-foreground">
              Bus<span className="text-primary">Go</span>
            </span>
          </Link>

          {/* Navigation Links - Desktop */}
          <div className="hidden md:flex items-center gap-1">
            <Link to="/offers">
              <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                <Gift className="w-4 h-4 mr-2" />
                Offers
              </Button>
            </Link>
            <Link to="/help">
              <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                <HelpCircle className="w-4 h-4 mr-2" />
                Help
              </Button>
            </Link>
            <Link to="/about">
              <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                <Info className="w-4 h-4 mr-2" />
                About Us
              </Button>
            </Link>
            <Link to="/contact">
              <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                <Phone className="w-4 h-4 mr-2" />
                Contact
              </Button>
            </Link>
            <Link to="/careers">
              <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                <Briefcase className="w-4 h-4 mr-2" />
                Careers
              </Button>
            </Link>
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-2">
            <Button 
              onClick={onLoginClick}
              className="bg-primary hover:bg-bus-red-dark text-primary-foreground shadow-button"
            >
              <User className="w-4 h-4 mr-2" />
              Login
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
