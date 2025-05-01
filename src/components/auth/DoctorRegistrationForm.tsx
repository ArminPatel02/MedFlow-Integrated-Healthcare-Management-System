
import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "@/components/ui/use-toast";

const specializations = [
  "General Physician",
  "Cardiologist",
  "Dermatologist",
  "Neurologist",
  "Pediatrician",
  "Orthopedic Surgeon",
  "Gynecologist",
  "ENT Specialist",
  "Ophthalmologist",
  "Psychiatrist",
];

const DoctorRegistrationForm = () => {
  const { register } = useAuth();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    specialization: "",
    experience: "",
    licenseNumber: "",
    hospital: "",
    clinicAddress: "",
  });
  const [documents, setDocuments] = useState<{
    license?: File;
    idProof?: File;
  }>({});
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, files } = e.target;
    if (files && files.length > 0) {
      setDocuments((prev) => ({ ...prev, [name]: files[0] }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Validate required documents
    if (!documents.license || !documents.idProof) {
      toast({
        title: "Required documents missing",
        description: "Please upload your medical license and ID proof",
        variant: "destructive",
      });
      setIsLoading(false);
      return;
    }
    
    try {
      // In a real app, we would upload documents and get URLs
      await register({
        name: formData.name,
        phone: formData.phone,
        email: formData.email
      }, "doctor");
      
      toast({
        title: "Registration submitted",
        description: "Your application is under review. We'll notify you once approved.",
      });
    } catch (error) {
      toast({
        title: "Registration failed",
        description: "There was a problem with your registration",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-4">
        <h3 className="text-lg font-medium">Personal Information</h3>
        
        <div className="space-y-2">
          <Label htmlFor="name">Full Name</Label>
          <Input
            id="name"
            name="name"
            placeholder="Dr. Full Name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="phone">Phone Number</Label>
          <Input
            id="phone"
            name="phone"
            type="tel"
            placeholder="Enter your phone number"
            value={formData.phone}
            onChange={handleChange}
            required
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-medium">Professional Information</h3>
        
        <div className="space-y-2">
          <Label htmlFor="specialization">Specialization</Label>
          <Select 
            onValueChange={(value) => handleSelectChange("specialization", value)} 
            value={formData.specialization}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select specialization" />
            </SelectTrigger>
            <SelectContent>
              {specializations.map((spec) => (
                <SelectItem key={spec} value={spec}>{spec}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="experience">Years of Experience</Label>
          <Input
            id="experience"
            name="experience"
            type="number"
            min="0"
            placeholder="Years of experience"
            value={formData.experience}
            onChange={handleChange}
            required
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="licenseNumber">Medical License Number</Label>
          <Input
            id="licenseNumber"
            name="licenseNumber"
            placeholder="Enter your license number"
            value={formData.licenseNumber}
            onChange={handleChange}
            required
          />
        </div>
      </div>
      
      <div className="space-y-4">
        <h3 className="text-lg font-medium">Practice Information</h3>
        
        <div className="space-y-2">
          <Label htmlFor="hospital">Hospital/Clinic Name</Label>
          <Input
            id="hospital"
            name="hospital"
            placeholder="Enter hospital or clinic name"
            value={formData.hospital}
            onChange={handleChange}
            required
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="clinicAddress">Clinic/Hospital Address</Label>
          <Textarea
            id="clinicAddress"
            name="clinicAddress"
            placeholder="Enter full address"
            value={formData.clinicAddress}
            onChange={handleChange}
            required
          />
        </div>
      </div>
      
      <div className="space-y-4">
        <h3 className="text-lg font-medium">Documents</h3>
        
        <div className="space-y-2">
          <Label htmlFor="license">Medical License (PDF/Image)</Label>
          <Input
            id="license"
            name="license"
            type="file"
            accept=".pdf,.jpg,.jpeg,.png"
            onChange={handleFileChange}
            required
          />
          <p className="text-sm text-muted-foreground mt-1">Upload your medical practice license</p>
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="idProof">ID Proof (PDF/Image)</Label>
          <Input
            id="idProof"
            name="idProof"
            type="file"
            accept=".pdf,.jpg,.jpeg,.png"
            onChange={handleFileChange}
            required
          />
          <p className="text-sm text-muted-foreground mt-1">Upload government ID proof</p>
        </div>
      </div>

      <Button type="submit" className="w-full" disabled={isLoading}>
        {isLoading ? "Submitting Application..." : "Submit Application"}
      </Button>
      
      <p className="text-sm text-center text-muted-foreground">
        Your application will be reviewed by our team. This may take 1-3 business days.
      </p>
    </form>
  );
};

export default DoctorRegistrationForm;
