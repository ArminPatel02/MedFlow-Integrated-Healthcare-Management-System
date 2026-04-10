import { Navigate, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import PatientDashboard from "./PatientDashboard";
import DoctorDashboard from "./DoctorDashboard";
import AdminDashboard from "./AdminDashboard";
import LabDashboard from "./LabDashboard";
import PharmacyDashboard from "./PharmacyDashboard";
import HospitalDashboard from "./HospitalDashboard";
import { PlaceholderDashboard } from "./PlaceholderDashboard";

const Dashboard = () => {
  const storedUser = localStorage.getItem("user");
  const user = storedUser ? JSON.parse(storedUser) : null;

  const navigate = useNavigate();

  // ❌ Not logged in
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // ❌ Not approved
  if (user.role !== "patient" && user.isApproved === false) {
    return <Navigate to="/pending-approval" replace />;
  }

  console.log("CURRENT ROLE:", user.role);
  
  // ✅ Render dashboard directly
  switch (user.role) {
    case "patient":
      return <PatientDashboard />;

    case "doctor":
    case "hospital_doctor":
      return <DoctorDashboard />;

    case "admin":
      return <AdminDashboard />;

    case "lab_head":
    case "lab_employee":
      return <LabDashboard />;

    case "pharmacy":
      return <PharmacyDashboard />;

    case "hospital":
      return <HospitalDashboard />;

    default:
      return <PlaceholderDashboard role="Unknown" />;
  }
};

export default Dashboard;