
import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { toast } from "@/components/ui/use-toast";

export type UserRole = 
  | "patient" 
  | "doctor" 
  | "hospital"
  | "hospital_doctor"
  | "lab_head" 
  | "lab_employee" 
  | "pharmacy" 
  | "admin" 
  | "guest";

export interface User {
  id: string;
  name?: string;
  phone?: string;
  email?: string;
  role: UserRole;
  universalId?: string; // PT-XXXX for patients, DR-XXXX for doctors, etc.
  hospitalId?: string; // For hospital doctors, reference to their hospital
  isApproved?: boolean;
  specialization?: string; // For doctors
  registrationDate?: string;
}

export interface RegistrationData {
  name?: string;
  phone?: string;
  email?: string;
  dateOfBirth?: string;
  gender?: string;
  specialization?: string;
  experience?: string;
  licenseNumber?: string;
  clinicName?: string;
  hospitalName?: string;
  labName?: string;
  pharmacyName?: string;
  address?: string;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (phone: string, otp: string) => Promise<boolean>;
  logout: () => void;
  register: (userDetails: RegistrationData, role: UserRole) => Promise<boolean>;
  isAuthenticated: boolean;
  updateUserProfile: (profileData: Partial<User>) => Promise<boolean>;
  registerHospitalDoctor: (doctorDetails: RegistrationData, hospitalId: string) => Promise<boolean>;
  getAllUsers: () => User[];
  approveUser: (userId: string) => Promise<boolean>;
  rejectUser: (userId: string) => Promise<boolean>;
  getPendingUsers: () => User[];
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock data for demonstration - expanded with more users and pending approvals
const mockUsers: User[] = [
  { id: "1", name: "John Doe", phone: "1234567890", role: "patient", universalId: "PT-1001", isApproved: true },
  { id: "2", name: "Dr. Jane Smith", phone: "9876543210", role: "doctor", universalId: "DR-2001", isApproved: true, specialization: "Cardiologist" },
  { id: "3", name: "Metro Lab", phone: "5555555555", role: "lab_head", universalId: "LB-3001", isApproved: true },
  { id: "4", name: "Lab Tech", phone: "6666666666", role: "lab_employee", universalId: "LE-4001", isApproved: true },
  { id: "5", name: "City Pharmacy", phone: "7777777777", role: "pharmacy", universalId: "PH-5001", isApproved: true },
  { id: "6", name: "Admin User", phone: "0000000000", role: "admin", universalId: "AD-6001", isApproved: true },
  { id: "7", name: "Central Hospital", phone: "1111111111", role: "hospital", universalId: "HP-7001", isApproved: true },
  { id: "8", name: "Dr. Robert Chen", phone: "2222222222", role: "hospital_doctor", hospitalId: "7", universalId: "HD-8001", isApproved: true, specialization: "Neurologist" },
  // Pending approvals
  { id: "9", name: "Dr. Sarah Wilson", phone: "3333333333", role: "doctor", universalId: "DR-2002", isApproved: false, specialization: "Pediatrician", registrationDate: "2024-01-15" },
  { id: "10", name: "Green Valley Hospital", phone: "4444444444", role: "hospital", universalId: "HP-7002", isApproved: false, registrationDate: "2024-01-16" },
  { id: "11", name: "Quick Labs", phone: "5555555556", role: "lab_head", universalId: "LB-3002", isApproved: false, registrationDate: "2024-01-17" },
  { id: "12", name: "HealthCare Pharmacy", phone: "8888888888", role: "pharmacy", universalId: "PH-5002", isApproved: false, registrationDate: "2024-01-18" },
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

  const generateUniversalId = (role: UserRole): string => {
    // Generate a unique ID based on the role
    const rolePrefix = 
      role === "patient" ? "PT" : 
      role === "doctor" ? "DR" :
      role === "hospital" ? "HP" :
      role === "hospital_doctor" ? "HD" :
      role === "lab_head" ? "LB" :
      role === "lab_employee" ? "LE" :
      role === "pharmacy" ? "PH" : "UN";
    
    const randomId = Math.floor(1000 + Math.random() * 9000);
    return `${rolePrefix}-${randomId}`;
  };

  const register = async (userDetails: RegistrationData, role: UserRole): Promise<boolean> => {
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
        
        const universalId = generateUniversalId(role);
        
        // In a real app, save to backend
        const newUser: User = {
          id: `${mockUsers.length + 1}`,
          name: userDetails.name,
          phone: userDetails.phone,
          email: userDetails.email,
          role,
          universalId,
          isApproved: role === "patient" ? true : false, // Patients auto-approved, others need admin review
          specialization: userDetails.specialization,
          registrationDate: new Date().toISOString().split('T')[0]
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
            description: "Your account is pending approval. You'll be notified once approved.",
          });
        }
        
