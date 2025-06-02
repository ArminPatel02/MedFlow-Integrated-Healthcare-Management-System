
import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "@/components/ui/use-toast";

const HospitalRegistrationForm = () => {
  const { register } = useAuth();
  const [formData, setFormData] = useState({
    hospitalName: "",
    phone: "",
    email: "",
    licenseNumber: "",
    address: "",
    hospitalType: "",
    bedCount: "",
    adminName: "",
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
        name: formData.hospitalName,
        phone: formData.phone,
        email: formData.email,
        address: formData.address
      }, "hospital");
      
      toast({
        title: "Registration submitted",
        description: "Your hospital registration is under review.",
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
          <Label htmlFor="hospitalName">Hospital Name</Label>
          <Input
            id="hospitalName"
            name="hospitalName"
            placeholder="Enter hospital name"
            value={formData.hospitalName}
            onChange={handleChange}
            required
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="adminName">Administrator Name</Label>
          <Input
            id="adminName"
            name="adminName"
            placeholder="Enter administrator's name"
            value={formData.adminName}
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
          <Label htmlFor="hospitalType">Hospital Type</Label>
          <Select onValueChange={(value) => handleSelectChange("hospitalType", value)}>
            <SelectTrigger>
              <SelectValue placeholder="Select hospital type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="general">General Hospital</SelectItem>
              <SelectItem value="specialty">Specialty Hospital</SelectItem>
              <SelectItem value="teaching">Teaching Hospital</SelectItem>
              <SelectItem value="clinic">Clinic</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="bedCount">Number of Beds</Label>
          <Input
            id="bedCount"
            name="bedCount"
            type="number"
            placeholder="Enter number of beds"
            value={formData.bedCount}
            onChange={handleChange}
            required
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="licenseNumber">Hospital License Number</Label>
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
            placeholder="Enter full hospital address"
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

export default HospitalRegistrationForm;
