
import { useEffect } from "react";
import { Outlet, Navigate, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import Sidebar from "@/components/dashboard/Sidebar";
import { toast } from "@/components/ui/use-toast";

const DashboardLayout = () => {
  const { user, isAuthenticated, loading } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  
  useEffect(() => {
    // Check if user is not approved but is authenticated (except for patients who are auto-approved)
    if (user && user.role !== "patient" && user.isApproved === false) {
      toast({
        title: "Account Pending Approval",
        description: "Your account is currently pending admin approval.",
      });
      
      // Redirect to a pending approval page
      navigate("/pending-approval");
      return;
    }
    
    // Redirect users to their specific dashboards based on role
    if (user && location.pathname === "/dashboard") {
      if (user.role === "lab_head" || user.role === "lab_employee") {
        navigate("/lab-dashboard");
      } else if (user.role === "pharmacy") {
        navigate("/pharmacy-dashboard");
      }
    }
  }, [user, navigate, location.pathname]);

  // Show loading state
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-pulse-subtle">
          <p className="text-lg font-medium">Loading...</p>
        </div>
      </div>
    );
  }

  // Redirect to login if not authenticated
  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-grow p-6 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
};

export default DashboardLayout;
