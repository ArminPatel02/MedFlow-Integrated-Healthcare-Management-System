
import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  User, 
  Search, 
  UserPlus, 
  CheckCircle,
  XCircle,
  Filter,
  MoreHorizontal
} from "lucide-react";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "@/components/ui/use-toast";
import { UserRole } from "@/contexts/AuthContext";

// Mock user data
const users = [
  { id: "1", name: "John Doe", universalId: "PT-1001", email: "john@example.com", phone: "1234567890", role: "patient" as UserRole, isApproved: true, lastLogin: "2025-04-28" },
  { id: "2", name: "Dr. Jane Smith", universalId: "DR-2001", email: "jane@example.com", phone: "9876543210", role: "doctor" as UserRole, isApproved: true, lastLogin: "2025-04-29" },
  { id: "3", name: "Metro Lab", universalId: "LB-3001", email: "metrolab@example.com", phone: "5555555555", role: "lab_head" as UserRole, isApproved: true, lastLogin: "2025-04-27" },
  { id: "4", name: "Lab Tech", universalId: "LE-4001", email: "labtech@example.com", phone: "6666666666", role: "lab_employee" as UserRole, isApproved: true, lastLogin: "2025-04-25" },
  { id: "5", name: "City Pharmacy", universalId: "PH-5001", email: "pharmacy@example.com", phone: "7777777777", role: "pharmacy" as UserRole, isApproved: false, lastLogin: null },
  { id: "6", name: "Admin User", universalId: "AD-6001", email: "admin@example.com", phone: "0000000000", role: "admin" as UserRole, isApproved: true, lastLogin: "2025-04-30" },
  { id: "7", name: "Dr. Robert Chen", universalId: "DR-2002", email: "robert@example.com", phone: "1212121212", role: "doctor" as UserRole, isApproved: false, lastLogin: null },
  { id: "8", name: "Sarah Wilson", universalId: "PT-1002", email: "sarah@example.com", phone: "3434343434", role: "patient" as UserRole, isApproved: true, lastLogin: "2025-04-26" }
];

// Get counts for each role
const getRoleCounts = () => {
  const counts = {
    all: users.length,
    patients: users.filter(user => user.role === "patient").length,
    doctors: users.filter(user => user.role === "doctor").length,
    lab: users.filter(user => user.role === "lab_head" || user.role === "lab_employee").length,
    pharmacy: users.filter(user => user.role === "pharmacy").length,
    pending: users.filter(user => !user.isApproved).length
  };
  return counts;
};

const roleCounts = getRoleCounts();

const getRoleBadgeColor = (role: UserRole) => {
  switch (role) {
    case "patient":
      return "bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400";
    case "doctor":
      return "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400";
    case "lab_head":
    case "lab_employee":
      return "bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-400";
    case "pharmacy":
      return "bg-amber-100 text-amber-800 dark:bg-amber-900/20 dark:text-amber-400";
    case "admin":
      return "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400";
    default:
      return "bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400";
  }
};

const getRoleDisplayName = (role: UserRole) => {
  switch (role) {
    case "patient":
      return "Patient";
    case "doctor":
      return "Doctor";
    case "lab_head":
      return "Lab Head";
    case "lab_employee":
      return "Lab Employee";
    case "pharmacy":
      return "Pharmacy";
    case "admin":
      return "Admin";
    default:
      return "Guest";
  }
};

