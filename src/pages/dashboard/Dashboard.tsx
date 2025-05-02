
import { useAuth } from "@/contexts/AuthContext";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import PatientDashboard from "./PatientDashboard";
import DoctorDashboard from "./DoctorDashboard";
import AdminDashboard from "./AdminDashboard";
import { PlaceholderDashboard } from "./PlaceholderDashboard";
import { toast } from "@/components/ui/use-toast";

const Dashboard = () => {
  const { user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  // Redirect to login if not authenticated
  if (!user) {
    return <Navigate to="/login" />;
  }

  // Strictly enforce role-based access to dashboards
  useEffect(() => {
    const currentPath = location.pathname;
    
    // Check if user is trying to access a dashboard that doesn't match their role
    if (currentPath === "/dashboard") {
      // Let the component handle redirection for the main dashboard path
      return;
    } else if (currentPath === "/lab-dashboard" && !(user.role === "lab_head" || user.role === "lab_employee")) {
      toast({
        title: "Access Denied",
        description: "You don't have permission to access the lab dashboard.",
        variant: "destructive",
      });
      redirectToRoleDashboard(user.role, navigate);
      return;
    } else if (currentPath === "/pharmacy-dashboard" && user.role !== "pharmacy") {
      toast({
        title: "Access Denied",
        description: "You don't have permission to access the pharmacy dashboard.",
        variant: "destructive",
      });
      redirectToRoleDashboard(user.role, navigate);
      return;
    }
  }, [location.pathname, user]);

  // Redirect to specific dashboards based on user role
  if (user.role === "lab_head" || user.role === "lab_employee") {
    return <Navigate to="/lab-dashboard" />;
  }
  
  if (user.role === "pharmacy") {
    return <Navigate to="/pharmacy-dashboard" />;
  }

  // Render the appropriate dashboard based on user role
  const renderDashboard = () => {
    switch (user.role) {
      case "patient":
        return <PatientDashboard />;
      case "doctor":
        return <DoctorDashboard />;
      case "admin":
        return <AdminDashboard />;
      default:
        return <PlaceholderDashboard role="Unknown" />;
    }
  };

  return renderDashboard();
};

// Helper function to redirect users to their appropriate dashboard based on role
const redirectToRoleDashboard = (role: string, navigate: any) => {
  if (role === "lab_head" || role === "lab_employee") {
    navigate("/lab-dashboard");
  } else if (role === "pharmacy") {
    navigate("/pharmacy-dashboard");
  } else if (role === "doctor" || role === "patient" || role === "admin") {
    navigate("/dashboard");
  }
};

export default Dashboard;
