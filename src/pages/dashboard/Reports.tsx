
import PlaceholderPage from "@/components/dashboard/PlaceholderPage";
import { FileText } from "lucide-react";

const Reports = () => {
  return (
    <PlaceholderPage 
      title="Reports" 
      description="View and manage laboratory reports"
      icon={<FileText size={24} />}
    />
  );
};

export default Reports;
