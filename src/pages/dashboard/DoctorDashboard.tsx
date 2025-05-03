
import { useState } from 'react';
import { useAuth } from "@/contexts/AuthContext";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search, Calendar, User, FileText, AlertCircle } from "lucide-react";
import HandwritingPad from "@/components/doctor/HandwritingPad";

// Mock data
const recentPatients = [
  { id: "PT-1001", name: "John Doe", date: "2025-05-02", issue: "Fever and cold" },
  { id: "PT-1002", name: "Sarah Johnson", date: "2025-05-01", issue: "Follow-up checkup" }
];

const upcomingAppointments = [
  { id: "AP-1001", patient: "Emma Wilson", patientId: "PT-1003", time: "09:30 AM", date: "2025-05-04" },
  { id: "AP-1002", patient: "Michael Brown", patientId: "PT-1004", time: "11:00 AM", date: "2025-05-04" },
  { id: "AP-1003", patient: "Olivia Davis", patientId: "PT-1005", time: "02:15 PM", date: "2025-05-04" }
];

const DoctorDashboard = () => {
  const { user } = useAuth();
  const [patientId, setPatientId] = useState("");
  const [searchResults, setSearchResults] = useState(null);
  const [selectedPatient, setSelectedPatient] = useState<{ id: string; name: string } | null>(null);

  const handlePatientSearch = () => {
    // Mock search function
    if (patientId) {
      // In a real app, this would search the database
      const mockPatient = {
        id: patientId,
        name: "John Doe", // Mock data
        age: 35,
        gender: "Male",
        lastVisit: "2025-04-15"
      };
      
      setSearchResults(mockPatient);
    }
  };

  const handleSelectPatient = () => {
    if (searchResults) {
      setSelectedPatient({
        id: searchResults.id,
        name: searchResults.name
      });
      setSearchResults(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-2xl font-bold">Welcome, {user?.name}</h1>
          <p className="text-muted-foreground">Your doctor dashboard</p>
        </div>
        
        <div className="flex items-center mt-4 lg:mt-0">
          <div className="bg-healthcare-light p-2 rounded-lg mr-4">
            <p className="text-sm text-healthcare-primary">Doctor ID</p>
            <p className="font-medium">{user?.universalId}</p>
          </div>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Patient Search</CardTitle>
          <CardDescription>Find patients by their Universal ID</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2 mb-4">
            <Input
              placeholder="Enter Patient ID (e.g. PT-1001)"
              value={patientId}
              onChange={(e) => setPatientId(e.target.value)}
              className="flex-1"
            />
            <Button onClick={handlePatientSearch}>
              <Search className="h-4 w-4 mr-2" /> Search
            </Button>
          </div>
          
          {searchResults && (
            <div className="border rounded-md p-4 mt-4 bg-gray-50">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-medium">{searchResults.name}</h3>
                  <p className="text-sm text-muted-foreground">ID: {searchResults.id}</p>
                  <div className="text-sm mt-1">
                    <span className="text-muted-foreground">Age:</span> {searchResults.age} yrs | 
                    <span className="text-muted-foreground ml-2">Gender:</span> {searchResults.gender} |
                    <span className="text-muted-foreground ml-2">Last Visit:</span> {searchResults.lastVisit}
                  </div>
                </div>
                <Button onClick={handleSelectPatient}>
                  Select Patient
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center text-lg">
              <Calendar className="mr-2 h-5 w-5" />
              Today's Schedule
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{upcomingAppointments.length}</div>
            <p className="text-muted-foreground text-sm">Appointments today</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center text-lg">
              <User className="mr-2 h-5 w-5" />
              Patients Seen
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">126</div>
            <p className="text-muted-foreground text-sm">Total this month</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center text-lg">
              <FileText className="mr-2 h-5 w-5" />
              Prescriptions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">98</div>
            <p className="text-muted-foreground text-sm">Written this month</p>
          </CardContent>
        </Card>
      </div>

      {selectedPatient ? (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <User className="mr-2 h-5 w-5" />
              {selectedPatient.name}
            </CardTitle>
            <CardDescription>ID: {selectedPatient.id}</CardDescription>
          </CardHeader>
          <CardContent>
            <HandwritingPad onSave={(data) => console.log("Prescription saved", data)} />
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Tabs defaultValue="upcoming">
              <TabsList>
                <TabsTrigger value="upcoming">Upcoming Appointments</TabsTrigger>
                <TabsTrigger value="recent">Recent Patients</TabsTrigger>
              </TabsList>
              
              <TabsContent value="upcoming" className="mt-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Today's Schedule</CardTitle>
                    <CardDescription>Your appointments for today</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {upcomingAppointments.map((appointment) => (
                        <div key={appointment.id} className="p-3 border rounded-lg hover:bg-gray-50 flex items-center justify-between">
                          <div className="flex items-center">
                            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center mr-3">
                              <User className="h-5 w-5 text-blue-600" />
                            </div>
                            <div>
                              <h4 className="font-medium">{appointment.patient}</h4>
                              <div className="text-xs text-muted-foreground">
                                ID: {appointment.patientId} | {appointment.time}
                              </div>
                            </div>
                          </div>
                          <Button size="sm">View</Button>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="recent" className="mt-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Recently Seen Patients</CardTitle>
                    <CardDescription>Your most recent consultations</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {recentPatients.map((patient) => (
                        <div key={patient.id} className="p-3 border rounded-lg hover:bg-gray-50 flex items-center justify-between">
                          <div className="flex items-center">
                            <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center mr-3">
                              <User className="h-5 w-5 text-green-600" />
                            </div>
                            <div>
                              <h4 className="font-medium">{patient.name}</h4>
                              <div className="text-xs text-muted-foreground">
                                {patient.date} | {patient.issue}
                              </div>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm">History</Button>
                            <Button size="sm">Prescription</Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
          
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <AlertCircle className="mr-2 h-5 w-5" />
                Pending Lab Results
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-center py-12">
                <div className="text-center">
                  <div className="mx-auto rounded-full bg-gray-100 p-3 w-12 h-12 flex items-center justify-center">
                    <FileText className="h-6 w-6 text-gray-500" />
                  </div>
                  <h3 className="text-lg font-medium mt-4">No pending results</h3>
                  <p className="text-muted-foreground mt-1 max-w-[200px] mx-auto">
                    All ordered lab tests have been completed.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};

export default DoctorDashboard;
