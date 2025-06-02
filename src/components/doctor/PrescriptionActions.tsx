
import { Button } from "@/components/ui/button";
import { RefreshCw, FileText, FileDown } from "lucide-react";

interface PrescriptionActionsProps {
  mode: "handwriting" | "structured";
  onClear: () => void;
  onSave: () => void;
  onDownload: () => void;
}

const PrescriptionActions = ({ mode, onClear, onSave, onDownload }: PrescriptionActionsProps) => {
  return (
    <div className="flex justify-between border-t p-4">
      <div className="flex gap-2">
        <Button 
          variant="outline" 
          size="sm" 
          onClick={onClear}
        >
          <RefreshCw className="h-4 w-4 mr-1" /> Clear
        </Button>
      </div>
      <div className="flex gap-2">
        <Button size="sm" onClick={onSave}>
          <FileText className="h-4 w-4 mr-1" /> Save
        </Button>
        <Button variant="outline" size="sm" onClick={onDownload}>
          <FileDown className="h-4 w-4 mr-1" /> Download
        </Button>
      </div>
    </div>
  );
};

export default PrescriptionActions;
