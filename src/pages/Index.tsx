
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";

const Index = () => {
  const navigate = useNavigate();
  const { user, loading } = useAuth();
  
  useEffect(() => {
    // Wait until auth state is determined
    if (loading) return;
    
    // If user is logged in, redirect to appropriate dashboard
    if (user) {
      // Strict role-based redirection
      if (user.role === "lab_head" || user.role === "lab_employee") {
        navigate("/lab-dashboard");
      } else if (user.role === "pharmacy") {
        navigate("/pharmacy-dashboard");
      } else if (["patient", "doctor", "admin"].includes(user.role)) {
        navigate("/dashboard");
      }
    } else {
      // Redirect to login page if not authenticated
      navigate("/login");
    }
  }, [navigate, user, loading]);
  
  // This won't be displayed because we're redirecting,
  // but it's a good fallback
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-2xl font-bold mb-4">MedFlowSecure</h1>
        <p className="text-gray-600">Redirecting to appropriate page...</p>
      </div>
    </div>
  );
};

export default Index;
