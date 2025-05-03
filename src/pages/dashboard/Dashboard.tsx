
import { useAuth } from "@/contexts/AuthContext";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import PatientDashboard from "./PatientDashboard";
import DoctorDashboard from "./DoctorDashboard";
import AdminDashboard from "./AdminDashboard";
import { PlaceholderDashboard } from "./PlaceholderDashboard";
import { toast } from "@/components/ui/use-toast";

const Dashboard = () => {
  const { user, loading } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  // Show loading state
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-pulse">
          <p className="text-lg font-medium">Loading...</p>
        </div>
      </div>
    );
  }

  // Redirect to login if not authenticated
  if (!user) {
    return <Navigate to="/login" />;
  }

  // Strictly enforce role-based access to dashboards
  useEffect(() => {
    const currentPath = location.pathname;
    
    // Only allow specific roles on specific dashboards
    if (currentPath === "/dashboard" && !["patient", "doctor", "admin"].includes(user.role)) {
      toast({
        title: "Access Denied",
        description: "You don't have permission to access this dashboard.",
        variant: "destructive",
      });
      redirectToRoleDashboard(user.role, navigate);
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
  }, [location.pathname, user, navigate]);

  // Render the appropriate dashboard based on user role
  if (user.role === "lab_head" || user.role === "lab_employee") {
    return <Navigate to="/lab-dashboard" replace />;
  }
  
  if (user.role === "pharmacy") {
    return <Navigate to="/pharmacy-dashboard" replace />;
  }
  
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
    navigate("/lab-dashboard", { replace: true });
  } else if (role === "pharmacy") {
    navigate("/pharmacy-dashboard", { replace: true });
  } else if (role === "doctor" || role === "patient" || role === "admin") {
    navigate("/dashboard", { replace: true });
  } else {
    // Default fallback
    navigate("/login", { replace: true });
  }
};

export default Dashboard;
