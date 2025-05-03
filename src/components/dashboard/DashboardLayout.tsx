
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
      navigate("/pending-approval", { replace: true });
      return;
    }

    // Strictly enforce role-based routing
    const pathname = location.pathname;
    
    // Role-based path restrictions
    const patientOnlyPaths = ['/records', '/doctors'];
    const doctorOnlyPaths = ['/patients', '/prescriptions'];
    const hospitalOnlyPaths = ['/hospital-dashboard', '/manage-doctors'];
    const labOnlyPaths = ['/test-requests', '/reports', '/lab-dashboard'];
    const pharmacyOnlyPaths = ['/inventory', '/pharmacy-dashboard'];
    const adminOnlyPaths = ['/approvals', '/users', '/settings'];
    
    // Enforce base dashboard access
    if (pathname === "/dashboard" && !(user.role === "patient" || user.role === "doctor" || user.role === "admin" || user.role === "hospital_doctor")) {
      toast({
        title: "Access Denied",
        description: "You don't have permission to access this dashboard.",
        variant: "destructive",
      });
      redirectToRoleDashboard(user.role);
      return;
    }
    
    if (pathname === "/lab-dashboard" && !(user.role === "lab_head" || user.role === "lab_employee")) {
      toast({
        title: "Access Denied",
        description: "You don't have permission to access the lab dashboard.",
        variant: "destructive",
      });
      redirectToRoleDashboard(user.role);
      return;
    }
    
    if (pathname === "/pharmacy-dashboard" && user.role !== "pharmacy") {
      toast({
        title: "Access Denied",
        description: "You don't have permission to access the pharmacy dashboard.",
        variant: "destructive",
      });
      redirectToRoleDashboard(user.role);
      return;
    }
    
    if (pathname === "/hospital-dashboard" && user.role !== "hospital") {
      toast({
        title: "Access Denied",
        description: "You don't have permission to access the hospital dashboard.",
        variant: "destructive",
      });
      redirectToRoleDashboard(user.role);
      return;
    }
    
    // Check feature-specific paths
    if ((user.role !== 'patient') && patientOnlyPaths.some(path => pathname.startsWith(path))) {
      toast({
        title: "Access Denied",
        description: "You don't have permission to access this page.",
        variant: "destructive",
      });
      
      redirectToRoleDashboard(user.role);
      return;
    } else if ((user.role !== 'doctor' && user.role !== 'hospital_doctor') && doctorOnlyPaths.some(path => pathname.startsWith(path))) {
      toast({
        title: "Access Denied",
        description: "You don't have permission to access this page.",
        variant: "destructive",
      });
      
      redirectToRoleDashboard(user.role);
      return;
    } else if (user.role !== 'hospital' && hospitalOnlyPaths.some(path => pathname.startsWith(path))) {
      toast({
        title: "Access Denied",
        description: "You don't have permission to access this page.",
        variant: "destructive",
      });
      
      redirectToRoleDashboard(user.role);
      return;
    } else if ((user.role !== 'lab_head' && user.role !== 'lab_employee') && 
               labOnlyPaths.some(path => pathname.startsWith(path))) {
      toast({
        title: "Access Denied",
        description: "You don't have permission to access this page.",
        variant: "destructive",
      });
      
      redirectToRoleDashboard(user.role);
      return;
    } else if (user.role !== 'pharmacy' && pharmacyOnlyPaths.some(path => pathname.startsWith(path))) {
      toast({
        title: "Access Denied",
        description: "You don't have permission to access this page.",
        variant: "destructive",
      });
      
      redirectToRoleDashboard(user.role);
      return;
    } else if (user.role !== 'admin' && adminOnlyPaths.some(path => pathname.startsWith(path))) {
      toast({
        title: "Access Denied",
        description: "You don't have permission to access this page.",
        variant: "destructive",
      });
      
      redirectToRoleDashboard(user.role);
      return;
    }
    
  }, [user, navigate, location.pathname]);
  
  const redirectToRoleDashboard = (role: string) => {
    if (role === "lab_head" || role === "lab_employee") {
      navigate("/lab-dashboard", { replace: true });
    } else if (role === "pharmacy") {
      navigate("/pharmacy-dashboard", { replace: true });
    } else if (role === "hospital") {
      navigate("/hospital-dashboard", { replace: true });
    } else if (role === "doctor" || role === "patient" || role === "admin" || role === "hospital_doctor") {
      navigate("/dashboard", { replace: true });
    } else {
      // Fallback
      navigate("/login", { replace: true });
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
    <div className="flex min-h-screen w-full">
      <Sidebar />
      <main className="flex-grow p-6 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
};

export default DashboardLayout;
