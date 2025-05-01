
import PlaceholderPage from "@/components/dashboard/PlaceholderPage";
import { FileText } from "lucide-react";

const MedicalRecords = () => {
  return (
    <PlaceholderPage 
      title="Medical Records" 
      description="View and manage your medical history"
      icon={<FileText size={24} />}
    />
  );
};

export default MedicalRecords;
