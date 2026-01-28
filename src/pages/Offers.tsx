import { Tag, Percent, Clock, ArrowLeft } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";

const offers = [
  { code: "FIRST50", discount: "50% OFF", desc: "First time user discount", max: "Up to ₹200", expires: "Valid till Jan 31" },
  { code: "WEEKEND25", discount: "25% OFF", desc: "Weekend travel special", max: "Up to ₹150", expires: "Valid on Sat-Sun" },
  { code: "SLEEPER100", discount: "₹100 OFF", desc: "On all sleeper buses", max: "Min booking ₹500", expires: "Limited time" },
  { code: "SUMMER20", discount: "20% OFF", desc: "Summer vacation sale", max: "Up to ₹300", expires: "Valid till Mar 31" },
];

const Offers = () => {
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
          <h1 className="font-heading text-4xl font-bold text-foreground mb-4">Offers & Deals</h1>
          <p className="text-muted-foreground text-lg">Save more on your bus bookings</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {offers.map((offer, i) => (
            <Card key={i} className="overflow-hidden border-2 hover:border-primary transition-colors">
              <div className="bg-primary/10 px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Percent className="w-5 h-5 text-primary" />
                  <span className="font-bold text-primary text-xl">{offer.discount}</span>
                </div>
                <Badge className="bg-primary">{offer.code}</Badge>
              </div>
              <CardContent className="pt-4">
                <h3 className="font-semibold text-foreground mb-1">{offer.desc}</h3>
                <p className="text-muted-foreground text-sm mb-3">{offer.max}</p>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground text-xs flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {offer.expires}
                  </span>
                  <Button size="sm" variant="outline" className="text-primary border-primary hover:bg-primary/10">
                    Copy Code
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Offers;
