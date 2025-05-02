
import { useLabData } from "@/hooks/useLabData";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileSearch, FlaskConical, TestTube, ClipboardList } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { toast } from "@/components/ui/use-toast";

const LabDashboard = () => {
  const { 
    labStats, 
    labTests, 
    isLoading, 
    updateStatus, 
    getPendingTests 
  } = useLabData();

  const handleProcessTest = (testId: string) => {
    updateStatus({ testId, status: "In Progress" });
    toast({
      title: "Test processing started",
      description: "The test has been moved to In Progress.",
    });
  };

  const handleCompleteTest = (testId: string) => {
    updateStatus({ testId, status: "Complete" });
    toast({
      title: "Test completed",
      description: "The test has been marked as Complete.",
    });
  };

  if (isLoading) {
    return <LoadingSkeleton />;
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Laboratory Dashboard</h1>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard 
          title="Pending Tests" 
          value={labStats?.pendingTests.toString() || "0"} 
          description="Tests waiting to be processed"
          icon={<TestTube className="h-5 w-5 text-blue-600" />}
        />
        <StatsCard 
          title="Completed Today" 
          value={labStats?.completedToday.toString() || "0"} 
          description="Tests completed today"
          icon={<ClipboardList className="h-5 w-5 text-green-600" />}
        />
        <StatsCard 
          title="High Priority" 
          value={labStats?.highPriority.toString() || "0"} 
          description="Tests marked as urgent"
          icon={<FileSearch className="h-5 w-5 text-red-600" />}
        />
        <StatsCard 
          title="Samples" 
          value={labStats?.sampleCapacity.toString() || "0"} 
          description="Available sample capacity"
          icon={<FlaskConical className="h-5 w-5 text-amber-600" />}
        />
      </div>
      
      <Tabs defaultValue="pending">
        <TabsList>
          <TabsTrigger value="pending">Pending</TabsTrigger>
          <TabsTrigger value="in-progress">In Progress</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
        </TabsList>
        
        <TabsContent value="pending" className="space-y-4">
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Test Requests</CardTitle>
              <CardDescription>
                Process and manage pending lab test requests
              </CardDescription>
            </CardHeader>
            <CardContent>
              {getPendingTests().length > 0 ? (
                <div className="grid gap-4">
                  {getPendingTests().map((test) => (
                    <Card key={test.id} className="overflow-hidden">
                      <CardContent className="p-4">
                        <div className="flex justify-between items-center">
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <h3 className="font-medium">{test.testName}</h3>
                              {test.priority === "High" && (
                                <Badge variant="outline" className="bg-orange-50 text-orange-700 border-orange-200">High</Badge>
                              )}
                              {test.priority === "Urgent" && (
                                <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200">Urgent</Badge>
                              )}
                            </div>
                            <p className="text-sm text-muted-foreground">Patient: {test.patientName} ({test.patientId})</p>
                            <p className="text-sm text-muted-foreground">Date: {test.date}</p>
                          </div>
                          <Button onClick={() => handleProcessTest(test.id)}>
                            Process
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <p className="text-muted-foreground">
                  No pending test requests available.
                </p>
              )}
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="in-progress" className="space-y-4">
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>In Progress Tests</CardTitle>
              <CardDescription>
                Tests currently being processed
              </CardDescription>
            </CardHeader>
            <CardContent>
              {labTests.filter(test => test.status === "In Progress").length > 0 ? (
                <div className="grid gap-4">
                  {labTests
                    .filter(test => test.status === "In Progress")
                    .map((test) => (
                      <Card key={test.id} className="overflow-hidden">
                        <CardContent className="p-4">
                          <div className="flex justify-between items-center">
                            <div className="space-y-1">
                              <div className="flex items-center gap-2">
                                <h3 className="font-medium">{test.testName}</h3>
                                {test.priority === "High" && (
                                  <Badge variant="outline" className="bg-orange-50 text-orange-700 border-orange-200">High</Badge>
                                )}
                                {test.priority === "Urgent" && (
                                  <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200">Urgent</Badge>
                                )}
                              </div>
                              <p className="text-sm text-muted-foreground">Patient: {test.patientName} ({test.patientId})</p>
                              <p className="text-sm text-muted-foreground">Date: {test.date}</p>
                            </div>
                            <Button onClick={() => handleCompleteTest(test.id)}>
                              Complete
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                </div>
              ) : (
                <p className="text-muted-foreground">
                  No tests are currently in progress.
                </p>
              )}
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="completed" className="space-y-4">
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Completed Tests</CardTitle>
              <CardDescription>
                Tests that have been completed
              </CardDescription>
            </CardHeader>
            <CardContent>
              {labTests.filter(test => test.status === "Complete").length > 0 ? (
                <div className="grid gap-4">
                  {labTests
                    .filter(test => test.status === "Complete")
                    .map((test) => (
                      <Card key={test.id} className="overflow-hidden">
                        <CardContent className="p-4">
                          <div className="flex justify-between items-center">
                            <div className="space-y-1">
                              <h3 className="font-medium">{test.testName}</h3>
                              <p className="text-sm text-muted-foreground">Patient: {test.patientName} ({test.patientId})</p>
                              <p className="text-sm text-muted-foreground">Date: {test.date}</p>
                            </div>
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="outline">Actions</Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent>
                                <DropdownMenuItem>View Details</DropdownMenuItem>
                                <DropdownMenuItem>Print Report</DropdownMenuItem>
                                <DropdownMenuItem>Send Results</DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                </div>
              ) : (
                <p className="text-muted-foreground">
                  No completed tests available.
                </p>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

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

// Loading skeleton component
const LoadingSkeleton = () => (
  <div className="space-y-6">
    <h1 className="text-2xl font-bold">Laboratory Dashboard</h1>
    
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {[1, 2, 3, 4].map((i) => (
        <Card key={i}>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <Skeleton className="h-4 w-24 mb-2" />
                <Skeleton className="h-8 w-16 mb-2" />
                <Skeleton className="h-3 w-32" />
              </div>
              <Skeleton className="h-10 w-10 rounded-full" />
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
    
    <Card className="mt-6">
      <CardHeader>
        <Skeleton className="h-6 w-48 mb-2" />
        <Skeleton className="h-4 w-72" />
      </CardHeader>
      <CardContent className="space-y-4">
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-24 w-full" />
        ))}
      </CardContent>
    </Card>
  </div>
);

export default LabDashboard;
