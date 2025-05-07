
import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "@/components/ui/use-toast";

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
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Add New Inventory Item</DialogTitle>
          <DialogDescription>
            Enter the details for the new medication or supply item.
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4 py-4">
          <div className="grid grid-cols-1 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Medication Name</Label>
              <Input
                id="name"
                value={newItem.name}
                onChange={(e) => handleChange("name", e.target.value)}
                placeholder="Enter medication name"
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <Select value={newItem.category} onValueChange={(value) => handleChange("category", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map(category => (
                    <SelectItem key={category} value={category}>{category}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="stock">Current Stock</Label>
                <Input
                  id="stock"
                  type="number"
                  value={newItem.stock}
                  onChange={(e) => handleChange("stock", e.target.value)}
                  placeholder="Enter quantity"
                  min="0"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="threshold">Threshold Level</Label>
                <Input
                  id="threshold"
                  type="number"
                  value={newItem.threshold}
                  onChange={(e) => handleChange("threshold", e.target.value)}
                  placeholder="Min stock level"
                  min="0"
                  required
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="expiry">Expiry Date</Label>
              <Input
                id="expiry"
                type="date"
                value={newItem.expiry}
                onChange={(e) => handleChange("expiry", e.target.value)}
                required
              />
            </div>
          </div>
          
          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
            <Button type="submit">Add Item</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AddInventoryItemModal;