        setLoading(false);
        resolve(true);
      }, 1500);
    });
  };

  const updateUserProfile = async (profileData: Partial<User>): Promise<boolean> => {
    // Simulate API call with delay
    setLoading(true);
    
    return new Promise((resolve) => {
      setTimeout(() => {
        if (!user) {
          toast({
            title: "Update failed",
            description: "You must be logged in to update your profile",
            variant: "destructive",
          });
          setLoading(false);
          resolve(false);
          return;
        }
        
        // Update the user in the mock users array
        const updatedUserIndex = mockUsers.findIndex(u => u.id === user.id);
        if (updatedUserIndex !== -1) {
          const updatedUser = { ...mockUsers[updatedUserIndex], ...profileData };
          mockUsers[updatedUserIndex] = updatedUser;
          
          // Update current user
          setUser(updatedUser);
          localStorage.setItem("user", JSON.stringify(updatedUser));
          
          toast({
            title: "Profile updated",
            description: "Your profile has been successfully updated",
          });
          setLoading(false);
          resolve(true);
        } else {
          toast({
            title: "Update failed",
            description: "Could not update profile",
            variant: "destructive",
          });
          setLoading(false);
          resolve(false);
        }
      }, 1000);
    });
  };

  const registerHospitalDoctor = async (doctorDetails: RegistrationData, hospitalId: string): Promise<boolean> => {
    // Simulate API call with delay
    setLoading(true);
    
    return new Promise((resolve) => {
      setTimeout(() => {
        // Check if hospital exists
        const hospital = mockUsers.find(u => u.id === hospitalId && u.role === "hospital");
        if (!hospital) {
          toast({
            title: "Registration failed",
            description: "Hospital not found",
            variant: "destructive",
          });
          setLoading(false);
          resolve(false);
          return;
        }
        
        // Check if phone number is already registered
        if (doctorDetails.phone && mockUsers.some(user => user.phone === doctorDetails.phone)) {
          toast({
            title: "Registration failed",
            description: "Phone number is already registered",
            variant: "destructive",
          });
          setLoading(false);
          resolve(false);
          return;
        }
        
        const universalId = generateUniversalId("hospital_doctor");
        
        // In a real app, save to backend
        const newDoctor: User = {
          id: `${mockUsers.length + 1}`,
          name: doctorDetails.name,
          phone: doctorDetails.phone,
          email: doctorDetails.email,
          role: "hospital_doctor",
          universalId,
          hospitalId,
          isApproved: true, // Auto-approved since added by hospital admin
          specialization: doctorDetails.specialization
        };
        
        // Add to mock users (would be DB in real app)
        mockUsers.push(newDoctor);
        
        toast({
          title: "Doctor added successfully",
          description: `${newDoctor.name} has been added to your hospital staff`,
        });
        
        setLoading(false);
        resolve(true);
      }, 1500);
    });
  };

  const getAllUsers = (): User[] => {
    return mockUsers;
  };

  const getPendingUsers = (): User[] => {
    return mockUsers.filter(user => user.isApproved === false);
  };

  const approveUser = async (userId: string): Promise<boolean> => {
    setLoading(true);
    
    return new Promise((resolve) => {
      setTimeout(() => {
        const userIndex = mockUsers.findIndex(u => u.id === userId);
        if (userIndex !== -1) {
          mockUsers[userIndex].isApproved = true;
          toast({
            title: "User approved",
            description: `${mockUsers[userIndex].name} has been approved successfully`,
          });
          setLoading(false);
          resolve(true);
        } else {
          toast({
            title: "Approval failed",
            description: "User not found",
            variant: "destructive",
          });
          setLoading(false);
          resolve(false);
        }
      }, 500);
    });
  };

  const rejectUser = async (userId: string): Promise<boolean> => {
    setLoading(true);
    
    return new Promise((resolve) => {
      setTimeout(() => {
        const userIndex = mockUsers.findIndex(u => u.id === userId);
        if (userIndex !== -1) {
          const userName = mockUsers[userIndex].name;
          mockUsers.splice(userIndex, 1); // Remove rejected user
          toast({
            title: "User rejected",
            description: `${userName}'s registration has been rejected`,
          });
          setLoading(false);
          resolve(true);
        } else {
          toast({
            title: "Rejection failed",
            description: "User not found",
            variant: "destructive",
          });
          setLoading(false);
          resolve(false);
        }
      }, 500);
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
        isAuthenticated: !!user,
        updateUserProfile,
        registerHospitalDoctor,
        getAllUsers,
        approveUser,
        rejectUser,
        getPendingUsers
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
