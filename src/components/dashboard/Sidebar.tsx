
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { 
  User, 
  FileText, 
  FileSearch, 
  Search, 
  Calendar, 
  Settings, 
  Home, 
  Package, 
  LogOut,
  FlaskConical,
  Pill
} from "lucide-react";

interface SidebarProps {
  className?: string;
}

interface SidebarItemProps {
  href: string;
  icon: React.ElementType;
  label: string;
  isActive?: boolean;
}

const SidebarItem = ({ href, icon: Icon, label, isActive }: SidebarItemProps) => {
  return (
    <Link to={href}>
      <Button
        variant="ghost"
        className={cn(
          "w-full justify-start gap-2 pl-2",
          isActive && "bg-accent text-accent-foreground"
        )}
      >
        <Icon size={18} />
        <span>{label}</span>
      </Button>
    </Link>
  );
};

export const Sidebar = ({ className }: SidebarProps) => {
  const { user, logout } = useAuth();
  const location = useLocation();
  
  // Get navigation items based on user role
  const getNavItems = () => {
    switch (user?.role) {
      case "patient":
        return [
          { href: "/dashboard", icon: Home, label: "Dashboard" },
          { href: "/records", icon: FileText, label: "Medical Records" },
          { href: "/doctors", icon: User, label: "Find Doctors" },
          { href: "/appointments", icon: Calendar, label: "Appointments" },
          { href: "/profile", icon: User, label: "Profile" },
        ];
      case "doctor":
        return [
          { href: "/dashboard", icon: Home, label: "Dashboard" },
          { href: "/patients", icon: Search, label: "Find Patients" },
          { href: "/prescriptions", icon: FileText, label: "Prescriptions" },
          { href: "/appointments", icon: Calendar, label: "Appointments" },
          { href: "/profile", icon: User, label: "Profile" },
        ];
      case "lab_head":
      case "lab_employee":
        return [
          { href: "/lab-dashboard", icon: FlaskConical, label: "Lab Dashboard" },
          { href: "/test-requests", icon: Package, label: "Test Requests" },
          { href: "/reports", icon: FileText, label: "Reports" },
          { href: "/profile", icon: User, label: "Profile" },
        ];
      case "pharmacy":
        return [
          { href: "/pharmacy-dashboard", icon: Pill, label: "Pharmacy Dashboard" },
          { href: "/prescriptions", icon: FileText, label: "Prescriptions" },
          { href: "/inventory", icon: Package, label: "Inventory" },
          { href: "/profile", icon: User, label: "Profile" },
        ];
      case "admin":
        return [
          { href: "/dashboard", icon: Home, label: "Dashboard" },
          { href: "/approvals", icon: User, label: "Pending Approvals" },
          { href: "/users", icon: User, label: "All Users" },
          { href: "/settings", icon: Settings, label: "Settings" },
        ];
      default:
        return [];
    }
  };
  
  const navItems = getNavItems();

  return (
    <div className={cn("h-screen w-64 p-4 border-r bg-background", className)}>
      <div className="flex flex-col h-full">
        <div className="mb-8 px-2">
          <h1 className="text-xl font-bold text-healthcare-primary">MedFlowSecure</h1>
          <div className="flex items-center mt-4 space-x-2">
            <div className="w-8 h-8 rounded-full bg-healthcare-primary/10 flex items-center justify-center">
              <User size={18} className="text-healthcare-primary" />
            </div>
            <div>
              <p className="text-sm font-medium">{user?.name || "User"}</p>
              <p className="text-xs text-muted-foreground">{user?.universalId}</p>
            </div>
          </div>
        </div>
        
        <nav className="space-y-1 flex-grow">
          {navItems.map((item) => (
            <SidebarItem 
              key={item.href} 
              href={item.href} 
              icon={item.icon} 
              label={item.label} 
              isActive={location.pathname === item.href} 
            />
          ))}
        </nav>
        
        <div className="mt-auto pt-4 border-t">
          <Button 
            variant="ghost" 
            className="w-full justify-start gap-2 text-red-500 hover:text-red-600 hover:bg-red-50"
            onClick={logout}
          >
            <LogOut size={18} />
            <span>Log out</span>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
