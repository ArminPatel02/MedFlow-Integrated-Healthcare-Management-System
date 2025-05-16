
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Package, AlertCircle, ShoppingCart, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { useIsMobile } from "@/hooks/use-mobile";

const PharmacyDashboard = () => {
  const navigate = useNavigate();
  const isMobile = useIsMobile();
  
  // Handle navigation to inventory
  const handleGoToInventory = () => {
    navigate("/inventory");
  };
  
  return (
    <div className="space-y-4">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4">
        <div>
          <h1 className={`font-bold ${isMobile ? 'text-xl' : 'text-2xl'}`}>Pharmacy Dashboard</h1>
          <p className="text-muted-foreground text-sm">Manage prescriptions and inventory</p>
        </div>
        <Button 
          onClick={handleGoToInventory} 
          className={isMobile ? "w-full mt-2" : ""}
          size={isMobile ? "sm" : "default"}
        >
          <Package className="mr-2 h-4 w-4" />
          Go to Inventory
        </Button>
      </div>
      
      <div className={`grid gap-3 ${isMobile ? 'grid-cols-2' : 'md:grid-cols-2 lg:grid-cols-4'}`}>
        <StatsCard 
          title="Pending Orders" 
          value="7" 
          description="To dispense"
          icon={<FileText className="h-5 w-5 text-blue-600" />}
          isMobile={isMobile}
        />
        <StatsCard 
          title="Low Stock" 
          value="12" 
          description="Need reorder"
          icon={<AlertCircle className="h-5 w-5 text-amber-600" />}
          onClick={handleGoToInventory}
          isMobile={isMobile}
        />
        <StatsCard 
          title="Completed" 
          value="15" 
          description="Today"
          icon={<ShoppingCart className="h-5 w-5 text-green-600" />}
          isMobile={isMobile}
        />
        <StatsCard 
          title="Inventory" 
          value="450+" 
          description="Total items"
          icon={<Package className="h-5 w-5 text-purple-600" />}
          onClick={handleGoToInventory}
          isMobile={isMobile}
        />
      </div>
      
      <div className={`grid ${isMobile ? 'grid-cols-1 gap-4' : 'grid-cols-1 md:grid-cols-2 gap-6'}`}>
        <Card className="mt-2">
          <CardHeader className={isMobile ? "p-3" : ""}>
            <CardTitle className={isMobile ? "text-lg" : ""}>Recent Prescriptions</CardTitle>
            <CardDescription>
              View and process pending prescriptions
            </CardDescription>
          </CardHeader>
          <CardContent className={isMobile ? "p-3 pt-0" : ""}>
            <div className="flex flex-col space-y-4">
              {/* We'll show a placeholder message if no prescriptions */}
              <p className="text-muted-foreground text-sm">
                No prescriptions are available at the moment. New prescriptions will appear here.
              </p>
              <Button variant="outline" size={isMobile ? "sm" : "default"} className="w-full">
                <FileText className="mr-2 h-4 w-4" />
                View All Prescriptions
              </Button>
            </div>
          </CardContent>
        </Card>
        
        <Card className="mt-2">
          <CardHeader className={isMobile ? "p-3" : ""}>
            <div className="flex justify-between items-center">
              <div>
                <CardTitle className={isMobile ? "text-lg" : ""}>Quick Inventory</CardTitle>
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
          <CardContent className={isMobile ? "p-3 pt-0" : ""}>
            <div className="space-y-3">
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
              
              <Button variant="outline" className="w-full" size={isMobile ? "sm" : "default"} onClick={handleGoToInventory}>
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
  onClick,
  isMobile
}: { 
  title: string; 
  value: string; 
  description: string;
  icon: React.ReactNode;
  onClick?: () => void;
  isMobile?: boolean;
}) => (
  <Card 
    className={`${onClick ? "cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-900/10 transition-colors" : ""} ${isMobile ? "mobile-card" : ""}`} 
    onClick={onClick}
  >
    <CardContent className={isMobile ? "p-3" : "p-4"}>
      <div className="flex items-center justify-between">
        <div>
          <p className={`${isMobile ? "text-xs" : "text-sm"} font-medium text-muted-foreground`}>{title}</p>
          <p className={`${isMobile ? "text-xl" : "text-2xl"} font-bold`}>{value}</p>
          <p className={`${isMobile ? "text-[10px]" : "text-xs"} text-muted-foreground mt-1`}>{description}</p>
        </div>
        <div className="bg-primary/10 p-2 rounded-full">
          {icon}
        </div>
      </div>
    </CardContent>
  </Card>
);

export default PharmacyDashboard;
