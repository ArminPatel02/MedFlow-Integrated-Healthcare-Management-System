
import { useAuth } from "@/contexts/AuthContext";
import { Navigate } from "react-router-dom";
import PatientDashboard from "./PatientDashboard";
import DoctorDashboard from "./DoctorDashboard";
import AdminDashboard from "./AdminDashboard";
import { PlaceholderDashboard } from "./PlaceholderDashboard";

const Dashboard = () => {
  const { user } = useAuth();

  // Redirect to login if not authenticated
  if (!user) {
    return <Navigate to="/login" />;
  }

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

export default Dashboard;
