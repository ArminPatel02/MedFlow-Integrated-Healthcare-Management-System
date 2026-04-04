
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { LanguageProvider } from "@/contexts/LanguageContext";
import Login from "./pages/Login";
import Register from "./pages/Register";
import PendingApproval from "./pages/PendingApproval";
import DashboardLayout from "./components/dashboard/DashboardLayout";
import Dashboard from "./pages/dashboard/Dashboard";
import LabDashboard from "./pages/dashboard/LabDashboard";
import PharmacyDashboard from "./pages/dashboard/PharmacyDashboard";
import HospitalDashboard from "./pages/dashboard/HospitalDashboard";
import NotFound from "./pages/NotFound";
import MedicalRecords from "./pages/dashboard/MedicalRecords";
import FindDoctors from "./pages/dashboard/FindDoctors";
import Appointments from "./pages/dashboard/Appointments";
import UserProfile from "./pages/dashboard/UserProfile";
import FindPatients from "./pages/dashboard/FindPatients";
import Prescriptions from "./pages/dashboard/Prescriptions";
import TestRequests from "./pages/dashboard/TestRequests";
import Reports from "./pages/dashboard/Reports";
import Inventory from "./pages/dashboard/Inventory";
import PendingApprovals from "./pages/dashboard/PendingApprovals";
import AllUsers from "./pages/dashboard/AllUsers";
import Settings from "./pages/dashboard/Settings";
import Index from "./pages/Index";
import ManageHospitalDoctors from "./pages/dashboard/ManageHospitalDoctors";
import React from "react";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      retry: 1,
    },
  },
});

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <LanguageProvider>
        <AuthProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Index />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/pending-approval" element={<PendingApproval />} />
              
              {/* Protected Dashboard Routes */}
              <Route element={<DashboardLayout />}>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/lab-dashboard" element={<LabDashboard />} />
                <Route path="/pharmacy-dashboard" element={<PharmacyDashboard />} />
                <Route path="/hospital-dashboard" element={<HospitalDashboard />} />
                <Route path="/records" element={<MedicalRecords />} />
                <Route path="/doctors" element={<FindDoctors />} />
                <Route path="/appointments" element={<Appointments />} />
                <Route path="/profile" element={<UserProfile />} />
                <Route path="/patients" element={<FindPatients />} />
                <Route path="/prescriptions" element={<Prescriptions />} />
                <Route path="/test-requests" element={<TestRequests />} />
                <Route path="/reports" element={<Reports />} />
                <Route path="/inventory" element={<Inventory />} />
                <Route path="/approvals" element={<PendingApprovals />} />
                <Route path="/users" element={<AllUsers />} />
                <Route path="/settings" element={<Settings />} />
                <Route path="/manage-doctors" element={<ManageHospitalDoctors />} />
              </Route>
              
              {/* 404 Page */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </AuthProvider>
      </LanguageProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
