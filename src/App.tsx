
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import PendingApproval from "./pages/PendingApproval";
import DashboardLayout from "./components/dashboard/DashboardLayout";
import Dashboard from "./pages/dashboard/Dashboard";
import LabDashboard from "./pages/dashboard/LabDashboard";
import PharmacyDashboard from "./pages/dashboard/PharmacyDashboard";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <AuthProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/pending-approval" element={<PendingApproval />} />
            
            {/* Protected Dashboard Routes */}
            <Route element={<DashboardLayout />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/lab-dashboard" element={<LabDashboard />} />
              <Route path="/pharmacy-dashboard" element={<PharmacyDashboard />} />
              <Route path="/records" element={<Navigate to="/dashboard" />} />
              <Route path="/doctors" element={<Navigate to="/dashboard" />} />
              <Route path="/appointments" element={<Navigate to="/dashboard" />} />
              <Route path="/profile" element={<Navigate to="/dashboard" />} />
              <Route path="/patients" element={<Navigate to="/dashboard" />} />
              <Route path="/prescriptions" element={<Navigate to="/dashboard" />} />
              <Route path="/test-requests" element={<Navigate to="/dashboard" />} />
              <Route path="/reports" element={<Navigate to="/dashboard" />} />
              <Route path="/inventory" element={<Navigate to="/dashboard" />} />
              {/* Add more dashboard routes as needed */}
            </Route>
            
            {/* 404 Page */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
