
import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { toast } from "@/components/ui/use-toast";
import { Search, Plus, User, X, Edit, UserCheck } from "lucide-react";
import { RegistrationData } from "@/contexts/AuthContext";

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

// Mock data for hospital doctors
const mockDoctors = [
  { id: "1", name: "Dr. Emma Wilson", specialization: "Cardiologist", email: "emma.wilson@example.com", phone: "123-456-7890", status: "Active" },
  { id: "2", name: "Dr. Michael Brown", specialization: "Neurologist", email: "michael.brown@example.com", phone: "123-456-7891", status: "Active" },
  { id: "3", name: "Dr. Sarah Johnson", specialization: "Pediatrician", email: "sarah.johnson@example.com", phone: "123-456-7892", status: "Pending" },
];

const ManageHospitalDoctors = () => {
  const { user, registerHospitalDoctor } = useAuth();
  const [searchTerm, setSearchTerm] = useState("");
  const [isAddingDoctor, setIsAddingDoctor] = useState(false);
  const [activeTab, setActiveTab] = useState("all");
  const [isLoading, setIsLoading] = useState(false);
  
  const [newDoctor, setNewDoctor] = useState<RegistrationData>({
    name: "",
    email: "",
    phone: "",
    specialization: "",
    licenseNumber: "",
  });
  
  const [doctorDocument, setDoctorDocument] = useState<{
    license?: File;
    idProof?: File;
  }>({});

  const filteredDoctors = mockDoctors.filter(doctor => {
    // Filter by search term
    const searchMatch = 
      doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doctor.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doctor.specialization.toLowerCase().includes(searchTerm.toLowerCase());
    
    // Filter by tab
    if (activeTab === "all") return searchMatch;
    if (activeTab === "active") return searchMatch && doctor.status === "Active";
    if (activeTab === "pending") return searchMatch && doctor.status === "Pending";
    
    return searchMatch;
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setNewDoctor(prev => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (name: string, value: string) => {
    setNewDoctor(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, files } = e.target;
    if (files && files.length > 0) {
      setDoctorDocument(prev => ({ ...prev, [name]: files[0] }));
    }
  };

  const handleAddDoctor = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Validate required fields
    if (!newDoctor.name || !newDoctor.email || !newDoctor.phone || !newDoctor.specialization || !newDoctor.licenseNumber) {
      toast({
        title: "Missing information",
        description: "Please fill in all required fields",
        variant: "destructive",
      });
      setIsLoading(false);
      return;
    }
    
    // Validate required documents
    if (!doctorDocument.license || !doctorDocument.idProof) {
      toast({
        title: "Missing documents",
        description: "Please upload the doctor's license and ID proof",
        variant: "destructive",
      });
      setIsLoading(false);
      return;
    }
    
    try {
      if (!user?.id) throw new Error("Hospital ID not found");
      
      // Register the hospital doctor
      await registerHospitalDoctor(newDoctor, user.id);
      
      // Close the dialog and reset form
      setIsAddingDoctor(false);
      setNewDoctor({
        name: "",
        email: "",
        phone: "",
        specialization: "",
        licenseNumber: "",
      });
      setDoctorDocument({});
      
    } catch (error) {
      toast({
        title: "Error adding doctor",
        description: "There was a problem adding the doctor",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold">Manage Hospital Doctors</h1>
          <p className="text-muted-foreground">Add and manage physicians associated with your hospital</p>
        </div>
        <div className="mt-4 md:mt-0">
          <Dialog open={isAddingDoctor} onOpenChange={setIsAddingDoctor}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add Doctor
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[600px]">
              <DialogHeader>
                <DialogTitle>Add New Hospital Doctor</DialogTitle>
                <DialogDescription>
                  Enter doctor information and upload required documents.
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleAddDoctor} className="space-y-4 pt-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Doctor's Full Name</Label>
                    <Input
                      id="name"
                      name="name"
                      placeholder="Dr. Full Name"
                      value={newDoctor.name}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="specialization">Specialization</Label>
                    <Select 
                      onValueChange={(value) => handleSelectChange("specialization", value)} 
                      value={newDoctor.specialization}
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
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="doctor@example.com"
                      value={newDoctor.email}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="Phone number"
                      value={newDoctor.phone}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="licenseNumber">Medical License Number</Label>
                  <Input
                    id="licenseNumber"
                    name="licenseNumber"
                    placeholder="License number"
                    value={newDoctor.licenseNumber}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="license">Upload Medical License</Label>
                    <Input
                      id="license"
                      name="license"
                      type="file"
                      accept=".pdf,.jpg,.jpeg,.png"
                      onChange={handleFileChange}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="idProof">Upload ID Proof</Label>
                    <Input
                      id="idProof"
                      name="idProof"
                      type="file"
                      accept=".pdf,.jpg,.jpeg,.png"
                      onChange={handleFileChange}
                      required
                    />
                  </div>
                </div>
                
                <DialogFooter>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setIsAddingDoctor(false)}
                  >
                    Cancel
                  </Button>
                  <Button type="submit" disabled={isLoading}>
                    {isLoading ? "Adding..." : "Add Doctor"}
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>Hospital Doctors</CardTitle>
          <CardDescription>Manage doctors who work at your hospital</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                <Input
                  placeholder="Search doctors by name, email or specialization..."
                  className="pl-10"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <Tabs defaultValue="all" value={activeTab} onValueChange={setActiveTab} className="w-full md:w-auto">
                <TabsList>
                  <TabsTrigger value="all">All Doctors</TabsTrigger>
                  <TabsTrigger value="active">Active</TabsTrigger>
                  <TabsTrigger value="pending">Pending</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
            
            {filteredDoctors.length === 0 ? (
              <div className="text-center py-8">
                <User className="h-12 w-12 text-gray-300 mx-auto mb-3" />
                <h3 className="text-lg font-medium">No doctors found</h3>
                <p className="text-muted-foreground">
                  {searchTerm ? "No doctors match your search criteria." : "Start by adding doctors to your hospital."}
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredDoctors.map((doctor) => (
                  <div key={doctor.id} className="flex flex-col md:flex-row md:items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                    <div className="flex items-center mb-3 md:mb-0">
                      <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center mr-3">
                        <UserCheck className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <h4 className="font-medium">{doctor.name}</h4>
                        <p className="text-sm text-muted-foreground">{doctor.specialization}</p>
                      </div>
                    </div>
                    <div className="flex flex-col md:flex-row items-start md:items-center gap-2 md:gap-4">
                      <div className="text-sm">
                        <div>{doctor.email}</div>
                        <div className="text-muted-foreground">{doctor.phone}</div>
                      </div>
                      <div className={`px-2 py-1 rounded-full text-xs 
                        ${doctor.status === "Active" ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"}`}>
                        {doctor.status}
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">
                          <Edit className="h-4 w-4 mr-1" /> 
                          Edit
                        </Button>
                        <Button size="sm" variant="outline" className="text-red-500 hover:text-red-600">
                          <X className="h-4 w-4 mr-1" />
                          Remove
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ManageHospitalDoctors;
