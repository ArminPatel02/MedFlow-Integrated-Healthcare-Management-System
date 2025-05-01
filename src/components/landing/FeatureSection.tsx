
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { User, FileText, FileSearch, Search, Calendar, Settings } from "lucide-react";

const features = [
  {
    icon: User,
    title: "Universal Patient ID",
    description: "Access your medical records across all healthcare providers with a single ID"
  },
  {
    icon: FileText,
    title: "Digital Prescriptions",
    description: "Doctors can create and sign digital prescriptions with secure stylus support"
  },
  {
    icon: FileSearch,
    title: "Lab Reports",
    description: "Receive and access laboratory reports digitally through the platform"
  },
  {
    icon: Search,
    title: "Doctor Search",
    description: "Find and connect with specialized healthcare providers"
  },
  {
    icon: Calendar,
    title: "Appointments",
    description: "Schedule and manage appointments with healthcare providers"
  },
  {
    icon: Settings,
    title: "Privacy Controls",
    description: "Control who can access your medical history with smart privacy settings"
  }
];

const FeatureSection = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-healthcare-primary">Platform Features</h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Our comprehensive healthcare platform offers a range of features 
            designed for patients, doctors, laboratories, and pharmacies.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="card-hover">
              <CardHeader>
                <div className="h-12 w-12 rounded-full bg-healthcare-light flex items-center justify-center mb-4">
                  <feature.icon size={24} className="text-healthcare-primary" />
                </div>
                <CardTitle>{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">{feature.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureSection;
