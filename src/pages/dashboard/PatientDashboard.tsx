
import { useAuth } from "@/contexts/AuthContext";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, FileText, User, FileSearch, Package } from "lucide-react";
import QRCodeSharing from "@/components/patient/QRCodeSharing";
import React from "react";

// Mock data
const recentRecords = [
  { id: "PR-1001", type: "Prescription", doctor: "Dr. Jane Smith", date: "2025-04-28", status: "Active" },
  { id: "LR-2002", type: "Lab Report", lab: "Metro Labs", date: "2025-04-26", status: "Completed" },
  { id: "PM-3003", type: "Medication", pharmacy: "City Pharmacy", date: "2025-04-25", status: "Dispensed" }
];

const upcomingAppointments = [
  { id: "AP-1001", doctor: "Dr. Jane Smith", specialization: "Cardiologist", date: "2025-05-05", time: "10:00 AM" },
  { id: "AP-1002", doctor: "Dr. Robert Lee", specialization: "Neurologist", date: "2025-05-12", time: "2:30 PM" }
];

const PatientDashboard = () => {
  const { user } = useAuth();
 
  const handlePayment = async () => {
  try {
    const res = await fetch("http://localhost:5000/api/payment/create-order", {
      method: "POST"
    });

    const data = await res.json();

    const options = {
      key: "rzp_test_SVm16R5nXYpWzZ", // 👈 tamaru Razorpay key
      amount: data.amount,
      currency: data.currency,
      order_id: data.id,

      handler: function (response: any) {
        alert("Payment Successful 🎉");
        console.log(response);
      }
    };

    const rzp = new (window as any).Razorpay(options);
    rzp.open();

  } catch (err) {
    console.error(err);
    alert("Payment failed ❌");
  }
};

return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold">Welcome, {user?.name}</h1>
          <p className="text-muted-foreground">Your healthcare dashboard</p>
        </div>
        <div className="flex items-center mt-4 md:mt-0">
          <div className="bg-healthcare-light p-2 rounded-lg mr-4">
            <p className="text-sm text-healthcare-primary">Patient ID</p>
            <p className="font-medium">{user?.universalId}</p>
          </div>
          <div>
              <h1>Patient Dashboard</h1>

              {/* 🔥 AHI ADD KARVU */}
              <button onClick={handlePayment}>
                 Pay Now
               </button>

          </div>
          <Button>Book Appointment</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="card-hover">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center text-lg">
              <FileText className="mr-2 h-5 w-5" />
              Medical Records
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">24</div>
            <p className="text-muted-foreground text-sm">Total medical records</p>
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
            <div className="text-3xl font-bold">2</div>
            <p className="text-muted-foreground text-sm">Upcoming appointments</p>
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
            <div className="text-3xl font-bold">5</div>
            <p className="text-muted-foreground text-sm">Healthcare providers</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Tabs defaultValue="recent">
            <TabsList>
              <TabsTrigger value="recent">Recent Activity</TabsTrigger>
              <TabsTrigger value="appointments">Upcoming Appointments</TabsTrigger>
              <TabsTrigger value="medications">Active Medications</TabsTrigger>
            </TabsList>
            
            <TabsContent value="recent" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>Recent Medical Records</CardTitle>
                  <CardDescription>Your latest healthcare interactions</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentRecords.map((record) => (
                      <div key={record.id} className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50">
                        <div className="flex items-center">
                          {record.type === "Prescription" ? (
                            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center mr-3">
                              <FileSearch className="h-5 w-5 text-blue-600" />
                            </div>
                          ) : record.type === "Lab Report" ? (
                            <div className="w-10 h-10 rounded-full bg-yellow-100 flex items-center justify-center mr-3">
                              <FileText className="h-5 w-5 text-yellow-600" />
                            </div>
                          ) : (
                            <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center mr-3">
                              <Package className="h-5 w-5 text-red-600" />
                            </div>
                          )}
                          <div>
                            <h4 className="font-medium">{record.type}</h4>
                            <p className="text-sm text-muted-foreground">
                              {record.doctor ? `By ${record.doctor}` : 
                              record.lab ? `At ${record.lab}` : 
                              `From ${record.pharmacy}`}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm">{record.date}</div>
                          <div className={`text-xs px-2 py-1 rounded-full inline-block
                            ${record.status === "Active" ? "bg-green-100 text-green-800" : 
                              record.status === "Completed" ? "bg-blue-100 text-blue-800" : 
                              "bg-gray-100 text-gray-800"}`}
                          >
                            {record.status}
                          </div>
                        </div>
                      </div>
                      
                    ))}
                    <Button variant="outline" className="w-full">View All Records</Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="appointments" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>Upcoming Appointments</CardTitle>
                  <CardDescription>Your scheduled doctor visits</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {upcomingAppointments.map((appointment) => (
                      <div key={appointment.id} className="p-4 border rounded-lg hover:bg-gray-50">
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="font-medium">{appointment.doctor}</h4>
                            <p className="text-sm text-muted-foreground">{appointment.specialization}</p>
                          </div>
                          <Button variant="outline" size="sm">Reschedule</Button>
                        </div>
                        <div className="flex items-center mt-3 text-sm">
                          <div className="flex items-center mr-4">
                            <Calendar className="h-4 w-4 mr-1" />
                            <span>{appointment.date}</span>
                          </div>
                          <div className="flex items-center">
                            <Clock className="h-4 w-4 mr-1" />
                            <span>{appointment.time}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                    <Button variant="outline" className="w-full">View All Appointments</Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="medications" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>Active Medications</CardTitle>
                  <CardDescription>Currently prescribed medications</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-center py-12">
                    <div className="text-center">
                      <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                      <h3 className="text-lg font-medium">No active medications</h3>
                      <p className="text-muted-foreground mt-1 max-w-sm">
                        You don't have any currently prescribed medications to display.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
        
        <div>
          <QRCodeSharing />
        </div>
      </div>
    </div>
  );
};

export default PatientDashboard;
