
import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { toast } from "@/components/ui/use-toast";

export type UserRole = "patient" | "doctor" | "lab_head" | "lab_employee" | "pharmacy" | "admin" | "guest";

export interface User {
  id: string;
  name?: string;
  phone?: string;
  email?: string;
  role: UserRole;
  universalId?: string; // PT-XXXX for patients, DR-XXXX for doctors, etc.
  isApproved?: boolean;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (phone: string, otp: string) => Promise<boolean>;
  logout: () => void;
  register: (userDetails: Partial<User>, role: UserRole) => Promise<boolean>;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock data for demonstration
const mockUsers: User[] = [
  { id: "1", name: "John Doe", phone: "1234567890", role: "patient", universalId: "PT-1001", isApproved: true },
  { id: "2", name: "Dr. Jane Smith", phone: "9876543210", role: "doctor", universalId: "DR-2001", isApproved: true },
  { id: "3", name: "Metro Lab", phone: "5555555555", role: "lab_head", universalId: "LB-3001", isApproved: true },
  { id: "4", name: "Lab Tech", phone: "6666666666", role: "lab_employee", universalId: "LE-4001", isApproved: true },
  { id: "5", name: "City Pharmacy", phone: "7777777777", role: "pharmacy", universalId: "PH-5001", isApproved: true },
  { id: "6", name: "Admin User", phone: "0000000000", role: "admin", universalId: "AD-6001", isApproved: true },
];

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for saved user in localStorage (simulating persistence)
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (error) {
        console.error("Error parsing saved user:", error);
        localStorage.removeItem("user"); // Clear invalid data
      }
    }
    setLoading(false);
  }, []);

  const login = async (phone: string, otp: string): Promise<boolean> => {
    // Simulate API call with delay
    setLoading(true);
    return new Promise((resolve) => {
      setTimeout(() => {
        // In a real app, verify OTP with backend
        // For now, just find a matching user by phone
        const foundUser = mockUsers.find(u => u.phone === phone);
        
        if (foundUser) {
          setUser(foundUser);
          localStorage.setItem("user", JSON.stringify(foundUser));
          toast({
            title: "Login successful",
            description: `Welcome back, ${foundUser.name}`,
          });
          resolve(true);
        } else {
          toast({
            title: "Login failed",
            description: "Invalid phone number or OTP",
            variant: "destructive",
          });
          resolve(false);
        }
        setLoading(false);
      }, 1000);
    });
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
    toast({
      title: "Logged out",
      description: "You have been successfully logged out",
    });
  };

  const register = async (userDetails: Partial<User>, role: UserRole): Promise<boolean> => {
    // Simulate API call with delay
    setLoading(true);
    console.log("Registering user with details:", userDetails, "and role:", role);
    
    return new Promise((resolve) => {
      setTimeout(() => {
        // Check if phone number is already registered
        if (userDetails.phone && mockUsers.some(user => user.phone === userDetails.phone)) {
          toast({
            title: "Registration failed",
            description: "Phone number is already registered",
            variant: "destructive",
          });
          setLoading(false);
          resolve(false);
          return;
        }
        
        // Generate a unique ID based on the role
        const rolePrefix = role === "patient" ? "PT" : 
                          role === "doctor" ? "DR" :
                          role === "lab_head" ? "LB" :
                          role === "lab_employee" ? "LE" :
                          role === "pharmacy" ? "PH" : "UN";
        
        const randomId = Math.floor(1000 + Math.random() * 9000);
        const universalId = `${rolePrefix}-${randomId}`;
        
        // In a real app, save to backend
        const newUser: User = {
          id: `${mockUsers.length + 1}`,
          ...userDetails,
          role,
          universalId,
          isApproved: role === "patient" ? true : false, // Patients auto-approved, others need admin review
        };
        
        // Add to mock users (would be DB in real app)
        mockUsers.push(newUser);
        
        if (role === "patient") {
          // Auto-login patients
          setUser(newUser);
          localStorage.setItem("user", JSON.stringify(newUser));
          toast({
            title: "Registration successful",
            description: `Welcome, ${newUser.name}. Your ID is ${universalId}`,
          });
        } else {
          toast({
            title: "Registration submitted",
            description: "Your account is pending approval",
          });
        }
        
        setLoading(false);
        resolve(true);
      }, 1500);
    });
  };

  return (
    <AuthContext.Provider 
      value={{ 
        user, 
        loading, 
        login, 
        logout, 
        register,
        isAuthenticated: !!user 
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
