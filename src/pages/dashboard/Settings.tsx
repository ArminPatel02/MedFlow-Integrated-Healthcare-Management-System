
import PlaceholderPage from "@/components/dashboard/PlaceholderPage";
import { Settings as SettingsIcon } from "lucide-react";

const Settings = () => {
  return (
    <PlaceholderPage 
      title="Settings" 
      description="Configure system settings"
      icon={<SettingsIcon size={24} />}
    />
  );
};

export default Settings;
