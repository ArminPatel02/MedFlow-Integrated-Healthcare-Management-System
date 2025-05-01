
import PlaceholderPage from "@/components/dashboard/PlaceholderPage";
import { User } from "lucide-react";

const PendingApprovals = () => {
  return (
    <PlaceholderPage 
      title="Pending Approvals" 
      description="Review and manage user approval requests"
      icon={<User size={24} />}
    />
  );
};

export default PendingApprovals;
