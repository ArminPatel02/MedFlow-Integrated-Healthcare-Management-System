
import PlaceholderPage from "@/components/dashboard/PlaceholderPage";
import { User } from "lucide-react";

const FindDoctors = () => {
  return (
    <PlaceholderPage 
      title="Find Doctors" 
      description="Search for healthcare providers"
      icon={<User size={24} />}
    />
  );
};

export default FindDoctors;
