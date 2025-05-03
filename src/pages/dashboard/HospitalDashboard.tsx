
import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { Hospital, Users, Calendar, FileText, User } from "lucide-react";

// Mock data for doctors
const hospitalDoctors = [
  { id: "1", name: "Dr. Emma Wilson", specialization: "Cardiologist", patients: 45, appointments: 12 },
  { id: "2", name: "Dr. Michael Brown", specialization: "Neurologist", patients: 38, appointments: 8 },
  { id: "3", name: "Dr. Sarah Johnson", specialization: "Pediatrician", patients: 52, appointments: 15 },
];

// Mock data for recent patients
const recentPatients = [
  { id: "PT-1234", name: "Alex Morgan", age: 34, doctor: "Dr. Emma Wilson", date: "2025-05-01", status: "Treated" },
  { id: "PT-2345", name: "Maria Garcia", age: 45, doctor: "Dr. Michael Brown", date: "2025-05-02", status: "In Treatment" },
  { id: "PT-3456", name: "James Thompson", age: 8, doctor: "Dr. Sarah Johnson", date: "2025-05-03", status: "Scheduled" },
];

const HospitalDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("overview");

  const handleManageDoctors = () => {
    navigate("/manage-doctors");
  };
  
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold">Hospital Dashboard</h1>
          <p className="text-muted-foreground">Manage your hospital operations</p>
        </div>
        <div className="flex items-center mt-4 md:mt-0">
          <div className="bg-healthcare-light p-2 rounded-lg mr-4">
            <p className="text-sm text-healthcare-primary">Hospital ID</p>
            <p className="font-medium">{user?.universalId}</p>
          </div>
          <Button onClick={handleManageDoctors}>
            <Users className="h-4 w-4 mr-2" />
            Manage Doctors
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="card-hover">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center text-lg">
              <Hospital className="mr-2 h-5 w-5" />
              Departments
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">6</div>
            <p className="text-muted-foreground text-sm">Active departments</p>
          </CardContent>
        </Card>
        
        <Card className="card-hover">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center text-lg">
              <User className="mr-2 h-5 w-5" />
              Doctors
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{hospitalDoctors.length}</div>
            <p className="text-muted-foreground text-sm">Staff physicians</p>
          </CardContent>
        </Card>
        
        <Card className="card-hover">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center text-lg">
              <Calendar className="mr-2 h-5 w-5" />
              Appointments
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">35</div>
            <p className="text-muted-foreground text-sm">Today's appointments</p>
          </CardContent>
        </Card>
        
        <Card className="card-hover">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center text-lg">
              <FileText className="mr-2 h-5 w-5" />
              Records
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">128</div>
            <p className="text-muted-foreground text-sm">Patient records</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="overview">Hospital Overview</TabsTrigger>
          <TabsTrigger value="doctors">Hospital Doctors</TabsTrigger>
          <TabsTrigger value="patients">Recent Patients</TabsTrigger>
        </TabsList>
        
        <TabsContent value="overview" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Hospital Performance</CardTitle>
              <CardDescription>Overview of key hospital metrics</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex justify-center items-center py-8">
                <div className="text-center space-y-2">
                  <Hospital className="h-16 w-16 mx-auto text-healthcare-primary" />
                  <p className="text-lg font-medium">Welcome to the Hospital Dashboard</p>
                  <p className="text-muted-foreground max-w-md mx-auto">
                    From here you can manage hospital operations, doctors, and patient records.
                    Use the tabs above to navigate between different hospital management sections.
                  </p>
                </div>
              </div>

              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base">Today's Summary</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <div className="flex justify-between">
                      <span>Appointments Scheduled</span>
                      <span className="font-medium">35</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Doctors on Duty</span>
                      <span className="font-medium">12</span>
                    </div>
                    <div className="flex justify-between">
                      <span>New Admissions</span>
                      <span className="font-medium">8</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Discharges</span>
                      <span className="font-medium">5</span>
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base">Monthly Statistics</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <div className="flex justify-between">
                      <span>Total Patients</span>
                      <span className="font-medium">450</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Surgeries Performed</span>
                      <span className="font-medium">28</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Lab Tests Ordered</span>
                      <span className="font-medium">215</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Prescriptions Written</span>
                      <span className="font-medium">364</span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="doctors" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex justify-between items-center">
                <span>Hospital Doctors</span>
                <Button size="sm" onClick={handleManageDoctors}>Add Doctor</Button>
              </CardTitle>
              <CardDescription>List of doctors associated with your hospital</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {hospitalDoctors.map((doctor) => (
                  <div key={doctor.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                    <div>
                      <div className="flex items-center">
                        <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center mr-3">
                          <User className="h-5 w-5 text-blue-600" />
                        </div>
                        <div>
                          <h4 className="font-medium">{doctor.name}</h4>
                          <p className="text-sm text-muted-foreground">{doctor.specialization}</p>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-8">
                      <div className="text-right">
                        <p className="text-sm font-medium">{doctor.patients}</p>
                        <p className="text-xs text-muted-foreground">Patients</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium">{doctor.appointments}</p>
                        <p className="text-xs text-muted-foreground">Appointments</p>
                      </div>
                      <Button variant="outline" size="sm">View Profile</Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="patients" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Recent Patients</CardTitle>
              <CardDescription>Latest patient interactions at your hospital</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentPatients.map((patient) => (
                  <div key={patient.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                    <div className="flex items-center">
                      <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center mr-3">
                        <User className="h-5 w-5 text-green-600" />
                      </div>
                      <div>
                        <h4 className="font-medium">{patient.name}</h4>
                        <p className="text-sm text-muted-foreground">
                          {patient.id} • Age {patient.age}
                        </p>
                      </div>
                    </div>
                    <div>
                      <div className="text-sm mb-1">{patient.doctor}</div>
                      <div className={`text-xs px-2 py-1 rounded-full inline-block
                        ${patient.status === "Treated" ? "bg-green-100 text-green-800" : 
                          patient.status === "In Treatment" ? "bg-blue-100 text-blue-800" : 
                          "bg-yellow-100 text-yellow-800"}`}
                      >
                        {patient.status} • {patient.date}
                      </div>
                    </div>
                  </div>
                ))}
                <Button variant="outline" className="w-full">View All Patients</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default HospitalDashboard;
