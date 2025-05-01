
import PlaceholderPage from "@/components/dashboard/PlaceholderPage";
import { FileText } from "lucide-react";

const Prescriptions = () => {
  return (
    <PlaceholderPage 
      title="Prescriptions" 
      description="Manage patient prescriptions"
      icon={<FileText size={24} />}
    />
  );
};

export default Prescriptions;
