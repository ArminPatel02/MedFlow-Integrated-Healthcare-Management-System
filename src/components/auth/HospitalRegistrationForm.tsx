
import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/use-toast";

const HospitalRegistrationForm = () => {
  const { register } = useAuth();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    hospitalName: "",
    licenseNumber: "",
    address: "",
    contactPerson: "",
  });
  const [documents, setDocuments] = useState<{
    license?: File;
  }>({});
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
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
    
    // Validate license upload
    if (!documents.license) {
      toast({
        title: "Required document missing",
        description: "Please upload your hospital/clinic license or registration",
        variant: "destructive",
      });
      setIsLoading(false);
      return;
    }
    
    try {
      await register({
        name: formData.contactPerson || formData.name,
        phone: formData.phone,
        email: formData.email,
        hospitalName: formData.hospitalName
      }, "hospital");
      
      toast({
        title: "Registration submitted",
        description: "Your hospital registration is under review. We'll notify you once approved.",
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
        <h3 className="text-lg font-medium">Hospital/Clinic Information</h3>
        
        <div className="space-y-2">
          <Label htmlFor="hospitalName">Hospital/Clinic Name</Label>
          <Input
            id="hospitalName"
            name="hospitalName"
            placeholder="Enter hospital or clinic name"
            value={formData.hospitalName}
            onChange={handleChange}
            required
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="licenseNumber">Registration/License Number</Label>
          <Input
            id="licenseNumber"
            name="licenseNumber"
            placeholder="Enter registration or license number"
            value={formData.licenseNumber}
            onChange={handleChange}
            required
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="address">Complete Address</Label>
          <Textarea
            id="address"
            name="address"
            placeholder="Enter complete hospital/clinic address"
            value={formData.address}
            onChange={handleChange}
            required
          />
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-medium">Administrator Information</h3>
        
        <div className="space-y-2">
          <Label htmlFor="contactPerson">Administrator Name</Label>
          <Input
            id="contactPerson"
            name="contactPerson"
            placeholder="Enter administrator's full name"
            value={formData.contactPerson}
            onChange={handleChange}
            required
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="phone">Contact Phone</Label>
          <Input
            id="phone"
            name="phone"
            type="tel"
            placeholder="Enter contact phone number"
            value={formData.phone}
            onChange={handleChange}
            required
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="email">Contact Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="Enter contact email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>
      </div>
      
      <div className="space-y-4">
        <h3 className="text-lg font-medium">Documentation</h3>
        
        <div className="space-y-2">
          <Label htmlFor="license">Hospital/Clinic License (PDF/Image)</Label>
          <Input
            id="license"
            name="license"
            type="file"
            accept=".pdf,.jpg,.jpeg,.png"
            onChange={handleFileChange}
            required
          />
          <p className="text-sm text-muted-foreground mt-1">
            Upload your hospital/clinic registration certificate
          </p>
        </div>
      </div>

      <Button type="submit" className="w-full" disabled={isLoading}>
        {isLoading ? "Submitting..." : "Register Hospital/Clinic"}
      </Button>
      
      <p className="text-sm text-center text-muted-foreground">
        After approval, you will be able to add doctors to your hospital account.
      </p>
    </form>
  );
};

export default HospitalRegistrationForm;
