
import { Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

const PendingApproval = () => {
  const { user, logout } = useAuth();
  
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <Card className="max-w-lg w-full">
        <CardHeader>
          <CardTitle className="text-2xl text-center">Account Pending Approval</CardTitle>
          <CardDescription className="text-center">
            Thank you for registering with MedFlowSecure
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="bg-yellow-50 border border-yellow-100 rounded-lg p-4">
            <h3 className="font-semibold flex items-center text-yellow-800">
              <span className="inline-block w-2 h-2 rounded-full bg-yellow-500 mr-2"></span>
              Your account is pending verification
            </h3>
            <p className="mt-2 text-yellow-700 text-sm">
              Our team is reviewing your submitted documents and information. 
              This process typically takes 1-3 business days.
            </p>
          </div>
          
          <div className="border rounded-lg p-4">
            <h3 className="font-medium">Your Registration Details</h3>
            <div className="mt-2 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Name:</span>
                <span className="font-medium">{user?.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">ID:</span>
                <span className="font-medium">{user?.universalId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Role:</span>
                <span className="font-medium capitalize">{user?.role?.replace('_', ' ')}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Status:</span>
                <span className="status-badge status-pending">Pending</span>
              </div>
            </div>
          </div>
          
          <div className="space-y-2">
            <h3 className="font-medium">What happens next?</h3>
            <ul className="list-disc pl-5 space-y-1 text-sm">
              <li>You'll receive a notification once your account is approved</li>
              <li>You can then log in and access your dashboard</li>
              <li>If additional information is needed, we'll contact you</li>
            </ul>
          </div>
        </CardContent>
        <CardFooter className="flex flex-col space-y-3">
          <Button variant="outline" className="w-full" onClick={logout}>
            Log Out
          </Button>
          <p className="text-xs text-center text-muted-foreground">
            For urgent assistance, please contact support at{" "}
            <a href="mailto:support@medflowsecure.com" className="text-healthcare-primary">
              support@medflowsecure.com
            </a>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
};

export default PendingApproval;
