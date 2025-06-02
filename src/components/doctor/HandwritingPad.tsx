
import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Pen } from "lucide-react";
import { toast } from "@/components/ui/use-toast";
import HandwritingCanvas from "./HandwritingCanvas";
import StructuredPrescriptionForm, { PrescriptionData } from "./StructuredPrescriptionForm";
import PrescriptionActions from "./PrescriptionActions";

const HandwritingPad = ({ onSave }: { onSave?: (dataUrl: string) => void }) => {
  const [mode, setMode] = useState<"handwriting" | "structured">("handwriting");
  const [prescriptionData, setPrescriptionData] = useState<PrescriptionData>({
    medicationName: '',
    dosage: '',
    frequency: 'once-daily',
    duration: '',
    durationUnit: 'days',
    instructions: ''
  });

  const canvasComponent = HandwritingCanvas({ onSave });

  const updatePrescriptionData = (field: keyof PrescriptionData, value: string) => {
    setPrescriptionData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const clearStructuredForm = () => {
    setPrescriptionData({
      medicationName: '',
      dosage: '',
      frequency: 'once-daily',
      duration: '',
      durationUnit: 'days',
      instructions: ''
    });
  };

  const handleSave = () => {
    if (mode === "handwriting") {
      const dataUrl = canvasComponent.saveCanvas();
      toast({
        title: "Prescription Saved",
        description: "Handwritten prescription has been saved successfully.",
      });
    } else {
      if (!prescriptionData.medicationName.trim()) {
        toast({
          title: "Validation Error",
          description: "Please enter medication name.",
          variant: "destructive",
        });
        return;
      }

      const formattedPrescription = `
Medication: ${prescriptionData.medicationName}
Dosage: ${prescriptionData.dosage}
Frequency: ${prescriptionData.frequency.replace('-', ' ')}
Duration: ${prescriptionData.duration} ${prescriptionData.durationUnit}
Instructions: ${prescriptionData.instructions}
      `.trim();

      if (onSave) {
        onSave(formattedPrescription);
      }
      
      toast({
        title: "Prescription Saved",
        description: "Structured prescription has been saved successfully.",
      });
    }
  };

  const handleDownload = () => {
    if (mode === "handwriting") {
      canvasComponent.downloadCanvas();
    } else {
      const formattedPrescription = `
Medication: ${prescriptionData.medicationName}
Dosage: ${prescriptionData.dosage}
Frequency: ${prescriptionData.frequency.replace('-', ' ')}
Duration: ${prescriptionData.duration} ${prescriptionData.durationUnit}
Instructions: ${prescriptionData.instructions}
      `.trim();

      const blob = new Blob([formattedPrescription], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.download = 'prescription-structured.txt';
      link.href = url;
      link.click();
      URL.revokeObjectURL(url);
    }
    
    toast({
      title: "Download Started",
      description: "Prescription download has started.",
    });
  };

  const handleClear = () => {
    if (mode === "handwriting") {
      canvasComponent.clearCanvas();
    } else {
      clearStructuredForm();
    }
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center">
          <Pen className="h-5 w-5 mr-2" />
          Digital Prescription Pad
        </CardTitle>
        <CardDescription>
          Write prescriptions by hand or use structured format
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs value={mode} onValueChange={(v) => setMode(v as "handwriting" | "structured")}>
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="handwriting">Handwriting</TabsTrigger>
            <TabsTrigger value="structured">Structured</TabsTrigger>
          </TabsList>
          
          <TabsContent value="handwriting" className="mt-6">
            {canvasComponent.canvasElement}
            <p className="text-xs text-muted-foreground mt-2">
              Use your mouse, touchscreen or stylus to write a prescription
            </p>
          </TabsContent>
          
          <TabsContent value="structured" className="mt-6">
            <StructuredPrescriptionForm 
              prescriptionData={prescriptionData}
              onUpdate={updatePrescriptionData}
            />
          </TabsContent>
        </Tabs>
      </CardContent>
      <PrescriptionActions 
        mode={mode}
        onClear={handleClear}
        onSave={handleSave}
        onDownload={handleDownload}
      />
    </Card>
  );
};

export default HandwritingPad;
