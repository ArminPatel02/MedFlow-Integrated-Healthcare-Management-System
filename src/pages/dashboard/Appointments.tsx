import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "@/components/ui/use-toast";
import { Calendar as CalendarIcon, Clock, User } from "lucide-react";
import { format } from "date-fns";

// Mock data for available time slots
const availableTimeSlots = ["09:00", "10:00", "11:00", "14:00", "15:00", "16:00"];

// Mock data for doctors
const mockDoctors = [
  { id: "2", name: "Dr. Jane Smith", specialization: "Cardiologist", phone: "9876543210" },
  { id: "7", name: "Dr. John Doe", specialization: "Neurologist", phone: "9876543211" },
  { id: "8", name: "Dr. Mary Johnson", specialization: "Pediatrician", phone: "9876543212" },
  { id: "9", name: "Dr. Robert Williams", specialization: "Dermatologist", phone: "9876543213" },
];

// Mock existing appointments for the current user
const mockAppointments = [
  { id: "a1", doctorName: "Dr. Jane Smith", specialization: "Cardiologist", date: "2025-05-10", time: "09:00", reason: "Chest pain" },
  { id: "a2", doctorName: "Dr. John Doe", specialization: "Neurologist", date: "2025-05-15", time: "14:00", reason: "Headache" },
];

