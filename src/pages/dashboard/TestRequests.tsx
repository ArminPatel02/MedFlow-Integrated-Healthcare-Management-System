
import PlaceholderPage from "@/components/dashboard/PlaceholderPage";
import { Package } from "lucide-react";

const TestRequests = () => {
  return (
    <PlaceholderPage 
      title="Test Requests" 
      description="Manage laboratory test requests"
      icon={<Package size={24} />}
    />
  );
};

export default TestRequests;
