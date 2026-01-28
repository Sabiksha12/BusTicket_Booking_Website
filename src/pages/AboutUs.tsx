import { Bus, Users, Award, Shield, ArrowLeft } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const AboutUs = () => {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-12">
        <div className="mb-6">
          <Link to="/">
            <Button variant="ghost" className="gap-2">
              <ArrowLeft className="w-4 h-4" /> Back to Home
            </Button>
          </Link>
        </div>
        <div className="text-center mb-12">
          <h1 className="font-heading text-4xl font-bold text-foreground mb-4">About BusGo</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Your trusted partner for comfortable and affordable bus travel across the country.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {[
            { icon: Bus, title: "500+ Routes", desc: "Connecting cities nationwide" },
            { icon: Users, title: "1M+ Users", desc: "Happy travelers monthly" },
            { icon: Award, title: "Top Rated", desc: "4.8 average rating" },
            { icon: Shield, title: "Safe Travel", desc: "Verified operators only" },
          ].map((item, i) => (
            <Card key={i} className="text-center">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-heading text-2xl font-bold text-foreground mb-4">Our Mission</h2>
          <p className="text-muted-foreground leading-relaxed">
            At BusGo, we believe everyone deserves comfortable, reliable, and affordable travel. 
            Since our founding, we've been dedicated to revolutionizing bus travel by partnering 
            with the best operators and providing a seamless booking experience.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
