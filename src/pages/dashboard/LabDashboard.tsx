
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FileSearch, FlaskConical, TestTube, ClipboardList } from "lucide-react";

const LabDashboard = () => (
  <div className="space-y-6">
    <h1 className="text-2xl font-bold">Laboratory Dashboard</h1>
    
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <StatsCard 
        title="Pending Tests" 
        value="12" 
        description="Tests waiting to be processed"
        icon={<TestTube className="h-5 w-5 text-blue-600" />}
      />
      <StatsCard 
        title="Completed Today" 
        value="8" 
        description="Tests completed today"
        icon={<ClipboardList className="h-5 w-5 text-green-600" />}
      />
      <StatsCard 
        title="High Priority" 
        value="3" 
        description="Tests marked as urgent"
        icon={<FileSearch className="h-5 w-5 text-red-600" />}
      />
      <StatsCard 
        title="Samples" 
        value="45" 
        description="Available sample capacity"
        icon={<FlaskConical className="h-5 w-5 text-amber-600" />}
      />
    </div>
    
    <Card className="mt-6">
      <CardHeader>
        <CardTitle>Recent Test Requests</CardTitle>
        <CardDescription>
          Process and manage lab test requests
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">
          No test requests are available at the moment. New requests will appear here.
        </p>
      </CardContent>
    </Card>
  </div>
);

// Helper component for stats cards
const StatsCard = ({ 
  title, 
  value, 
  description, 
  icon 
}: { 
  title: string; 
  value: string; 
  description: string;
  icon: React.ReactNode;
}) => (
  <Card>
    <CardContent className="p-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <p className="text-2xl font-bold">{value}</p>
          <p className="text-xs text-muted-foreground mt-1">{description}</p>
        </div>
        <div className="bg-primary/10 p-2 rounded-full">
          {icon}
        </div>
      </div>
    </CardContent>
  </Card>
);

export default LabDashboard;
