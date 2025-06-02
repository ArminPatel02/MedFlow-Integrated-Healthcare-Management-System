
import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { User, Check, X, Calendar, Phone, Mail } from "lucide-react";
import { toast } from "@/components/ui/use-toast";

const PendingApprovals = () => {
  const { getPendingUsers, approveUser, rejectUser, loading } = useAuth();
  const [pendingUsers, setPendingUsers] = useState(getPendingUsers());
  const [processingUserId, setProcessingUserId] = useState<string | null>(null);

  const refreshPendingUsers = () => {
    setPendingUsers(getPendingUsers());
  };

  const handleApprove = async (userId: string) => {
    setProcessingUserId(userId);
    const success = await approveUser(userId);
    if (success) {
      refreshPendingUsers();
    }
    setProcessingUserId(null);
  };

  const handleReject = async (userId: string) => {
    setProcessingUserId(userId);
    const success = await rejectUser(userId);
    if (success) {
      refreshPendingUsers();
    }
    setProcessingUserId(null);
  };

  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case "doctor": return "bg-green-100 text-green-800";
      case "hospital": return "bg-purple-100 text-purple-800";
      case "lab_head": return "bg-yellow-100 text-yellow-800";
      case "pharmacy": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const formatRole = (role: string) => {
    switch (role) {
      case "lab_head": return "Laboratory";
      case "hospital": return "Hospital";
      case "doctor": return "Doctor";
      case "pharmacy": return "Pharmacy";
      default: return role;
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-pulse">
          <p className="text-lg font-medium">Loading pending approvals...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <User size={24} className="text-healthcare-primary" />
        <div>
          <h1 className="text-2xl font-bold">Pending Approvals</h1>
          <p className="text-muted-foreground">
            Review and manage user registration requests
          </p>
        </div>
      </div>

      {pendingUsers.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <User size={48} className="text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium mb-2">No pending approvals</h3>
            <p className="text-muted-foreground text-center">
              All user registrations have been processed.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4">
          {pendingUsers.map((user) => (
            <Card key={user.id} className="hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="bg-healthcare-primary/10 p-2 rounded-full">
                      <User size={20} className="text-healthcare-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{user.name}</CardTitle>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge className={getRoleBadgeColor(user.role)}>
                          {formatRole(user.role)}
                        </Badge>
                        <span className="text-sm text-muted-foreground">
                          ID: {user.universalId}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleReject(user.id)}
                      disabled={processingUserId === user.id}
                      className="text-red-600 hover:text-red-700 hover:bg-red-50"
                    >
                      <X size={16} className="mr-1" />
                      Reject
                    </Button>
                    <Button
                      size="sm"
                      onClick={() => handleApprove(user.id)}
                      disabled={processingUserId === user.id}
                      className="bg-green-600 hover:bg-green-700"
                    >
                      <Check size={16} className="mr-1" />
                      Approve
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <Phone size={16} className="text-muted-foreground" />
                    <span>{user.phone}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail size={16} className="text-muted-foreground" />
                    <span>{user.email || "Not provided"}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar size={16} className="text-muted-foreground" />
                    <span>Applied: {user.registrationDate}</span>
                  </div>
                </div>
                {user.specialization && (
                  <div className="mt-3 pt-3 border-t">
                    <span className="text-sm font-medium">Specialization: </span>
                    <span className="text-sm text-muted-foreground">{user.specialization}</span>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default PendingApprovals;
