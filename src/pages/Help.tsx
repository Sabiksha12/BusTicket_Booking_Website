import { HelpCircle, CreditCard, Calendar, Shield, MessageCircle, ArrowLeft } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const faqs = [
  { q: "How do I book a bus ticket?", a: "Simply search for your route, select a bus, choose your seats, and confirm your booking." },
  { q: "Can I cancel my booking?", a: "Yes, you can cancel up to 2 hours before departure. Refund policies vary by operator." },
  { q: "How do I get my ticket?", a: "Your e-ticket will be sent to your email and phone. Show it to the bus conductor." },
  { q: "Is my payment secure?", a: "Yes, all payments are processed through secure, encrypted channels." },
  { q: "What if my bus is delayed?", a: "You'll receive real-time updates via SMS. Contact support for assistance." },
];

const topics = [
  { icon: CreditCard, title: "Payments", desc: "Payment methods & refunds" },
  { icon: Calendar, title: "Bookings", desc: "Manage your trips" },
  { icon: Shield, title: "Safety", desc: "Travel safety info" },
  { icon: MessageCircle, title: "Support", desc: "Get help from us" },
];

const Help = () => {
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
          <h1 className="font-heading text-4xl font-bold text-foreground mb-4">Help Center</h1>
          <p className="text-muted-foreground text-lg">How can we help you today?</p>
        </div>

        <div className="grid md:grid-cols-4 gap-4 mb-12">
          {topics.map((item, i) => (
            <Card key={i} className="cursor-pointer hover:border-primary transition-colors">
              <CardContent className="text-center pt-6">
                <item.icon className="w-8 h-8 text-primary mx-auto mb-3" />
                <h3 className="font-semibold text-foreground">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="max-w-2xl mx-auto">
          <h2 className="font-heading text-2xl font-bold text-foreground mb-6 text-center">
            Frequently Asked Questions
          </h2>
          <Accordion type="single" collapsible className="space-y-2">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="border rounded-lg px-4">
                <AccordionTrigger className="text-left">{faq.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{faq.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </div>
  );
};

export default Help;
