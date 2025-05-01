
import { useAuth } from "@/contexts/AuthContext";
import PatientDashboard from "./PatientDashboard";
import DoctorDashboard from "./DoctorDashboard";
import LabDashboard from "./LabDashboard";
import PharmacyDashboard from "./PharmacyDashboard";
import AdminDashboard from "./AdminDashboard";

// Placeholder for dashboards that haven't been fully implemented yet
const PlaceholderDashboard = ({ role }: { role: string }) => (
  <div className="p-8 text-center">
    <h1 className="text-2xl font-bold mb-4">{role} Dashboard</h1>
    <p className="text-muted-foreground">
      The dashboard for this role is under development.
    </p>
  </div>
);

// Lab dashboard placeholder
const LabDashboard = () => (
  <PlaceholderDashboard role="Laboratory" />
);

// Pharmacy dashboard placeholder
const PharmacyDashboard = () => (
  <PlaceholderDashboard role="Pharmacy" />
);

// Admin dashboard placeholder
const AdminDashboard = () => (
  <PlaceholderDashboard role="Admin" />
);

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