const AllUsers = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [approvedFilter, setApprovedFilter] = useState("all");
  
  // Handle user approval toggle
  const handleApprovalToggle = (userId: string, currentStatus: boolean) => {
    toast({
      title: `User ${currentStatus ? "unapproved" : "approved"}`,
      description: `User ID ${userId} has been ${currentStatus ? "unapproved" : "approved"}.`,
      variant: currentStatus ? "destructive" : "default",
    });
  };
  
  // Filter users based on search, role, and approval status
  const filteredUsers = users.filter(user => {
    const matchesSearch = 
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
      user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.universalId.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesRole = 
      roleFilter === "all" || 
      user.role === roleFilter || 
      (roleFilter === "lab" && (user.role === "lab_head" || user.role === "lab_employee"));
    
    const matchesApproval = 
      approvedFilter === "all" || 
      (approvedFilter === "approved" && user.isApproved) || 
      (approvedFilter === "pending" && !user.isApproved);
    
    return matchesSearch && matchesRole && matchesApproval;
  });
  
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold">All Users</h1>
          <p className="text-muted-foreground">Manage all users in the system</p>
        </div>
        <Button>
          <UserPlus className="mr-2 h-4 w-4" />
          Add New User
        </Button>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <Card>
          <CardContent className="p-4 flex flex-col items-center justify-center">
            <div className="text-2xl font-bold">{roleCounts.all}</div>
            <p className="text-sm text-muted-foreground">Total Users</p>
          </CardContent>
        </Card>
        <Card className="bg-blue-50 dark:bg-blue-950/10">
          <CardContent className="p-4 flex flex-col items-center justify-center">
            <div className="text-2xl font-bold text-blue-800 dark:text-blue-400">{roleCounts.patients}</div>
            <p className="text-sm text-blue-800 dark:text-blue-400">Patients</p>
          </CardContent>
        </Card>
        <Card className="bg-green-50 dark:bg-green-950/10">
          <CardContent className="p-4 flex flex-col items-center justify-center">
            <div className="text-2xl font-bold text-green-800 dark:text-green-400">{roleCounts.doctors}</div>
            <p className="text-sm text-green-800 dark:text-green-400">Doctors</p>
          </CardContent>
        </Card>
        <Card className="bg-purple-50 dark:bg-purple-950/10">
          <CardContent className="p-4 flex flex-col items-center justify-center">
            <div className="text-2xl font-bold text-purple-800 dark:text-purple-400">{roleCounts.lab}</div>
            <p className="text-sm text-purple-800 dark:text-purple-400">Lab Staff</p>
          </CardContent>
        </Card>
        <Card className="bg-amber-50 dark:bg-amber-950/10">
          <CardContent className="p-4 flex flex-col items-center justify-center">
            <div className="text-2xl font-bold text-amber-800 dark:text-amber-400">{roleCounts.pharmacy}</div>
            <p className="text-sm text-amber-800 dark:text-amber-400">Pharmacies</p>
          </CardContent>
        </Card>
        <Card className="bg-red-50 dark:bg-red-950/10">
          <CardContent className="p-4 flex flex-col items-center justify-center">
            <div className="text-2xl font-bold text-red-800 dark:text-red-400">{roleCounts.pending}</div>
            <p className="text-sm text-red-800 dark:text-red-400">Pending</p>
          </CardContent>
        </Card>
      </div>
      
      <Tabs defaultValue="all-users">
        <TabsList>
          <TabsTrigger value="all-users">All Users</TabsTrigger>
          <TabsTrigger value="pending-approval">Pending Approval</TabsTrigger>
        </TabsList>
        
        <TabsContent value="all-users" className="space-y-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle>User Search & Filters</CardTitle>
              <CardDescription>Search by name, email, or ID</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col md:flex-row gap-4">
                <div className="relative flex-grow">
                  <Input
                    placeholder="Search users..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                </div>
                <Select value={roleFilter} onValueChange={setRoleFilter}>
                  <SelectTrigger className="w-full md:w-[180px]">
                    <SelectValue placeholder="Filter by role" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Roles</SelectItem>
                    <SelectItem value="patient">Patients</SelectItem>
                    <SelectItem value="doctor">Doctors</SelectItem>
                    <SelectItem value="lab">Lab Staff</SelectItem>
                    <SelectItem value="pharmacy">Pharmacies</SelectItem>
                    <SelectItem value="admin">Admins</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={approvedFilter} onValueChange={setApprovedFilter}>
                  <SelectTrigger className="w-full md:w-[180px]">
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="approved">Approved</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Contact</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Last Login</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredUsers.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell className="font-medium">{user.universalId}</TableCell>
                      <TableCell>{user.name}</TableCell>
                      <TableCell>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getRoleBadgeColor(user.role)}`}>
                          {getRoleDisplayName(user.role)}
                        </span>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm">{user.email}</div>
                        <div className="text-xs text-muted-foreground">{user.phone}</div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center">
                          <Switch 
                            checked={user.isApproved} 
                            onCheckedChange={() => handleApprovalToggle(user.id, user.isApproved)}
                            className="mr-2"
                          />
                          {user.isApproved ? (
                            <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                              <CheckCircle className="h-3 w-3 mr-1" /> Approved
                            </Badge>
                          ) : (
                            <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-200">
                              <XCircle className="h-3 w-3 mr-1" /> Pending
                            </Badge>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        {user.lastLogin || 'Never'}
                      </TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem>View Profile</DropdownMenuItem>
                            <DropdownMenuItem>Edit Details</DropdownMenuItem>
                            <DropdownMenuItem className="text-red-600">Delete User</DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              
              {filteredUsers.length === 0 && (
                <div className="text-center p-8">
                  <User className="h-12 w-12 mx-auto text-muted-foreground" />
                  <h3 className="mt-4 text-lg font-medium">No users found</h3>
                  <p className="text-muted-foreground mt-2">
                    Try adjusting your search or filters.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="pending-approval" className="space-y-4">
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Contact</TableHead>
                    <TableHead>Registration Date</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {users
                    .filter(user => !user.isApproved)
                    .map((user) => (
                      <TableRow key={user.id}>
                        <TableCell className="font-medium">{user.universalId}</TableCell>
                        <TableCell>{user.name}</TableCell>
                        <TableCell>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getRoleBadgeColor(user.role)}`}>
                            {getRoleDisplayName(user.role)}
                          </span>
                        </TableCell>
                        <TableCell>
                          <div className="text-sm">{user.email}</div>
                          <div className="text-xs text-muted-foreground">{user.phone}</div>
                        </TableCell>
                        <TableCell>2025-04-25</TableCell>
                        <TableCell>
                          <div className="flex space-x-2">
                            <Button 
                              variant="default" 
                              size="sm" 
                              onClick={() => handleApprovalToggle(user.id, false)}
                            >
                              <CheckCircle className="h-4 w-4 mr-1" /> Approve
                            </Button>
                            <Button 
                              variant="destructive" 
                              size="sm"
                            >
                              <XCircle className="h-4 w-4 mr-1" /> Reject
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                </TableBody>
              </Table>
              
              {users.filter(user => !user.isApproved).length === 0 && (
                <div className="text-center p-8">
                  <CheckCircle className="h-12 w-12 mx-auto text-green-500" />
                  <h3 className="mt-4 text-lg font-medium">No pending approvals</h3>
                  <p className="text-muted-foreground mt-2">
                    All users have been approved.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AllUsers;
