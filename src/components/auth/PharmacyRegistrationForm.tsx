
import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "@/components/ui/use-toast";

const PharmacyRegistrationForm = () => {
  const { register } = useAuth();
  const [formData, setFormData] = useState({
    pharmacyName: "",
    phone: "",
    email: "",
    licenseNumber: "",
    address: "",
    pharmacistName: "",
    operatingHours: "",
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      await register({
        name: formData.pharmacyName,
        phone: formData.phone,
        email: formData.email,
        address: formData.address
      }, "pharmacy");
      
      toast({
        title: "Registration submitted",
        description: "Your pharmacy registration is under review.",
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
        <div className="space-y-2">
          <Label htmlFor="pharmacyName">Pharmacy Name</Label>
          <Input
            id="pharmacyName"
            name="pharmacyName"
            placeholder="Enter pharmacy name"
            value={formData.pharmacyName}
            onChange={handleChange}
            required
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="pharmacistName">Pharmacist Name</Label>
          <Input
            id="pharmacistName"
            name="pharmacistName"
            placeholder="Enter pharmacist's name"
            value={formData.pharmacistName}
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
            placeholder="Enter phone number"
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
            placeholder="Enter email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="licenseNumber">Pharmacy License Number</Label>
          <Input
            id="licenseNumber"
            name="licenseNumber"
            placeholder="Enter license number"
            value={formData.licenseNumber}
            onChange={handleChange}
            required
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="operatingHours">Operating Hours</Label>
          <Input
            id="operatingHours"
            name="operatingHours"
            placeholder="e.g., 9:00 AM - 9:00 PM"
            value={formData.operatingHours}
            onChange={handleChange}
            required
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="address">Address</Label>
          <Textarea
            id="address"
            name="address"
            placeholder="Enter full address"
            value={formData.address}
            onChange={handleChange}
            required
          />
        </div>
      </div>

      <Button type="submit" className="w-full" disabled={isLoading}>
        {isLoading ? "Submitting..." : "Submit Registration"}
      </Button>
      
      <p className="text-sm text-center text-muted-foreground">
        Your registration will be reviewed by our admin team.
      </p>
    </form>
  );
};

export default PharmacyRegistrationForm;
