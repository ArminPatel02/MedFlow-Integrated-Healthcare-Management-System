
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Package, AlertCircle, ShoppingCart, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const PharmacyDashboard = () => {
  const navigate = useNavigate();
  
  // Handle navigation to inventory
  const handleGoToInventory = () => {
    navigate("/inventory");
  };
  
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
        <div>
          <h1 className="text-2xl font-bold">Pharmacy Dashboard</h1>
          <p className="text-muted-foreground">Manage prescriptions and inventory</p>
        </div>
        <Button onClick={handleGoToInventory}>
          <Package className="mr-2 h-4 w-4" />
          Go to Inventory
        </Button>
      </div>
      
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
          onClick={handleGoToInventory}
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
          onClick={handleGoToInventory}
        />
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Recent Prescriptions</CardTitle>
            <CardDescription>
              View and process pending prescriptions
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col space-y-4">
              {/* We'll show a placeholder message if no prescriptions */}
              <p className="text-muted-foreground">
                No prescriptions are available at the moment. New prescriptions will appear here.
              </p>
              <Button variant="outline">
                <FileText className="mr-2 h-4 w-4" />
                View All Prescriptions
              </Button>
            </div>
          </CardContent>
        </Card>
        
        <Card className="mt-6">
          <CardHeader>
            <div className="flex justify-between items-center">
              <div>
                <CardTitle>Quick Inventory</CardTitle>
                <CardDescription>
                  Recently added or low stock items
                </CardDescription>
              </div>
              <Button size="sm" onClick={handleGoToInventory}>
                <Plus className="mr-2 h-4 w-4" />
                Add Item
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="border rounded p-3 flex justify-between items-center">
                <div>
                  <p className="font-medium">Atorvastatin</p>
                  <p className="text-sm text-red-500">Low Stock: 15 units</p>
                </div>
                <Button variant="outline" size="sm">Reorder</Button>
              </div>
              
              <div className="border rounded p-3 flex justify-between items-center">
                <div>
                  <p className="font-medium">Cetirizine</p>
                  <p className="text-sm text-red-500">Low Stock: 18 units</p>
                </div>
                <Button variant="outline" size="sm">Reorder</Button>
              </div>
              
              <Button variant="outline" className="w-full" onClick={handleGoToInventory}>
                <Package className="mr-2 h-4 w-4" />
                View Full Inventory
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

// Helper component for stats cards
const StatsCard = ({ 
  title, 
  value, 
  description, 
  icon,
  onClick
}: { 
  title: string; 
  value: string; 
  description: string;
  icon: React.ReactNode;
  onClick?: () => void;
}) => (
  <Card className={onClick ? "cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-900/10 transition-colors" : ""} onClick={onClick}>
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
