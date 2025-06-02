
import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Pen, FileDown, RefreshCw, FileText } from "lucide-react";
import { toast } from "@/components/ui/use-toast";

interface PrescriptionData {
  medicationName: string;
  dosage: string;
  frequency: string;
  duration: string;
  durationUnit: string;
  instructions: string;
}

const HandwritingPad = ({ onSave }: { onSave?: (dataUrl: string) => void }) => {
  const [isDrawing, setIsDrawing] = useState(false);
  const [mode, setMode] = useState<"handwriting" | "structured">("handwriting");
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [prescriptionData, setPrescriptionData] = useState<PrescriptionData>({
    medicationName: '',
    dosage: '',
    frequency: 'once-daily',
    duration: '',
    durationUnit: 'days',
    instructions: ''
  });

  useEffect(() => {
    if (canvasRef.current) {
      initializeCanvas(canvasRef.current);
    }
  }, [mode]);

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const context = canvas.getContext("2d");
    if (!context) return;
    
    setIsDrawing(true);
    
    if ('touches' in e) {
      e.preventDefault();
      const touch = e.touches[0];
      const rect = canvas.getBoundingClientRect();
      context.beginPath();
      context.moveTo(
        touch.clientX - rect.left,
        touch.clientY - rect.top
      );
    } else {
      context.beginPath();
      context.moveTo(
        e.nativeEvent.offsetX,
        e.nativeEvent.offsetY
      );
    }
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const context = canvas.getContext("2d");
    if (!context) return;
    
    if ('touches' in e) {
      e.preventDefault();
      const touch = e.touches[0];
      const rect = canvas.getBoundingClientRect();
      context.lineTo(
        touch.clientX - rect.left,
        touch.clientY - rect.top
      );
    } else {
      context.lineTo(
        e.nativeEvent.offsetX,
        e.nativeEvent.offsetY
      );
    }
    
    context.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const context = canvas.getContext("2d");
    if (!context) return;
    
    context.clearRect(0, 0, canvas.width, canvas.height);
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

  const saveCanvas = () => {
    if (mode === "handwriting") {
      const canvas = canvasRef.current;
      if (!canvas) return;
      
      const dataUrl = canvas.toDataURL("image/png");
      if (onSave) {
        onSave(dataUrl);
      }
      
      toast({
        title: "Prescription Saved",
        description: "Handwritten prescription has been saved successfully.",
      });
    } else {
      // Validate structured form
      if (!prescriptionData.medicationName.trim()) {
        toast({
          title: "Validation Error",
          description: "Please enter medication name.",
          variant: "destructive",
        });
        return;
      }

      // Format structured prescription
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

  const downloadPrescription = () => {
    if (mode === "handwriting") {
      const canvas = canvasRef.current;
      if (!canvas) return;
      
      const dataUrl = canvas.toDataURL("image/png");
      const link = document.createElement('a');
      link.download = 'prescription-handwritten.png';
      link.href = dataUrl;
      link.click();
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

  const initializeCanvas = (canvas: HTMLCanvasElement) => {
    if (!canvas) return;
    
    const context = canvas.getContext("2d");
    if (!context) return;
    
    // Set canvas properties
    context.lineWidth = 2;
    context.lineCap = "round";
    context.strokeStyle = "#000000";
    context.lineJoin = "round";
    
    // Set canvas size
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;
    
    // Fill with white background
    context.fillStyle = "#ffffff";
    context.fillRect(0, 0, canvas.width, canvas.height);
  };

  const updatePrescriptionData = (field: keyof PrescriptionData, value: string) => {
    setPrescriptionData(prev => ({
      ...prev,
      [field]: value
    }));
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
            <div className="border rounded-lg overflow-hidden bg-white">
              <canvas 
                ref={canvasRef}
                className="touch-none w-full h-72 cursor-crosshair"
                style={{ touchAction: 'none' }}
                onMouseDown={startDrawing}
                onMouseMove={draw}
                onMouseUp={stopDrawing}
                onMouseOut={stopDrawing}
                onTouchStart={startDrawing}
                onTouchMove={draw}
                onTouchEnd={stopDrawing}
              />
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              Use your mouse, touchscreen or stylus to write a prescription
            </p>
          </TabsContent>
          
          <TabsContent value="structured" className="mt-6">
            <div className="space-y-4">
              <div>
                <Label htmlFor="medication-name">Medication Name *</Label>
                <Input 
                  id="medication-name"
                  type="text" 
                  placeholder="e.g., Amoxicillin 500mg"
                  value={prescriptionData.medicationName}
                  onChange={(e) => updatePrescriptionData('medicationName', e.target.value)}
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
                    onChange={(e) => updatePrescriptionData('dosage', e.target.value)}
                  />
                </div>
                
                <div>
                  <Label htmlFor="frequency">Frequency</Label>
                  <Select value={prescriptionData.frequency} onValueChange={(value) => updatePrescriptionData('frequency', value)}>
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
                    onChange={(e) => updatePrescriptionData('duration', e.target.value)}
                    className="w-1/3"
                  />
                  <Select value={prescriptionData.durationUnit} onValueChange={(value) => updatePrescriptionData('durationUnit', value)}>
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
                  onChange={(e) => updatePrescriptionData('instructions', e.target.value)}
                  className="min-h-[80px]"
                />
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
      <CardFooter className="justify-between border-t p-4">
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            size="sm" 
            onClick={mode === "handwriting" ? clearCanvas : clearStructuredForm}
          >
            <RefreshCw className="h-4 w-4 mr-1" /> Clear
          </Button>
        </div>
        <div className="flex gap-2">
          <Button size="sm" onClick={saveCanvas}>
            <FileText className="h-4 w-4 mr-1" /> Save
          </Button>
          <Button variant="outline" size="sm" onClick={downloadPrescription}>
            <FileDown className="h-4 w-4 mr-1" /> Download
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
};

export default HandwritingPad;
