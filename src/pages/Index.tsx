
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Hospital, User, FileText, FlaskConical, Package, QrCode, Globe, Bell, CalendarCheck } from "lucide-react";

const Index = () => {
  const navigate = useNavigate();
  const { user, loading } = useAuth();
  
  useEffect(() => {
    // Wait until auth state is determined
    if (loading) return;
    
    // If user is logged in, redirect to appropriate dashboard
    if (user) {
      // Strict role-based redirection
      if (user.role === "lab_head" || user.role === "lab_employee") {
        navigate("/lab-dashboard");
      } else if (user.role === "pharmacy") {
        navigate("/pharmacy-dashboard");
      } else if (user.role === "hospital") {
        navigate("/hospital-dashboard");
      } else if (["patient", "doctor", "admin", "hospital_doctor"].includes(user.role)) {
        navigate("/dashboard");
      }
    }
  }, [navigate, user, loading]);
  
  const handleLogin = () => {
    navigate("/login");
  };

  const handleRegister = () => {
    navigate("/register");
  };
  
  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl font-bold text-healthcare-primary mb-4">MedFlowSecure</h1>
          <p className="text-xl text-gray-600 mb-8">
            Secure, Paperless Healthcare Management for All Stakeholders
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-12">
            <Button size="lg" onClick={handleLogin}>
              Login to Account
            </Button>
            <Button size="lg" variant="outline" onClick={handleRegister}>
              Register New Account
            </Button>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-12 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-12">Connecting the Healthcare Ecosystem</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="mx-auto bg-blue-50 p-3 rounded-full w-16 h-16 flex items-center justify-center mb-4">
                  <User className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="font-medium text-lg mb-2">Patients</h3>
                <p className="text-sm text-gray-600">
                  Manage medical records, prescriptions and appointments
                </p>
              </CardContent>
            </Card>
            
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="mx-auto bg-green-50 p-3 rounded-full w-16 h-16 flex items-center justify-center mb-4">
                  <FileText className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="font-medium text-lg mb-2">Doctors</h3>
                <p className="text-sm text-gray-600">
                  Create prescriptions and manage patient history
                </p>
              </CardContent>
            </Card>
            
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="mx-auto bg-purple-50 p-3 rounded-full w-16 h-16 flex items-center justify-center mb-4">
                  <Hospital className="h-8 w-8 text-purple-600" />
                </div>
                <h3 className="font-medium text-lg mb-2">Hospitals</h3>
                <p className="text-sm text-gray-600">
                  Manage departments, doctors and patient records
                </p>
              </CardContent>
            </Card>
            
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="mx-auto bg-yellow-50 p-3 rounded-full w-16 h-16 flex items-center justify-center mb-4">
                  <FlaskConical className="h-8 w-8 text-yellow-600" />
                </div>
                <h3 className="font-medium text-lg mb-2">Laboratories</h3>
                <p className="text-sm text-gray-600">
                  Process test requests and deliver digital reports
                </p>
              </CardContent>
            </Card>
            
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="mx-auto bg-red-50 p-3 rounded-full w-16 h-16 flex items-center justify-center mb-4">
                  <Package className="h-8 w-8 text-red-600" />
                </div>
                <h3 className="font-medium text-lg mb-2">Pharmacies</h3>
                <p className="text-sm text-gray-600">
                  Fulfill prescriptions and track medicine inventory
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      
      {/* New Smart Features Section */}
      <div className="py-12 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-12">Smart Features</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="flex flex-col items-center text-center">
              <div className="bg-indigo-100 p-3 rounded-full mb-4">
                <QrCode className="h-8 w-8 text-indigo-600" />
              </div>
              <h3 className="font-medium text-lg mb-2">QR Code Sharing</h3>
              <p className="text-gray-600">
                Share medical history instantly via QR code in emergencies
              </p>
            </div>
            
            <div className="flex flex-col items-center text-center">
              <div className="bg-indigo-100 p-3 rounded-full mb-4">
                <Globe className="h-8 w-8 text-indigo-600" />
              </div>
              <h3 className="font-medium text-lg mb-2">Multilingual Support</h3>
              <p className="text-gray-600">
                Access the platform in multiple languages for better accessibility
              </p>
            </div>
            
            <div className="flex flex-col items-center text-center">
              <div className="bg-indigo-100 p-3 rounded-full mb-4">
                <Bell className="h-8 w-8 text-indigo-600" />
              </div>
              <h3 className="font-medium text-lg mb-2">Emergency Tagging</h3>
              <p className="text-gray-600">
                Flag critical conditions for immediate attention
              </p>
            </div>
            
            <div className="flex flex-col items-center text-center">
              <div className="bg-indigo-100 p-3 rounded-full mb-4">
                <CalendarCheck className="h-8 w-8 text-indigo-600" />
              </div>
              <h3 className="font-medium text-lg mb-2">Smart Appointments</h3>
              <p className="text-gray-600">
                Book appointments with intelligent scheduling and reminders
              </p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Benefits Section */}
      <div className="py-12 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-12">Key System Benefits</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="flex flex-col items-center text-center">
              <div className="bg-indigo-100 p-3 rounded-full mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h3 className="font-medium text-lg mb-2">Secure Data Access</h3>
              <p className="text-gray-600">
                Role-based security and encryption to protect sensitive healthcare data
              </p>
            </div>
            
            <div className="flex flex-col items-center text-center">
              <div className="bg-indigo-100 p-3 rounded-full mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="font-medium text-lg mb-2">Universal Patient ID</h3>
              <p className="text-gray-600">
                Seamless identification across all healthcare providers
              </p>
            </div>
            
            <div className="flex flex-col items-center text-center">
              <div className="bg-indigo-100 p-3 rounded-full mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10" />
                </svg>
              </div>
              <h3 className="font-medium text-lg mb-2">Digital Records</h3>
              <p className="text-gray-600">
                Paperless healthcare with easy sharing and download options
              </p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="bg-healthcare-primary text-white py-8 px-4 sm:px-6 lg:px-8 mt-auto">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-xl font-medium mb-4">Ready to transform healthcare management?</h2>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button variant="outline" className="bg-transparent border-white text-white hover:bg-white hover:text-healthcare-primary" onClick={handleRegister}>
              Register Now
            </Button>
            <Button variant="default" className="bg-white text-healthcare-primary hover:bg-gray-100" onClick={handleLogin}>
              Login
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
