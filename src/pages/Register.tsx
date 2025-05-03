
import { useState } from "react";
import { Link } from "react-router-dom";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import PatientRegistrationForm from "@/components/auth/PatientRegistrationForm";
import DoctorRegistrationForm from "@/components/auth/DoctorRegistrationForm";
import LabRegistrationForm from "@/components/auth/LabRegistrationForm";
import PharmacyRegistrationForm from "@/components/auth/PharmacyRegistrationForm";
import HospitalRegistrationForm from "@/components/auth/HospitalRegistrationForm";

const Register = () => {
  const [activeTab, setActiveTab] = useState("patient");

  return (
    <div className="healthcare-container min-h-screen flex flex-col items-center justify-center py-12">
      <div className="w-full max-w-4xl">
        <div className="flex flex-col items-center text-center mb-8">
          <h1 className="text-3xl font-bold text-healthcare-primary">Create your account</h1>
          <p className="text-muted-foreground mt-2 max-w-xl">
            Join our digital healthcare platform to securely manage health records, 
            connect with healthcare providers, and access services.
          </p>
        </div>

        <Tabs defaultValue="patient" value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid grid-cols-5 mb-8">
            <TabsTrigger value="patient">Patient</TabsTrigger>
            <TabsTrigger value="doctor">Doctor</TabsTrigger>
            <TabsTrigger value="hospital">Hospital</TabsTrigger>
            <TabsTrigger value="laboratory">Laboratory</TabsTrigger>
            <TabsTrigger value="pharmacy">Pharmacy</TabsTrigger>
          </TabsList>

          <Card>
            <CardHeader className="pb-4">
              <CardTitle>
                {activeTab === "patient" ? "Patient Registration" : 
                 activeTab === "doctor" ? "Healthcare Provider Registration" : 
                 activeTab === "hospital" ? "Hospital/Clinic Registration" :
                 activeTab === "laboratory" ? "Laboratory Registration" : 
                 "Pharmacy Registration"}
              </CardTitle>
              <CardDescription>
                {activeTab === "patient" ? 
                  "Create your patient account to access your medical records and connect with healthcare providers" : 
                 activeTab === "doctor" ? 
                  "Register as an independent healthcare provider to manage patients and digital prescriptions" : 
                 activeTab === "hospital" ? 
                  "Register your hospital or clinic to manage departments, doctors, and patient records" :
                 activeTab === "laboratory" ? 
                  "Register your laboratory to provide testing services and deliver digital reports" : 
                  "Register your pharmacy to fulfill digital prescriptions and manage medication dispensing"}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <TabsContent value="patient">
                <PatientRegistrationForm />
              </TabsContent>
              <TabsContent value="doctor">
                <DoctorRegistrationForm />
              </TabsContent>
              <TabsContent value="hospital">
                <HospitalRegistrationForm />
              </TabsContent>
              <TabsContent value="laboratory">
                <LabRegistrationForm />
              </TabsContent>
              <TabsContent value="pharmacy">
                <PharmacyRegistrationForm />
              </TabsContent>
            </CardContent>
          </Card>
        </Tabs>

        <p className="text-center mt-8">
          Already have an account?{" "}
          <Link to="/login" className="text-healthcare-primary font-medium hover:underline">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
