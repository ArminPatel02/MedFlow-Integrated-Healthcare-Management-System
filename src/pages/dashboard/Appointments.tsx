
import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Calendar, Clock, User } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "@/components/ui/use-toast";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// Mock data
const availableSlots = [
  { id: "1", doctor: "Dr. Jane Smith", date: "2025-05-05", time: "10:00 AM", available: true },
  { id: "2", doctor: "Dr. Jane Smith", date: "2025-05-05", time: "11:00 AM", available: true },
  { id: "3", doctor: "Dr. Jane Smith", date: "2025-05-06", time: "02:00 PM", available: true },
  { id: "4", doctor: "Dr. Michael Brown", date: "2025-05-05", time: "09:30 AM", available: true },
  { id: "5", doctor: "Dr. Michael Brown", date: "2025-05-07", time: "03:30 PM", available: true },
];

const initialAppointments = [
  { id: "101", doctor: "Dr. Jane Smith", date: "2025-05-03", time: "10:00 AM", status: "Upcoming" },
  { id: "102", doctor: "Dr. Michael Brown", date: "2025-04-27", time: "02:30 PM", status: "Completed" },
];

const Appointments = () => {
  const { user } = useAuth();
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedDoctor, setSelectedDoctor] = useState("");
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [myAppointments, setMyAppointments] = useState(initialAppointments);
  const [remainingSlots, setRemainingSlots] = useState([...availableSlots]);
  const [activeTab, setActiveTab] = useState("view");

  const handleBookAppointment = (slotId: string) => {
    // Find the slot being booked
    const slotToBook = remainingSlots.find(slot => slot.id === slotId);
    
    if (!slotToBook) {
      toast({
        title: "Booking Error",
        description: "The selected slot is no longer available.",
        variant: "destructive"
      });
      return;
    }
    
    // Create a new appointment from the slot
    const newAppointment = {
      id: `new-${Date.now()}`,
      doctor: slotToBook.doctor,
      date: slotToBook.date,
      time: slotToBook.time,
      status: "Upcoming"
    };
    
    // In a real application, this would be an API call
    setTimeout(() => {
      // Add the new appointment to the user's appointments
      setMyAppointments(prevAppointments => [...prevAppointments, newAppointment]);
      
      // Remove the booked slot from available slots
      setRemainingSlots(prevSlots => prevSlots.filter(slot => slot.id !== slotId));
      
      toast({
        title: "Appointment Booked",
        description: "Your appointment has been successfully scheduled.",
      });
      
      setBookingSuccess(true);
      
      // Switch to view tab after booking
      setTimeout(() => {
        setActiveTab("view");
        setBookingSuccess(false);
      }, 1000);
    }, 500);
  };
  
  const filteredSlots = remainingSlots.filter(slot => {
    let match = true;
    if (selectedDate && slot.date !== selectedDate) match = false;
    if (selectedDoctor && slot.doctor !== selectedDoctor) match = false;
    return match;
  });

  const isPatient = user?.role === "patient";
  const isDoctor = user?.role === "doctor";

  const switchToBookTab = () => {
    setActiveTab("book");
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Appointments</h1>
        <p className="text-muted-foreground">Schedule and manage your appointments</p>
      </div>
      
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="view">My Appointments</TabsTrigger>
          {isPatient && <TabsTrigger value="book">Book Appointment</TabsTrigger>}
          {isDoctor && <TabsTrigger value="schedule">My Schedule</TabsTrigger>}
        </TabsList>
        
        <TabsContent value="view" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>My Appointments</CardTitle>
              <CardDescription>View and manage your scheduled appointments</CardDescription>
            </CardHeader>
            <CardContent>
              {myAppointments.length > 0 ? (
                <div className="space-y-4">
                  {myAppointments.map((appointment) => (
                    <div
                      key={appointment.id}
                      className="flex items-center justify-between p-4 border rounded-lg"
                    >
                      <div className="flex items-center space-x-4">
                        <div className="bg-primary/10 p-2 rounded-full">
                          <Calendar className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium">{appointment.doctor}</p>
                          <div className="flex items-center text-sm text-muted-foreground">
                            <Calendar className="mr-1 h-4 w-4" />
                            <span>{appointment.date}</span>
                            <Clock className="ml-2 mr-1 h-4 w-4" />
                            <span>{appointment.time}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center">
                        <span className={`text-xs px-2.5 py-0.5 rounded-full ${
                          appointment.status === "Upcoming" ? "bg-green-100 text-green-800" : 
                          "bg-blue-100 text-blue-800"
                        }`}>
                          {appointment.status}
                        </span>
                        {appointment.status === "Upcoming" && (
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="ml-2"
                            onClick={() => {
                              setMyAppointments(prevAppointments => 
                                prevAppointments.filter(app => app.id !== appointment.id)
                              );
                              toast({
                                title: "Appointment Cancelled",
                                description: "Your appointment has been cancelled.",
                              });
                            }}
                          >
                            Cancel
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-10">
                  <Calendar className="mx-auto h-10 w-10 text-muted-foreground" />
                  <h3 className="mt-4 text-lg font-medium">No appointments</h3>
                  <p className="mt-1 text-muted-foreground">
                    You don't have any appointments scheduled yet.
                  </p>
                  {isPatient && (
                    <Button className="mt-4" variant="outline" onClick={switchToBookTab}>
                      Book an Appointment
                    </Button>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
        
        {isPatient && (
          <TabsContent value="book" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Book an Appointment</CardTitle>
                <CardDescription>Schedule a new appointment with a doctor</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <div className="space-y-2">
                    <Label htmlFor="date">Date</Label>
                    <Input
                      id="date"
                      type="date"
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      min={new Date().toISOString().split('T')[0]}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label>Doctor</Label>
                    <Select value={selectedDoctor} onValueChange={setSelectedDoctor}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a doctor" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="">All Doctors</SelectItem>
                        <SelectItem value="Dr. Jane Smith">Dr. Jane Smith</SelectItem>
                        <SelectItem value="Dr. Michael Brown">Dr. Michael Brown</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h3 className="font-medium">Available Slots</h3>
                  
                  {filteredSlots.length > 0 ? (
                    filteredSlots.map((slot) => (
                      <div
                        key={slot.id}
                        className="flex items-center justify-between p-4 border rounded-lg"
                      >
                        <div className="flex items-center space-x-4">
                          <div className="bg-primary/10 p-2 rounded-full">
                            <User className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <p className="font-medium">{slot.doctor}</p>
                            <div className="flex items-center text-sm text-muted-foreground">
                              <Calendar className="mr-1 h-4 w-4" />
                              <span>{slot.date}</span>
                              <Clock className="ml-2 mr-1 h-4 w-4" />
                              <span>{slot.time}</span>
                            </div>
                          </div>
                        </div>
                        <Button 
                          onClick={() => handleBookAppointment(slot.id)} 
                          disabled={bookingSuccess}
                        >
                          {bookingSuccess ? "Booked!" : "Book"}
                        </Button>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-6">
                      <p className="text-muted-foreground">
                        No available slots match your criteria. Try changing your filters.
                      </p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        )}
        
        {isDoctor && (
          <TabsContent value="schedule" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>My Schedule</CardTitle>
                <CardDescription>Manage your appointment schedule</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {remainingSlots
                    .filter(slot => slot.doctor === "Dr. Jane Smith") // Filter for current doctor
                    .map((slot) => (
                    <div
                      key={slot.id}
                      className="flex items-center justify-between p-4 border rounded-lg"
                    >
                      <div>
                        <div className="flex items-center text-sm">
                          <Calendar className="mr-1 h-4 w-4" />
                          <span>{slot.date}</span>
                          <Clock className="ml-2 mr-1 h-4 w-4" />
                          <span>{slot.time}</span>
                        </div>
                        <p className="text-muted-foreground text-sm mt-1">
                          {slot.available ? "Available for booking" : "Booked"}
                        </p>
                      </div>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => {
                          setRemainingSlots(prevSlots => 
                            prevSlots.filter(s => s.id !== slot.id)
                          );
                          toast({
                            title: "Slot Blocked",
                            description: "The appointment slot has been blocked."
                          });
                        }}
                      >
                        Block Slot
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        )}
      </Tabs>
    </div>
  );
};

export default Appointments;
