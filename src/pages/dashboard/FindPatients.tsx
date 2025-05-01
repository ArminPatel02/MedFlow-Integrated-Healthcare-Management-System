
import PlaceholderPage from "@/components/dashboard/PlaceholderPage";
import { Search } from "lucide-react";

const FindPatients = () => {
  return (
    <PlaceholderPage 
      title="Find Patients" 
      description="Search and manage your patients"
      icon={<Search size={24} />}
    />
  );
};

export default FindPatients;
