
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export interface PrescriptionData {
  medicationName: string;
  dosage: string;
  frequency: string;
  duration: string;
  durationUnit: string;
  instructions: string;
}

interface StructuredPrescriptionFormProps {
  prescriptionData: PrescriptionData;
  onUpdate: (field: keyof PrescriptionData, value: string) => void;
}

const StructuredPrescriptionForm = ({ prescriptionData, onUpdate }: StructuredPrescriptionFormProps) => {
  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="medication-name">Medication Name *</Label>
        <Input 
          id="medication-name"
          type="text" 
          placeholder="e.g., Amoxicillin 500mg"
          value={prescriptionData.medicationName}
          onChange={(e) => onUpdate('medicationName', e.target.value)}
        />
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="dosage">Dosage</Label>
          <Input 
            id="dosage"
            type="text" 
            placeholder="e.g., 1 tablet"
            value={prescriptionData.dosage}
            onChange={(e) => onUpdate('dosage', e.target.value)}
          />
        </div>
        
        <div>
          <Label htmlFor="frequency">Frequency</Label>
          <Select value={prescriptionData.frequency} onValueChange={(value) => onUpdate('frequency', value)}>
            <SelectTrigger>
              <SelectValue placeholder="Select frequency" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="once-daily">Once daily</SelectItem>
              <SelectItem value="twice-daily">Twice daily</SelectItem>
              <SelectItem value="three-times-daily">Three times daily</SelectItem>
              <SelectItem value="four-times-daily">Four times daily</SelectItem>
              <SelectItem value="as-needed">As needed</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      
      <div>
        <Label htmlFor="duration">Duration</Label>
        <div className="flex gap-2">
          <Input 
            id="duration"
            type="number" 
            placeholder="e.g., 7"
            value={prescriptionData.duration}
            onChange={(e) => onUpdate('duration', e.target.value)}
            className="w-1/3"
          />
          <Select value={prescriptionData.durationUnit} onValueChange={(value) => onUpdate('durationUnit', value)}>
            <SelectTrigger className="w-2/3">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="days">Days</SelectItem>
              <SelectItem value="weeks">Weeks</SelectItem>
              <SelectItem value="months">Months</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      
      <div>
        <Label htmlFor="instructions">Special Instructions</Label>
        <Textarea 
          id="instructions"
          placeholder="e.g., Take with food"
          value={prescriptionData.instructions}
          onChange={(e) => onUpdate('instructions', e.target.value)}
          className="min-h-[80px]"
        />
      </div>
    </div>
  );
};

export default StructuredPrescriptionForm;
