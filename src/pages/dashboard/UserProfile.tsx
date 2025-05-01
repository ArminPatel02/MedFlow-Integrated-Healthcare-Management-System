
import PlaceholderPage from "@/components/dashboard/PlaceholderPage";
import { User } from "lucide-react";

const UserProfile = () => {
  return (
    <PlaceholderPage 
      title="User Profile" 
      description="Manage your personal information"
      icon={<User size={24} />}
    />
  );
};

export default UserProfile;
