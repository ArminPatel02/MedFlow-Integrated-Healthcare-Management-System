
import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "@/components/ui/use-toast";

const PatientRegistrationForm = () => {
  const { register } = useAuth();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    dateOfBirth: "",
    gender: "",
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      await register({
        name: formData.name,
        phone: formData.phone,
        email: formData.email
      }, "patient");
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
      <div className="space-y-3">
        <div className="space-y-2">
          <Label htmlFor="name">Full Name</Label>
          <Input
            id="name"
            name="name"
            placeholder="Enter your full name"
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
          <Label htmlFor="email">Email (Optional)</Label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="dateOfBirth">Date of Birth</Label>
          <Input
            id="dateOfBirth"
            name="dateOfBirth"
            type="date"
            value={formData.dateOfBirth}
            onChange={handleChange}
            required
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="gender">Gender</Label>
          <div className="flex space-x-4">
            <div className="flex items-center">
              <Input
                id="male"
                name="gender"
                type="radio"
                value="male"
                className="w-4 h-4"
                onChange={handleChange}
                checked={formData.gender === "male"}
              />
              <Label htmlFor="male" className="ml-2">Male</Label>
            </div>
            <div className="flex items-center">
              <Input
                id="female"
                name="gender"
                type="radio"
                value="female"
                className="w-4 h-4"
                onChange={handleChange}
                checked={formData.gender === "female"}
              />
              <Label htmlFor="female" className="ml-2">Female</Label>
            </div>
            <div className="flex items-center">
              <Input
                id="other"
                name="gender"
                type="radio"
                value="other"
                className="w-4 h-4"
                onChange={handleChange}
                checked={formData.gender === "other"}
              />
              <Label htmlFor="other" className="ml-2">Other</Label>
            </div>
          </div>
        </div>
      </div>

      <Button type="submit" className="w-full" disabled={isLoading}>
        {isLoading ? "Processing..." : "Register"}
      </Button>
      
      <p className="text-sm text-center text-muted-foreground">
        By registering, you agree to our Terms of Service and Privacy Policy
      </p>
    </form>
  );
};

export default PatientRegistrationForm;
