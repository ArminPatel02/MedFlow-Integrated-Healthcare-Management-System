
import PlaceholderPage from "@/components/dashboard/PlaceholderPage";
import { User } from "lucide-react";

const AllUsers = () => {
  return (
    <PlaceholderPage 
      title="All Users" 
      description="Manage all users in the system"
      icon={<User size={24} />}
    />
  );
};

export default AllUsers;
