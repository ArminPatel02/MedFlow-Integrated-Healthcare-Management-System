
import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "@/components/ui/use-toast";

const LabRegistrationForm = () => {
  const { register } = useAuth();
  const [formData, setFormData] = useState({
    labName: "",
    phone: "",
    email: "",
    licenseNumber: "",
    address: "",
    labType: "",
    directorName: "",
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      await register({
        name: formData.labName,
        phone: formData.phone,
        email: formData.email,
        address: formData.address
      }, "lab_head");
      
      toast({
        title: "Registration submitted",
        description: "Your laboratory registration is under review.",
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
          <Label htmlFor="labName">Laboratory Name</Label>
          <Input
            id="labName"
            name="labName"
            placeholder="Enter laboratory name"
            value={formData.labName}
            onChange={handleChange}
            required
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="directorName">Director Name</Label>
          <Input
            id="directorName"
            name="directorName"
            placeholder="Enter director's name"
            value={formData.directorName}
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
          <Label htmlFor="labType">Laboratory Type</Label>
          <Select onValueChange={(value) => handleSelectChange("labType", value)}>
            <SelectTrigger>
              <SelectValue placeholder="Select laboratory type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="pathology">Pathology Lab</SelectItem>
              <SelectItem value="radiology">Radiology Center</SelectItem>
              <SelectItem value="clinical">Clinical Laboratory</SelectItem>
              <SelectItem value="diagnostic">Diagnostic Center</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="licenseNumber">License Number</Label>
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

export default LabRegistrationForm;
