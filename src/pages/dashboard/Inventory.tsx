
import PlaceholderPage from "@/components/dashboard/PlaceholderPage";
import { Package } from "lucide-react";

const Inventory = () => {
  return (
    <PlaceholderPage 
      title="Inventory" 
      description="Manage pharmacy inventory"
      icon={<Package size={24} />}
    />
  );
};

export default Inventory;