const Appointments = () => {
  const { user } = useAuth();
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [selectedDoctor, setSelectedDoctor] = useState<string>("");
  const [reason, setReason] = useState<string>("");
  const [appointments, setAppointments] = useState<any[]>(mockAppointments);
  const [bookingStep, setBookingStep] = useState<number>(1); 
  const [isPatient, setIsPatient] = useState<boolean>(false);
  
  useEffect(() => {
    // Determine if the current user is a patient
    if (user && user.role === "patient") {
      setIsPatient(true);
    }
  }, [user]);

  const handleDateSelect = (date: Date | undefined) => {
    setSelectedDate(date);
    setBookingStep(2);
  };

  const handleTimeSelect = (time: string) => {
    setSelectedTime(time);
    setBookingStep(3);
  };

  const handleDoctorSelect = (doctorId: string) => {
    setSelectedDoctor(doctorId);
    setBookingStep(4);
  };

  const resetForm = () => {
    setSelectedDate(new Date());
    setSelectedTime("");
    setSelectedDoctor("");
    setReason("");
    setBookingStep(1);
  };

  const handleBookAppointment = () => {
    try {
      // Validation
      if (!selectedDate || !selectedTime || !selectedDoctor || !reason.trim()) {
        toast({
          title: "Missing information",
          description: "Please fill in all the required fields",
          variant: "destructive",
        });
        return;
      }

      // Find the selected doctor
      const doctor = mockDoctors.find((doc) => doc.id === selectedDoctor);
      if (!doctor) {
        toast({
          title: "Error",
          description: "Selected doctor not found",
          variant: "destructive",
        });
        return;
      }

      // Create new appointment
      const newAppointment = {
        id: `a${appointments.length + 1}`,
        doctorName: doctor.name,
        specialization: doctor.specialization,
        date: format(selectedDate, "yyyy-MM-dd"),
        time: selectedTime,
        reason: reason,
      };

      // Add to appointments
      setAppointments([...appointments, newAppointment]);

      // Show success notification
      toast({
        title: "Appointment booked successfully",
        description: `Your appointment with ${doctor.name} on ${format(selectedDate, "MMMM d, yyyy")} at ${selectedTime} has been booked.`,
      });

      // Reset form
      resetForm();
    } catch (error) {
      console.error("Error booking appointment:", error);
      toast({
        title: "Error booking appointment",
        description: "There was a problem booking your appointment. Please try again.",
        variant: "destructive",
      });
    }
  };

  // Only patients can book appointments
  if (!isPatient) {
    return (
      <div className="container mx-auto max-w-4xl">
        <h1 className="text-2xl font-bold mb-6">Appointments Management</h1>
        <p className="text-muted-foreground mb-6">
          This view is for healthcare providers to manage their existing appointments.
        </p>
        
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Your Appointments Schedule</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <p className="text-muted-foreground">
                This area would display your scheduled appointments with patients.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-4xl">
      <h1 className="text-2xl font-bold mb-6">Book an Appointment</h1>
      
      {/* Booking section */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>New Appointment</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {/* Step 1: Select date */}
            <div className={`${bookingStep > 1 ? 'opacity-50' : ''}`}>
              <h3 className="text-lg font-medium mb-2 flex items-center">
                <CalendarIcon className="mr-2 h-5 w-5" />
                Step 1: Select Date
              </h3>
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={handleDateSelect}
                disabled={(date) => date < new Date() || date > new Date(new Date().setMonth(new Date().getMonth() + 3))}
                className={`rounded border ${bookingStep === 1 ? 'border-primary' : 'border-muted'}`}
              />
              {selectedDate && bookingStep > 1 && (
                <p className="mt-2 text-sm">
                  Selected date: <span className="font-medium">{format(selectedDate, "MMMM d, yyyy")}</span>
                  <Button 
                    variant="link" 
                    className="p-0 h-auto ml-2" 
                    onClick={() => setBookingStep(1)}
                  >
                    Change
                  </Button>
                </p>
              )}
            </div>

            {/* Step 2: Select time */}
            {bookingStep >= 2 && (
              <div className={`${bookingStep > 2 ? 'opacity-50' : ''}`}>
                <h3 className="text-lg font-medium mb-2 flex items-center">
                  <Clock className="mr-2 h-5 w-5" />
                  Step 2: Select Time
                </h3>
                <div className="grid grid-cols-3 gap-2">
                  {availableTimeSlots.map((time) => (
                    <Button
                      key={time}
                      variant={selectedTime === time ? "default" : "outline"}
                      onClick={() => handleTimeSelect(time)}
                      className={bookingStep === 2 ? "" : "pointer-events-none"}
                    >
                      {time}
                    </Button>
                  ))}
                </div>
                {selectedTime && bookingStep > 2 && (
                  <p className="mt-2 text-sm">
                    Selected time: <span className="font-medium">{selectedTime}</span>
                    <Button 
                      variant="link" 
                      className="p-0 h-auto ml-2" 
                      onClick={() => setBookingStep(2)}
                    >
                      Change
                    </Button>
                  </p>
                )}
              </div>
            )}

            {/* Step 3: Select doctor */}
            {bookingStep >= 3 && (
              <div className={`${bookingStep > 3 ? 'opacity-50' : ''}`}>
                <h3 className="text-lg font-medium mb-2 flex items-center">
                  <User className="mr-2 h-5 w-5" />
                  Step 3: Select Doctor
                </h3>
                <Select 
                  value={selectedDoctor} 
                  onValueChange={handleDoctorSelect}
                  disabled={bookingStep !== 3}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select a doctor" />
                  </SelectTrigger>
                  <SelectContent>
                    {mockDoctors.map((doctor) => (
                      <SelectItem key={doctor.id} value={doctor.id}>
                        {doctor.name} - {doctor.specialization}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {selectedDoctor && bookingStep > 3 && (
                  <p className="mt-2 text-sm">
                    Selected doctor: <span className="font-medium">
                      {mockDoctors.find(d => d.id === selectedDoctor)?.name} - 
                      {mockDoctors.find(d => d.id === selectedDoctor)?.specialization}
                    </span>
                    <Button 
                      variant="link" 
                      className="p-0 h-auto ml-2" 
                      onClick={() => setBookingStep(3)}
                    >
                      Change
                    </Button>
                  </p>
                )}
              </div>
            )}

            {/* Step 4: Enter reason */}
            {bookingStep === 4 && (
              <div>
                <h3 className="text-lg font-medium mb-2">Step 4: Reason for Visit</h3>
                <Textarea
                  placeholder="Please describe your symptoms or reason for the appointment"
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  className="min-h-[100px]"
                />
              </div>
            )}

            {/* Book button */}
            {bookingStep === 4 && (
              <div className="flex justify-end space-x-3">
                <Button variant="outline" onClick={resetForm}>Cancel</Button>
                <Button onClick={handleBookAppointment}>Book Appointment</Button>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
      
      {/* Existing appointments */}
      <h2 className="text-xl font-semibold mb-4">Your Appointments</h2>
      {appointments.length === 0 ? (
        <p className="text-muted-foreground">You have no appointments scheduled.</p>
      ) : (
        <div className="space-y-4">
          {appointments.map((appointment) => (
            <Card key={appointment.id}>
              <CardContent className="p-4">
                <div className="flex flex-col sm:flex-row justify-between">
                  <div>
                    <h3 className="font-medium">{appointment.doctorName}</h3>
                    <p className="text-sm text-muted-foreground">{appointment.specialization}</p>
                    <p className="text-sm mt-1">Reason: {appointment.reason}</p>
                  </div>
                  <div className="mt-2 sm:mt-0 text-right">
                    <p className="font-medium">{appointment.date}</p>
                    <p className="text-sm">{appointment.time}</p>
                    <Button variant="outline" size="sm" className="mt-2" onClick={() => {
                      // Cancel appointment logic would go here
                      const newAppointments = appointments.filter(a => a.id !== appointment.id);
                      setAppointments(newAppointments);
                      toast({
                        title: "Appointment cancelled",
                        description: `Your appointment with ${appointment.doctorName} has been cancelled.`,
                      });
                    }}>
                      Cancel
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default Appointments;
