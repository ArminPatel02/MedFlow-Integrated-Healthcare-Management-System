
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Package, AlertCircle, ShoppingCart } from "lucide-react";

const PharmacyDashboard = () => (
  <div className="space-y-6">
    <h1 className="text-2xl font-bold">Pharmacy Dashboard</h1>
    
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <StatsCard 
        title="Pending Orders" 
        value="7" 
        description="Prescriptions to dispense"
        icon={<FileText className="h-5 w-5 text-blue-600" />}
      />
      <StatsCard 
        title="Low Stock Items" 
        value="12" 
        description="Items that need reordering"
        icon={<AlertCircle className="h-5 w-5 text-amber-600" />}
      />
      <StatsCard 
        title="Completed Today" 
        value="15" 
        description="Orders completed today"
        icon={<ShoppingCart className="h-5 w-5 text-green-600" />}
      />
      <StatsCard 
        title="Inventory" 
        value="450+" 
        description="Total inventory items"
        icon={<Package className="h-5 w-5 text-purple-600" />}
      />
    </div>
    
    <Card className="mt-6">
      <CardHeader>
        <CardTitle>Recent Prescriptions</CardTitle>
        <CardDescription>
          View and process pending prescriptions
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">
          No prescriptions are available at the moment. New prescriptions will appear here.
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

export default PharmacyDashboard;
