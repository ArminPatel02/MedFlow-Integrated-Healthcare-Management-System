
import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Package, 
  Search, 
  Plus, 
  FileText, 
  AlertTriangle,
  TrendingDown
} from "lucide-react";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import AddInventoryItemModal from "@/components/pharmacy/AddInventoryItemModal";

// Mock inventory data
const initialInventoryItems = [
  { id: "MED001", name: "Amoxicillin", category: "Antibiotics", stock: 120, threshold: 50, expiry: "2026-05-15" },
  { id: "MED002", name: "Lisinopril", category: "Cardiovascular", stock: 85, threshold: 40, expiry: "2026-08-22" },
  { id: "MED003", name: "Atorvastatin", category: "Cardiovascular", stock: 15, threshold: 25, expiry: "2025-12-05" },
  { id: "MED004", name: "Metformin", category: "Diabetes", stock: 42, threshold: 30, expiry: "2026-02-18" },
  { id: "MED005", name: "Albuterol", category: "Respiratory", stock: 28, threshold: 20, expiry: "2025-11-30" },
  { id: "MED006", name: "Ibuprofen", category: "Pain Relief", stock: 230, threshold: 100, expiry: "2027-01-10" },
  { id: "MED007", name: "Cetirizine", category: "Allergy", stock: 18, threshold: 25, expiry: "2026-07-22" }
];

const Inventory = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [inventoryItems, setInventoryItems] = useState(initialInventoryItems);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  
  // Calculate low stock items
  const lowStockItems = inventoryItems.filter(item => item.stock < item.threshold);
  
  // Filter inventory items based on search and category
  const filteredItems = inventoryItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         item.id.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = categoryFilter === "all" || item.category === categoryFilter;
    
    return matchesSearch && matchesCategory;
  });
  
  // Extract unique categories
  const categories = [...new Set(inventoryItems.map(item => item.category))];
  
  // Handle adding new inventory item
  const handleAddItem = (newItem: any) => {
    setInventoryItems(prevItems => [...prevItems, newItem]);
  };
  
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold">Pharmacy Inventory</h1>
          <p className="text-muted-foreground">Manage and track medication inventory</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">
            <FileText className="mr-2 h-4 w-4" />
            Export
          </Button>
          <Button onClick={() => setIsAddModalOpen(true)}>
            <Plus className="mr-2 h-4 w-4" />
            Add New Item
          </Button>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Total items card */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Items</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{inventoryItems.length}</div>
            <p className="text-xs text-muted-foreground">Tracked medication items</p>
          </CardContent>
        </Card>
        
        {/* Low stock card */}
        <Card className="bg-amber-50 dark:bg-amber-950/10">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-amber-800 dark:text-amber-500">Low Stock</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center">
              <TrendingDown className="h-5 w-5 mr-2 text-amber-600" />
              <div className="text-2xl font-bold text-amber-800 dark:text-amber-500">{lowStockItems.length}</div>
            </div>
            <p className="text-xs text-amber-700 dark:text-amber-500">Items below threshold level</p>
          </CardContent>
        </Card>
        
        {/* Expiring soon card */}
        <Card className="bg-red-50 dark:bg-red-950/10">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-red-800 dark:text-red-500">Expiring Soon</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center">
              <AlertTriangle className="h-5 w-5 mr-2 text-red-600" />
              <div className="text-2xl font-bold text-red-800 dark:text-red-500">2</div>
            </div>
            <p className="text-xs text-red-700 dark:text-red-500">Items expiring within 90 days</p>
          </CardContent>
        </Card>
      </div>
      
      <Tabs defaultValue="all-items">
        <TabsList>
          <TabsTrigger value="all-items">All Items</TabsTrigger>
          <TabsTrigger value="low-stock">Low Stock</TabsTrigger>
        </TabsList>
        
        <TabsContent value="all-items" className="space-y-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle>Inventory Search</CardTitle>
              <CardDescription>Search by medication name or ID</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col md:flex-row gap-4">
                <div className="relative flex-grow">
                  <Input
                    placeholder="Search inventory..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                </div>
                <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                  <SelectTrigger className="w-full md:w-[180px]">
                    <SelectValue placeholder="Filter by category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    {categories.map(category => (
                      <SelectItem key={category} value={category}>{category}</SelectItem>
                    ))}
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
                    <TableHead>Category</TableHead>
                    <TableHead>Stock</TableHead>
                    <TableHead>Expiry Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredItems.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">{item.id}</TableCell>
                      <TableCell>{item.name}</TableCell>
                      <TableCell>{item.category}</TableCell>
                      <TableCell className={item.stock < item.threshold ? "text-red-600 font-medium" : ""}>{item.stock}</TableCell>
                      <TableCell>{item.expiry}</TableCell>
                      <TableCell>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          item.stock < item.threshold 
                            ? "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400" 
                            : "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400"
                        }`}>
                          {item.stock < item.threshold ? "Low Stock" : "In Stock"}
                        </span>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="outline" size="sm">Update</Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              
              {filteredItems.length === 0 && (
                <div className="text-center p-8">
                  <Package className="h-12 w-12 mx-auto text-muted-foreground" />
                  <h3 className="mt-4 text-lg font-medium">No items found</h3>
                  <p className="text-muted-foreground mt-2">
                    Try adjusting your search or filters.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="low-stock" className="space-y-4">
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Stock</TableHead>
                    <TableHead>Threshold</TableHead>
                    <TableHead>Expiry Date</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {lowStockItems.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">{item.id}</TableCell>
                      <TableCell>{item.name}</TableCell>
                      <TableCell>{item.category}</TableCell>
                      <TableCell className="text-red-600 font-medium">{item.stock}</TableCell>
                      <TableCell>{item.threshold}</TableCell>
                      <TableCell>{item.expiry}</TableCell>
                      <TableCell className="text-right">
                        <Button variant="outline" size="sm">Reorder</Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
      
      {/* Add Inventory Item Modal */}
      <AddInventoryItemModal 
        isOpen={isAddModalOpen} 
        onClose={() => setIsAddModalOpen(false)} 
        onAddItem={handleAddItem} 
      />
    </div>
  );
};

export default Inventory;
