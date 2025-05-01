
import { useAuth } from "@/contexts/AuthContext";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Calendar, Users, Prescription, Clock } from "lucide-react";

// Mock data
const recentPatients = [
  { id: "PT-1001", name: "John Doe", lastVisit: "2025-04-28", reason: "Follow-up" },
  { id: "PT-1002", name: "Sarah Johnson", lastVisit: "2025-04-27", reason: "New patient consultation" },
  { id: "PT-1003", name: "Michael Chen", lastVisit: "2025-04-26", reason: "Prescription renewal" }
];

const appointments = [
  { id: "AP-1001", patient: "John Doe", patientId: "PT-1001", date: "2025-05-01", time: "10:00 AM", status: "Confirmed" },
  { id: "AP-1002", patient: "Emma Wilson", patientId: "PT-1004", date: "2025-05-01", time: "11:30 AM", status: "Confirmed" },
  { id: "AP-1003", patient: "David Brown", patientId: "PT-1005", date: "2025-05-01", time: "2:00 PM", status: "Pending" }
];

const recentPrescriptions = [
  { id: "PR-1001", patient: "John Doe", patientId: "PT-1001", date: "2025-04-28", medications: ["Lisinopril 10mg", "Atorvastatin 20mg"] },
  { id: "PR-1002", patient: "Sarah Johnson", patientId: "PT-1002", date: "2025-04-27", medications: ["Amoxicillin 500mg", "Ibuprofen 400mg"] }
];

const DoctorDashboard = () => {
  const { user } = useAuth();

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold">Welcome, {user?.name}</h1>
          <p className="text-muted-foreground">Your healthcare provider dashboard</p>
        </div>
        <div className="flex items-center mt-4 md:mt-0">
          <div className="bg-healthcare-light p-2 rounded-lg mr-4">
            <p className="text-sm text-healthcare-primary">Doctor ID</p>
            <p className="font-medium">{user?.universalId}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="card-hover">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center text-lg">
              <Calendar className="mr-2 h-5 w-5" />
              Today's Appointments
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">3</div>
            <p className="text-muted-foreground text-sm">Scheduled for today</p>
          </CardContent>
        </Card>
        
        <Card className="card-hover">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center text-lg">
              <Users className="mr-2 h-5 w-5" />
              Patients
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">42</div>
            <p className="text-muted-foreground text-sm">Total patients</p>
          </CardContent>
        </Card>
        
        <Card className="card-hover">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center text-lg">
              <Prescription className="mr-2 h-5 w-5" />
              Prescriptions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">18</div>
            <p className="text-muted-foreground text-sm">Written this month</p>
          </CardContent>
        </Card>
      </div>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Find a Patient</CardTitle>
          <CardDescription>Search using patient's Universal ID or name</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-2">
            <div className="relative flex-grow">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input 
                placeholder="Enter Patient ID or name" 
                className="pl-10"
              />
            </div>
            <Button>Search</Button>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="appointments">
        <TabsList>
          <TabsTrigger value="appointments">Today's Appointments</TabsTrigger>
          <TabsTrigger value="patients">Recent Patients</TabsTrigger>
          <TabsTrigger value="prescriptions">Recent Prescriptions</TabsTrigger>
        </TabsList>
        
        <TabsContent value="appointments" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Today's Schedule</CardTitle>
              <CardDescription>Your appointments for today</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {appointments.map((appointment) => (
                  <div key={appointment.id} className="p-4 border rounded-lg hover:bg-gray-50">
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="flex items-center">
                          <h4 className="font-medium">{appointment.patient}</h4>
                          <span className="ml-2 text-xs text-muted-foreground">({appointment.patientId})</span>
                        </div>
                        <div className="flex items-center mt-1 text-sm">
                          <Clock className="h-4 w-4 mr-1" />
                          <span>{appointment.time}</span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className={`text-xs px-2 py-1 rounded-full
                          ${appointment.status === "Confirmed" ? "bg-green-100 text-green-800" : 
                            "bg-yellow-100 text-yellow-800"}`}
                        >
                          {appointment.status}
                        </span>
                        <Button variant="outline" size="sm">View</Button>
                      </div>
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
              <CardDescription>Patients you've seen recently</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentPatients.map((patient) => (
                  <div key={patient.id} className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50">
                    <div className="flex items-center">
                      <div className="w-10 h-10 rounded-full bg-healthcare-light flex items-center justify-center mr-3">
                        <Users className="h-5 w-5 text-healthcare-primary" />
                      </div>
                      <div>
                        <div className="flex items-center">
                          <h4 className="font-medium">{patient.name}</h4>
                          <span className="ml-2 text-xs text-muted-foreground">({patient.id})</span>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          Last visit: {patient.lastVisit} - {patient.reason}
                        </p>
                      </div>
                    </div>
                    <div>
                      <Button variant="outline" size="sm">View Records</Button>
                    </div>
                  </div>
                ))}
                <Button variant="outline" className="w-full">View All Patients</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="prescriptions" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Recent Prescriptions</CardTitle>
              <CardDescription>Prescriptions you've written recently</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentPrescriptions.map((prescription) => (
                  <div key={prescription.id} className="p-4 border rounded-lg hover:bg-gray-50">
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="flex items-center">
                          <h4 className="font-medium">{prescription.patient}</h4>
                          <span className="ml-2 text-xs text-muted-foreground">({prescription.patientId})</span>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">
                          Prescribed on {prescription.date}
                        </p>
                        <ul className="mt-2 text-sm">
                          {prescription.medications.map((med, i) => (
                            <li key={i} className="flex items-center">
                              <div className="h-1.5 w-1.5 rounded-full bg-healthcare-primary mr-2"></div>
                              {med}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <Button variant="outline" size="sm">View</Button>
                      </div>
                    </div>
                  </div>
                ))}
                <Button variant="outline" className="w-full">View All Prescriptions</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default DoctorDashboard;
