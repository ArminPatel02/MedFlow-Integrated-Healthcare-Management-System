
import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "@/components/ui/use-toast";
import { useIsMobile } from "@/hooks/use-mobile";

interface AddInventoryItemModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddItem: (item: any) => void;
}

const AddInventoryItemModal = ({ isOpen, onClose, onAddItem }: AddInventoryItemModalProps) => {
  const [newItem, setNewItem] = useState({
    name: "",
    category: "",
    stock: "",
    threshold: "",
    expiry: ""
  });
  
  const isMobile = useIsMobile();
  const categories = ["Antibiotics", "Cardiovascular", "Diabetes", "Respiratory", "Pain Relief", "Allergy"];
  
  const handleChange = (field: string, value: string) => {
    setNewItem(prev => ({ ...prev, [field]: value }));
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate form
    if (!newItem.name || !newItem.category || !newItem.stock || !newItem.threshold || !newItem.expiry) {
      toast({
        title: "Validation Error",
        description: "Please fill in all required fields",
        variant: "destructive"
      });
      return;
    }
    
    // Generate a random ID
    const id = `MED${Math.floor(1000 + Math.random() * 9000)}`;
    
    // Create the new item
    const item = {
      id,
      name: newItem.name,
      category: newItem.category,
      stock: parseInt(newItem.stock),
      threshold: parseInt(newItem.threshold),
      expiry: newItem.expiry
    };
    
    // Add the item
    onAddItem(item);
    
    // Reset the form
    setNewItem({
      name: "",
      category: "",
      stock: "",
      threshold: "",
      expiry: ""
    });
    
    // Close the modal
    onClose();
    
    toast({
      title: "Item Added",
      description: `${newItem.name} has been added to inventory`,
    });
  };
  
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className={isMobile ? "px-3 py-4 sm:max-w-[95%] rounded-xl w-[95%] max-h-[90vh] overflow-y-auto" : "sm:max-w-[500px]"}>
        <DialogHeader className={isMobile ? "space-y-1" : ""}>
          <DialogTitle className={isMobile ? "text-lg" : ""}>Add New Inventory Item</DialogTitle>
          <DialogDescription className={isMobile ? "text-xs" : ""}>
            Enter the details for the new medication or supply item.
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className={`space-y-4 ${isMobile ? "py-2" : "py-4"}`}>
          <div className="grid grid-cols-1 gap-3">
            <div className="space-y-1">
              <Label htmlFor="name" className={isMobile ? "text-sm" : ""}>Medication Name</Label>
              <Input
                id="name"
                value={newItem.name}
                onChange={(e) => handleChange("name", e.target.value)}
                placeholder="Enter medication name"
                className={isMobile ? "h-9 text-sm" : ""}
                required
              />
            </div>
            
            <div className="space-y-1">
              <Label htmlFor="category" className={isMobile ? "text-sm" : ""}>Category</Label>
              <Select value={newItem.category} onValueChange={(value) => handleChange("category", value)}>
                <SelectTrigger className={isMobile ? "h-9 text-sm" : ""}>
                  <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent className={isMobile ? "text-sm" : ""}>
                  {categories.map(category => (
                    <SelectItem key={category} value={category}>{category}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label htmlFor="stock" className={isMobile ? "text-sm" : ""}>Current Stock</Label>
                <Input
                  id="stock"
                  type="number"
                  value={newItem.stock}
                  onChange={(e) => handleChange("stock", e.target.value)}
                  placeholder="Enter quantity"
                  className={isMobile ? "h-9 text-sm" : ""}
                  min="0"
                  required
                />
              </div>
              
              <div className="space-y-1">
                <Label htmlFor="threshold" className={isMobile ? "text-sm" : ""}>Threshold Level</Label>
                <Input
                  id="threshold"
                  type="number"
                  value={newItem.threshold}
                  onChange={(e) => handleChange("threshold", e.target.value)}
                  placeholder="Min stock level"
                  className={isMobile ? "h-9 text-sm" : ""}
                  min="0"
                  required
                />
              </div>
            </div>
            
            <div className="space-y-1">
              <Label htmlFor="expiry" className={isMobile ? "text-sm" : ""}>Expiry Date</Label>
              <Input
                id="expiry"
                type="date"
                value={newItem.expiry}
                onChange={(e) => handleChange("expiry", e.target.value)}
                className={isMobile ? "h-9 text-sm" : ""}
                required
              />
            </div>
          </div>
          
          <DialogFooter className={isMobile ? "gap-2 flex-col sm:flex-col" : ""}>
            <Button 
              type="button" 
              variant="outline" 
              onClick={onClose}
              className={isMobile ? "h-9 text-sm w-full" : ""}
            >
              Cancel
            </Button>
            <Button 
              type="submit"
              className={isMobile ? "h-9 text-sm w-full" : ""}
            >
              Add Item
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AddInventoryItemModal;
