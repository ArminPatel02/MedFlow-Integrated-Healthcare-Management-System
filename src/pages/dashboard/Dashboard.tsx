
import { useAuth } from "@/contexts/AuthContext";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import PatientDashboard from "./PatientDashboard";
import DoctorDashboard from "./DoctorDashboard";
import AdminDashboard from "./AdminDashboard";
import { PlaceholderDashboard } from "./PlaceholderDashboard";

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

  // Check if user is approved (except for patients who are auto-approved)
  if (user.role !== "patient" && user.isApproved === false) {
    return <Navigate to="/pending-approval" />;
  }

  // Redirect to specific dashboards based on role
  useEffect(() => {
    if (!user) return;
    
    if (user.role === "lab_head" || user.role === "lab_employee") {
      navigate("/lab-dashboard", { replace: true });
    } else if (user.role === "pharmacy") {
      navigate("/pharmacy-dashboard", { replace: true });
    } else if (user.role === "hospital") {
      navigate("/hospital-dashboard", { replace: true });
    }
  }, [user, navigate]);

  // Render the appropriate dashboard based on user role
  const renderDashboard = () => {
    switch (user.role) {
      case "patient":
        return <PatientDashboard />;
      case "doctor":
      case "hospital_doctor":
        return <DoctorDashboard />;
      case "admin":
        return <AdminDashboard />;
      default:
        return <PlaceholderDashboard role="Unknown" />;
    }
  };

  return renderDashboard();
};

export default Dashboard;
