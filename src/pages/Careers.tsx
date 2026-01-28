import { Briefcase, MapPin, Clock, ArrowLeft } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";

const jobs = [
  { title: "Frontend Developer", location: "Mumbai", type: "Full-time", dept: "Engineering" },
  { title: "Customer Support", location: "Delhi", type: "Full-time", dept: "Support" },
  { title: "Marketing Manager", location: "Bangalore", type: "Full-time", dept: "Marketing" },
  { title: "UX Designer", location: "Remote", type: "Contract", dept: "Design" },
];

const Careers = () => {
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
          <h1 className="font-heading text-4xl font-bold text-foreground mb-4">Join Our Team</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Help us revolutionize bus travel. We're always looking for talented people.
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {jobs.map((job, i) => (
            <Card key={i}>
              <CardContent className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-6">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="font-semibold text-foreground text-lg">{job.title}</h3>
                    <Badge variant="secondary">{job.dept}</Badge>
                  </div>
                  <div className="flex items-center gap-4 text-muted-foreground text-sm">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" /> {job.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" /> {job.type}
                    </span>
                  </div>
                </div>
                <Button className="bg-primary hover:bg-primary/90">Apply Now</Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Careers;
