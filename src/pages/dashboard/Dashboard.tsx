
import { useAuth } from "@/contexts/AuthContext";
import PatientDashboard from "./PatientDashboard";
import DoctorDashboard from "./DoctorDashboard";
import LabDashboard from "./LabDashboard";
import PharmacyDashboard from "./PharmacyDashboard";
import AdminDashboard from "./AdminDashboard";
import { PlaceholderDashboard } from "./PlaceholderDashboard";

const Dashboard = () => {
  const { user } = useAuth();

  // Render the appropriate dashboard based on user role
  const renderDashboard = () => {
    switch (user?.role) {
      case "patient":
        return <PatientDashboard />;
      case "doctor":
        return <DoctorDashboard />;
      case "lab_head":
      case "lab_employee":
        return <LabDashboard />;
      case "pharmacy":
        return <PharmacyDashboard />;
      case "admin":
        return <AdminDashboard />;
      default:
        return <PlaceholderDashboard role="Unknown" />;
    }
  };

  return renderDashboard();
};

export default Dashboard;
