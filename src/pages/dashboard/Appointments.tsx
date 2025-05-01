
import PlaceholderPage from "@/components/dashboard/PlaceholderPage";
import { Calendar } from "lucide-react";

const Appointments = () => {
  return (
    <PlaceholderPage 
      title="Appointments" 
      description="Schedule and manage your appointments"
      icon={<Calendar size={24} />}
    />
  );
};

export default Appointments;
