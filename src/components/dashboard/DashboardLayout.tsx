
import { useEffect, useState } from "react";
import { Outlet, Navigate, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import Sidebar from "@/components/dashboard/Sidebar";
import { toast } from "@/components/ui/use-toast";
import { useIsMobile } from "@/hooks/use-mobile";
import {
  Sheet,
  SheetContent,
  SheetTrigger
} from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";

const DashboardLayout = () => {
  const { user, isAuthenticated, loading } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const isMobile = useIsMobile();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  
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
    const hospitalOnlyPaths = ['/manage-doctors'];
    const labOnlyPaths = ['/test-requests', '/reports'];
    const pharmacyOnlyPaths = ['/inventory'];
    const adminOnlyPaths = ['/approvals', '/users', '/settings'];
    
    // Check dashboard-specific paths separately from feature-specific paths
    if (pathname === "/dashboard" && !(user.role === "patient" || user.role === "doctor" || user.role === "admin" || user.role === "hospital_doctor")) {
      redirectToRoleDashboard(user.role);
      return;
    }
    
    // For role-specific dashboard paths, only check if accessing a different role's dashboard
    if (pathname === "/hospital-dashboard" && user.role !== "hospital") {
      toast({
        title: "Access Denied",
        description: "You don't have permission to access the hospital dashboard.",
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

  // Mobile layout with slide-out sidebar
  if (isMobile) {
    return (
      <div className="flex min-h-screen w-full bg-background">
        <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
          <SheetContent side="left" className="p-0 w-[80%] max-w-[280px] border-r">
            <Sidebar className="h-full w-full border-none" />
          </SheetContent>
        </Sheet>
        
        <main className="flex-grow flex flex-col">
          <div className="flex items-center p-4 border-b">
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" onClick={() => setSidebarOpen(true)}>
                <Menu size={24} />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <h1 className="text-xl font-bold ml-3 text-healthcare-primary">MedFlowSecure</h1>
          </div>
          <div className="flex-grow p-4 overflow-y-auto">
            <Outlet />
          </div>
        </main>
      </div>
    );
  }
  
  // Desktop layout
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
