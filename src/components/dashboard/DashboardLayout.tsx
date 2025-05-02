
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
    if (!user) return;
    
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

    // Role-based access control for specific paths
    const patientOnlyPaths = ['/records', '/doctors'];
    const doctorOnlyPaths = ['/patients', '/prescriptions'];
    const labOnlyPaths = ['/test-requests', '/reports'];
    const pharmacyOnlyPaths = ['/inventory'];
    const adminOnlyPaths = ['/approvals', '/users', '/settings'];
    
    // Check if the user is trying to access a restricted path
    if (user.role !== 'patient' && patientOnlyPaths.some(path => location.pathname.startsWith(path))) {
      toast({
        title: "Access Denied",
        description: "You don't have permission to access this page.",
        variant: "destructive",
      });
      
      // Redirect to appropriate dashboard
      redirectToRoleDashboard(user.role);
      return;
    } else if (user.role !== 'doctor' && doctorOnlyPaths.some(path => location.pathname.startsWith(path))) {
      toast({
        title: "Access Denied",
        description: "You don't have permission to access this page.",
        variant: "destructive",
      });
      
      redirectToRoleDashboard(user.role);
      return;
    } else if ((user.role !== 'lab_head' && user.role !== 'lab_employee') && 
               labOnlyPaths.some(path => location.pathname.startsWith(path))) {
      toast({
        title: "Access Denied",
        description: "You don't have permission to access this page.",
        variant: "destructive",
      });
      
      redirectToRoleDashboard(user.role);
      return;
    } else if (user.role !== 'pharmacy' && pharmacyOnlyPaths.some(path => location.pathname.startsWith(path))) {
      toast({
        title: "Access Denied",
        description: "You don't have permission to access this page.",
        variant: "destructive",
      });
      
      redirectToRoleDashboard(user.role);
      return;
    } else if (user.role !== 'admin' && adminOnlyPaths.some(path => location.pathname.startsWith(path))) {
      toast({
        title: "Access Denied",
        description: "You don't have permission to access this page.",
        variant: "destructive",
      });
      
      redirectToRoleDashboard(user.role);
      return;
    }
    
    // Redirect users to their specific dashboards based on role
    if (user && location.pathname === "/dashboard") {
      redirectToRoleDashboard(user.role);
    }
  }, [user, navigate, location.pathname]);
  
  const redirectToRoleDashboard = (role: string) => {
    if (role === "lab_head" || role === "lab_employee") {
      navigate("/lab-dashboard");
    } else if (role === "pharmacy") {
      navigate("/pharmacy-dashboard");
    } else if (role === "doctor") {
      navigate("/dashboard"); // Doctor uses the main dashboard
    } else if (role === "patient") {
      navigate("/dashboard"); // Patient uses the main dashboard
    } else if (role === "admin") {
      navigate("/dashboard"); // Admin uses the main dashboard
    }
  };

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
