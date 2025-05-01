
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const roles = [
  {
    title: "For Patients",
    description: "Access your complete medical history, prescriptions, and lab reports in one place. Share your records with healthcare providers when needed.",
    features: [
      "Universal Patient ID for all services",
      "Complete medical history across providers",
      "Digital prescriptions and lab reports",
      "Selective history sharing with doctors"
    ]
  },
  {
    title: "For Doctors",
    description: "Manage patient records, create digital prescriptions, and recommend lab tests through a streamlined interface.",
    features: [
      "Search patients via Universal ID",
      "Create structured prescriptions",
      "Handwriting pad with stylus support",
      "Secure access to patient information"
    ]
  },
  {
    title: "For Laboratories",
    description: "Process test requests, manage sample collections, and deliver digital reports to patients and doctors.",
    features: [
      "View test requests from doctors",
      "Assign sample collection to employees",
      "Upload digital reports linked to Patient ID",
      "Integrated payment system"
    ]
  },
  {
    title: "For Pharmacies",
    description: "Access digital prescriptions, dispense medications, and maintain inventory records securely.",
    features: [
      "View prescriptions using Patient ID",
      "Mark medications as dispensed",
      "Use integrated payment systems",
      "Maintain digital dispensing records"
    ]
  }
];

const RoleSection = () => {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-healthcare-primary">For Every Healthcare Stakeholder</h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Our platform is designed to serve all participants in the healthcare ecosystem
            with tailored features for each role.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {roles.map((role, index) => (
            <Card key={index} className="card-hover">
              <CardHeader>
                <CardTitle className="text-xl">{role.title}</CardTitle>
                <CardDescription className="text-base">{role.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {role.features.map((feature, i) => (
                    <li key={i} className="flex items-start">
                      <div className="mr-2 mt-1 h-4 w-4 rounded-full bg-healthcare-primary/20 flex items-center justify-center">
                        <div className="h-2 w-2 rounded-full bg-healthcare-primary"></div>
                      </div>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RoleSection;
